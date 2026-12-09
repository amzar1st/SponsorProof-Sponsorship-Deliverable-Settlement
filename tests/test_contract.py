"""Behavioral tests execute the actual contract with isolated GenVM boundary doubles.
These do not substitute for deployed consensus and value-transfer checks.
"""
import importlib.util
import sys
import types
import unittest
import json
from datetime import datetime, timezone
from unittest.mock import patch

class Address(str):
    @property
    def as_hex(self): return str(self)
class Write:
    def __call__(self, fn): return fn
    payable = property(lambda self: self)
class Return:
    def __init__(self, v): self.calldata = v
class UserError(Exception): pass
class FakeDate:
    seconds = 1800000000
    @classmethod
    def now(cls, tz): return datetime.fromtimestamp(cls.seconds, timezone.utc)
transfers = []
def evm(cls):
    def init(self, addr): self.addr = addr
    def emit(self, **kw): transfers.append((str(self.addr), kw))
    cls.__init__, cls.emit_transfer = init, emit
    return cls
class Contract: pass
msg = types.SimpleNamespace(sender_address=Address('0x'+'1'*40), value=0)
gl = types.SimpleNamespace(Contract=Contract, public=types.SimpleNamespace(write=Write(),view=lambda f:f), evm=types.SimpleNamespace(contract_interface=evm), message=msg, vm=types.SimpleNamespace(UserError=UserError,Return=Return), nondet=types.SimpleNamespace())
sys.modules['genlayer'] = types.SimpleNamespace(gl=gl,Address=Address,u256=int,TreeMap=dict)
spec=importlib.util.spec_from_file_location('contract','contracts/sponsorproof.py')
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
m.datetime=FakeDate
SPONSOR='0x'+'1'*40
CREATOR='0x'+'2'*40
STRANGER='0x'+'3'*40
class Lifecycle(unittest.TestCase):
    def setUp(self):
        self.c=m.SponsorProof();self.c.campaigns={};transfers.clear()
        FakeDate.seconds=1800000000;msg.sender_address=Address(SPONSOR);msg.value=100
        gl.nondet.web=types.SimpleNamespace(render=lambda *a,**k:'Sponsored by Acme. Build with Acme.')
        gl.nondet.exec_prompt=lambda *a,**k:{'status':'FULFILLED','quote':'Sponsored by Acme.','reason':'Explicit attribution present.'}
        def consensus(leader, validator):
            value=leader()
            if not validator(Return(value)): raise UserError('No consensus')
            return value
        gl.vm.run_nondet_unsafe=consensus
    def create(self,duration=0):
        self.c.create_campaign('Developer weekly',CREATOR,'https://example.org/post',json.dumps([{'text':'Name Acme as sponsor','amount':'100','duration':duration}]),60,FakeDate.seconds+1000+duration)
    def approve(self):
        msg.sender_address=Address(CREATOR);self.c.approve_campaign('1')
    def row(self): return json.loads(self.c.get_campaign('1'))['requirements'][0]
    def test_release_and_replay_guard(self):
        self.create();self.approve();self.c.observe('1',0)
        with self.assertRaises(UserError):self.c.settle('1',0)
        FakeDate.seconds+=60;self.c.settle('1',0)
        self.assertEqual(transfers,[(CREATOR,{'value':100,'on':'finalized'})])
        with self.assertRaises(UserError):self.c.settle('1',0)
    def test_creator_approval_and_observation_permissions(self):
        self.create()
        with self.assertRaises(UserError):self.c.approve_campaign('1')
        with self.assertRaises(UserError):self.c.observe('1',0)
        self.approve();msg.sender_address=Address(STRANGER)
        with self.assertRaises(UserError):self.c.observe('1',0)
    def test_exact_funding(self):
        msg.value=99
        with self.assertRaises(UserError):self.create()
    def test_duration_needs_spaced_observations(self):
        self.create(120);self.approve();self.c.observe('1',0)
        self.assertEqual(self.row()['status'],'UNVERIFIABLE')
        with self.assertRaises(UserError):self.c.observe('1',0)
        FakeDate.seconds+=120;self.c.observe('1',0)
        self.assertEqual(self.row()['status'],'FULFILLED')
    def test_failed_observation_resets_duration(self):
        self.create(120);self.approve();self.c.observe('1',0)
        FakeDate.seconds+=60
        gl.nondet.exec_prompt=lambda *a,**k:{'status':'NOT_FULFILLED','quote':'','reason':'Sponsor not present.'}
        self.c.observe('1',0)
        self.assertEqual(self.row()['status'],'NOT_FULFILLED')
    def test_dispute_recheck_and_window_restart(self):
        self.create();self.approve();self.c.observe('1',0)
        self.c.challenge('1',0,'Wrong attribution')
        with self.assertRaises(UserError):self.c.challenge('1',0,'Again')
        FakeDate.seconds+=60
        with self.assertRaises(UserError):self.c.settle('1',0)
        self.c.observe('1',0)
        self.assertEqual(self.row()['observations'][-1]['challenge_reason'],'Wrong attribution')
        with self.assertRaises(UserError):self.c.settle('1',0)
        FakeDate.seconds+=60;self.c.settle('1',0)
        self.assertEqual(transfers[-1][0],CREATOR)
    def test_unresolved_dispute_refunds_at_expiry(self):
        self.create();self.approve();self.c.observe('1',0);self.c.challenge('1',0,'Disputed')
        FakeDate.seconds+=1001;self.c.settle('1',0)
        self.assertEqual(transfers[-1][0],SPONSOR)
    def test_expired_unapproved_refund(self):
        self.create();FakeDate.seconds+=1001;self.c.settle('1',0)
        self.assertEqual(transfers[-1][0],SPONSOR)
    def test_malformed_or_fabricated_quote_rejected(self):
        self.create();self.approve()
        gl.nondet.exec_prompt=lambda *a,**k:{'status':'FULFILLED','quote':'not on page','reason':'Invented'}
        with self.assertRaises(UserError):self.c.observe('1',0)
    def test_unavailable_page(self):
        self.create();self.approve()
        def failed(*a,**k):raise RuntimeError('Network error')
        gl.nondet.web.render=failed;self.c.observe('1',0)
        self.assertEqual(self.row()['status'],'UNVERIFIABLE')
        FakeDate.seconds+=60;self.c.settle('1',0)
        self.assertEqual(transfers[-1][0],SPONSOR)
    def test_snapshot_disagreement_rejected(self):
        self.create();self.approve()
        def disagree(leader,validator):
            v=leader();v['sha256']='forged'
            self.assertFalse(validator(Return(v)));raise UserError('No consensus')
        gl.vm.run_nondet_unsafe=disagree
        with self.assertRaises(UserError):self.c.observe('1',0)
    def test_url_validation(self):
        for url in ['http://example.org','https://127.0.0.1','https://localhost','https://x.internal','https://user:pass@example.org','https://[::1]']:
            with self.subTest(url=url),self.assertRaises(UserError):m.public_url(url)
    def test_aggregate_partial_and_conservation(self):
        msg.value=300
        rows=[{'text':'Attribution','amount':'100'},{'text':'CTA','amount':'200'}]
        self.c.create_campaign('Test',CREATOR,'https://example.org',json.dumps(rows),60,FakeDate.seconds+1000)
        self.approve();self.c.observe('1',0)
        self.assertEqual(json.loads(self.c.get_campaign('1'))['outcome'],'PARTIALLY_FULFILLED')
        FakeDate.seconds+=1001;self.c.settle('1',0);self.c.settle('1',1)
        c=json.loads(self.c.get_campaign('1'))
        self.assertEqual(int(c['released'])+int(c['refunded']),300)
    def test_null_quote_is_normalized_for_absence(self):
        self.create();self.approve()
        gl.nondet.exec_prompt=lambda *a,**k:{'status':'NOT_FULFILLED','quote':None,'reason':'Absent'}
        self.c.observe('1',0);self.assertEqual(self.row()['status'],'NOT_FULFILLED')
    def test_off_list_status_rejected(self):
        self.create();self.approve();gl.nondet.exec_prompt=lambda *a,**k:{'status':'HACKED'}
        with self.assertRaises(UserError):self.c.observe('1',0)
    def test_bounds(self):
        self.create();self.approve()
        for i in [-1,1,100]:
            with self.assertRaises(UserError):self.c.observe('1',i)
    def test_late_challenge_rejected(self):
        self.create();self.approve();self.c.observe('1',0);FakeDate.seconds+=60
        with self.assertRaises(UserError):self.c.challenge('1',0,'Too late')
if __name__=='__main__':unittest.main()

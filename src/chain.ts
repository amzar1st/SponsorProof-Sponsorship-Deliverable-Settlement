import {createClient, createAccount, generatePrivateKey} from 'genlayer-js';
import {studionet} from 'genlayer-js/chains';
import type {CalldataEncodable, GenLayerTransaction} from 'genlayer-js/types';
import {CONTRACT} from './config';
export const reader = createClient({chain:studionet});
// Session signing is optional. Studio remains the default signing path.
// Keys live only in this module's closure; never stored or sent to a backend.
let signer: ReturnType<typeof createClient> | undefined;
let accounts: ReturnType<typeof createAccount>[] = [];
export function sessionAccount(index=0) {
  while (accounts.length <= index) accounts.push(createAccount(generatePrivateKey()));
  signer = createClient({chain:studionet,account:accounts[index]});
  return accounts[index].address;
}
export function disconnect(){signer=undefined;accounts=[];}
export async function fund(address:string) {
  const res=await fetch(studionet.rpcUrls.default.http[0], {method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'sim_fundAccount',params:[address,'1000000000000000000']})});
  const json=await res.json();if(json.error)throw new Error(json.error.message);return json.result;
}
export async function read(name:string,args:CalldataEncodable[]=[]){return reader.readContract({address:CONTRACT,functionName:name,args});}
export function executionState(tx:GenLayerTransaction):string {
  const life=tx.lifecycle;
  if(life.state==='canceled')return 'Canceled';
  if(life.state==='processing')return 'Pending: '+life.phase;
  // Studio value-only Send records have no validator execution or decision.
  const native = tx as GenLayerTransaction & {value_credited?: boolean};
  if(life.state==='finalized' && tx.txExecutionResultName==='NOT_VOTED' && tx.from_address?.toLowerCase()===CONTRACT.toLowerCase() && typeof native.value_credited==='boolean')return native.value_credited?'Finalized transfer; credited':'Finalized transfer; credit unverified';
  if(tx.txExecutionResultName && tx.txExecutionResultName !== 'NOT_VOTED' && tx.txExecutionResultName !== 'FINISHED_WITH_RETURN')return 'Failed: '+tx.txExecutionResultName;
  if(life.outcome && life.outcome!=='accepted')return 'Failed: '+life.outcome;
  if(life.state==='finalized')return tx.txExecutionResultName==='FINISHED_WITH_RETURN'?'Finalized':'Finalized; execution unverified';
  return 'Accepted; awaiting finality';
}
export async function submit(name:string,args:CalldataEncodable[],value:bigint,onHash:(h:string)=>void){
  if(!signer)throw new Error('Choose a session test account or sign in Studio.');
  const request={address:CONTRACT,functionName:name,args,value};
  const estimate=await signer.estimateTransactionFeesForWrite(request);
  const hash=await signer.writeContract({...request,fees:{distribution:estimate.distribution,feeValue:estimate.feeValue}});
  onHash(String(hash)); return String(hash);
}

import {createClient} from 'genlayer-js';import {studionet} from 'genlayer-js/chains';import fs from 'node:fs';
const client=createClient({chain:studionet});
const contract='0x7900c752f15A5010925fbBfD20ca0D838462F643';
const cases=[
['attribution payout','0x82f718a49b02bbfeba4173bdc5f613c4245130dc0982d7203e1fcaeec3285222','0x9bb4f2C8D1487730245071D9fB17C0A0441707b0','400000000000000000'],
['unmet requirement refund','0x46c61bb30662284bef76493fde64dfedec6c7ab36293f15b77dda517cf9aa5d1','0xd410A16A05022918E5F8FBC0f4aCBA41AD86F00C','300000000000000000'],
['duration payout','0x6281898795c2bf57543d8ecd02041e73d18271955d6a60c9ae1a6724ec3d8870','0x9bb4f2C8D1487730245071D9fB17C0A0441707b0','300000000000000000'],
['expiry refund','0x2661481f7d5dbced73e1a8bba3655fa5b3f208e83241745adeb76e50d1e2d409','0x920A93DA48242FF4205fFB54f984C0bC8d8244E5','1000000000000000']];
const transfers=await Promise.all(cases.map(async([purpose,hash,to,value])=>{const tx=await client.getTransaction({hash});return {purpose,hash,from:tx.from_address,to:tx.to_address,value_wei:String(tx.value),status:tx.statusName,lifecycle:tx.lifecycle,credited:tx.value_credited,parent:tx.triggered_by,verified:tx.value_credited===true&&tx.statusName==='FINALIZED'&&tx.from_address?.toLowerCase()===contract.toLowerCase()&&tx.to_address?.toLowerCase()===to.toLowerCase()&&String(tx.value)===value}}));
const report={checked_at:new Date().toISOString(),network:'GenLayer Studionet',chain_id:61999,contract,transfers};fs.writeFileSync('docs/evidence/transfer-ledger.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));if(!transfers.every(t=>t.verified))process.exit(1);process.exit();

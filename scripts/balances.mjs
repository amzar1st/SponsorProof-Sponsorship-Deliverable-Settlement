import {createClient} from 'genlayer-js';import {studionet} from 'genlayer-js/chains';import fs from 'node:fs';
const c=createClient({chain:studionet});const accounts={studio_creator:'0x9bb4f2C8D1487730245071D9fB17C0A0441707b0',session_sponsor:'0x920A93DA48242FF4205fFB54f984C0bC8d8244E5',contract:'0x7900c752f15A5010925fbBfD20ca0D838462F643'};
const result={checked_at:new Date().toISOString(),balances:{}};for(const [name,address]of Object.entries(accounts))result.balances[name]={address,wei:String(await c.getBalance({address}))};
fs.writeFileSync(`docs/evidence/balances-${process.argv[2]||'current'}.json`,JSON.stringify(result,null,2));console.log(JSON.stringify(result));process.exit();

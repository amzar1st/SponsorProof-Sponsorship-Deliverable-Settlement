import {createClient} from 'genlayer-js';import {studionet} from 'genlayer-js/chains';import fs from 'node:fs';
const c=createClient({chain:studionet});const reports=[];
for(const h of process.argv.slice(2)){const t=await c.getTransaction({hash:h});reports.push({hash:h,status:t.statusName,lifecycle:t.lifecycle,execution:t.txExecutionResultName,contract:t.to_address,result:t.result,consensus:t.consensus_data?.leader_receipt?.execution_result,created:t.created_at});console.log(JSON.stringify(reports.at(-1)));fs.writeFileSync('docs/evidence/last-receipts.json',JSON.stringify(reports,null,2));}
process.exit();

import {createClient} from 'genlayer-js';import {studionet} from 'genlayer-js/chains';import fs from 'node:fs';
const c=createClient({chain:studionet});
for(const hash of process.argv.slice(2)){
 const t=await c.getTransaction({hash});
 const leaders=t.consensus_data?.leader_receipt||[];
 const result={checked_at:new Date().toISOString(),hash,network:'GenLayer Studionet',chain_id:61999,status:t.statusName,lifecycle:t.lifecycle,execution:t.txExecutionResultName,from:t.from_address,to:t.to_address,value:String(t.value),triggered_transactions:t.triggered_transactions,leaders:leaders.map(l=>({result:l.result,eq_outputs:l.eq_outputs,execution_result:l.execution_result})),votes:t.consensus_data?.votes};
 fs.writeFileSync(`docs/evidence/${hash}.json`,JSON.stringify(result,null,2));console.log(JSON.stringify({hash,status:result.status,execution:result.execution,lifecycle:result.lifecycle,results:result.leaders.map(l=>l.result)}));
}process.exit();

import {createClient} from 'genlayer-js';
import {studionet} from 'genlayer-js/chains';
import fs from 'node:fs';
const client=createClient({chain:studionet});
const contract='0x7900c752f15A5010925fbBfD20ca0D838462F643';
const count=Number(await client.readContract({address:contract,functionName:'get_count',args:[]}));
const campaigns=[];for(let id=1;id<=count;id++){const c=JSON.parse(await client.readContract({address:contract,functionName:'get_campaign',args:[String(id)]}));campaigns.push({id,...c})}
const report={checked_at:new Date().toISOString(),network:'GenLayer Studionet',chain_id:61999,contract,campaigns};
fs.writeFileSync('docs/evidence/campaigns.json',JSON.stringify(report,null,2));
console.log(JSON.stringify({count,campaigns:campaigns.map(c=>({id:c.id,title:c.title,approved:c.approved,outcome:c.outcome,released:c.released,refunded:c.refunded,requirements:c.requirements.map(r=>({status:r.status,settled:r.settled,observations:r.observations.length,review_until:r.review_until}))}))}));process.exit();

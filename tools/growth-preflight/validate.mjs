import {readFileSync} from "node:fs";
import {resolve} from "node:path";
import {fileURLToPath} from "node:url";
export function validateKnowledgeReview(k){
 const errors=[];
 if(!k||typeof k!=="object"||Array.isArray(k))return ["knowledge review required"];
 if(!["REVIEWED_RELEVANT","REVIEWED_NO_MATCH"].includes(k.status))errors.push("knowledge retrieval unresolved");
 if(typeof k.summary!=="string"||!k.summary.trim())errors.push("public-safe knowledge review summary required");
 if(k.disclosure_status!=="PASS")errors.push("knowledge disclosure review unresolved");
 if(Object.keys(k).some(x=>!["status","summary","disclosure_status"].includes(x)))errors.push("unexpected knowledge review field; keep private provenance outside public brief");
 return errors;
}
export function validateGrowthBrief(b){
 const errors=[];const nonempty=x=>typeof x==="string"&&x.trim().length>0;const arr=x=>Array.isArray(x)?x:[];const unique=(xs)=>new Set(xs.map(x=>typeof x==="string"?x.trim().toLowerCase():"")).size===xs.length;
 if(!b||typeof b!=="object"||Array.isArray(b))return {ok:false,errors:["brief must be an object"],status:"BLOCKED",publish_authority:"NONE"};
 if(b.schema_version!=="3.0"||b.brand!=="Does It Automate?"||b.locale!=="en")errors.push("wrong schema/brand/locale");
 if(!["LONG_FORM","SHORT"].includes(b.format))errors.push("invalid format");
 for(const k of ["content_id","audience_problem","pillar","viewer_job","demand_status","novelty_review_ref","promise","payoff","script_ref","storyboard_ref","duration_rationale","primary_metric","hypothesis","rights_review_ref","editorial_review_ref"])if(!nonempty(b[k]))errors.push("missing "+k);
 if(!["SOURCED","UNKNOWN"].includes(b.demand_status))errors.push("invalid demand status");
 if(b.demand_status==="SOURCED"&&(!arr(b.demand_refs).length||!arr(b.demand_refs).every(nonempty)))errors.push("missing demand refs");
 if(b.novelty_status!=="REVIEWED_DISTINCT")errors.push("novelty unresolved");
 const dim=["topic","angle","hook","lesson","problem","structure","visual","cta"];if(!dim.every(k=>nonempty(b.novelty_dimensions?.[k])))errors.push("eight novelty dimensions required");
 const titles=arr(b.titles),hooks=arr(b.hooks),pairs=arr(b.pairs),claims=arr(b.claims);
 if(titles.length<(b.format==="LONG_FORM"?10:3)||!titles.every(nonempty)||!unique(titles))errors.push("insufficient distinct titles");
 if(hooks.length<3||hooks.length>5||!hooks.every(h=>nonempty(h?.text)&&nonempty(h?.mechanism))||!unique(hooks.map(h=>h?.mechanism))||!unique(hooks.map(h=>h?.text)))errors.push("3–5 distinct hook mechanisms and texts required");
 if(pairs.length!==3||!pairs.every(p=>titles.includes(p?.title)&&nonempty(p?.visual)&&nonempty(p?.mechanism)&&Number.isInteger(p?.score)&&p.score>=0&&p.score<=12)||!unique(pairs.map(p=>p?.title))||!unique(pairs.map(p=>p?.mechanism))||!unique(pairs.map(p=>p?.visual)))errors.push("3 distinct packaging pairs required");
 if(!Number.isInteger(b.selected_pair)||b.selected_pair<0||b.selected_pair>=pairs.length||!nonempty(b.selected_hook)||!hooks.some(h=>h?.text===b.selected_hook))errors.push("select existing pair and hook");
 if(!claims.length||!claims.every(c=>nonempty(c?.id)&&nonempty(c?.wording)&&["OWN_OBSERVED","EXTERNAL_REPORTED","LOCAL_SIMULATION","ILLUSTRATIVE","HYPOTHESIS"].includes(c?.evidence_class)&&nonempty(c?.source_ref)&&nonempty(c?.scope)&&c?.reviewed===true)||!unique(claims.map(c=>c?.id)))errors.push("reviewed scoped claim ledger required");
 if(b.promise_review!=="PASS"||b.rights_status!=="PASS"||b.editorial_status!=="PASS")errors.push("manual reviews unresolved");
 errors.push(...validateKnowledgeReview(b.knowledge_review));
 if(b.publish_authority!=="NONE")errors.push("preflight cannot grant publication");
 return {ok:errors.length===0,errors,status:errors.length?"BLOCKED":"STRUCTURALLY_READY_FOR_HUMAN_REVIEW",publish_authority:"NONE"};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){try{const r=validateGrowthBrief(JSON.parse(readFileSync(process.argv[2],"utf8")));console.log(JSON.stringify(r,null,2));if(!r.ok)process.exitCode=1;}catch(e){console.error(String(e));process.exitCode=1;}}

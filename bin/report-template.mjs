import fs from "node:fs";
import path from "node:path";

export function buildBlankReport({project,plan,controls,attacks}) {
 if(typeof project!=="string" || project.trim().length<2 || project.length>100) throw new Error("Use a project name between 2 and 100 characters");
 const selected=new Set(plan.modules);
 const check=(item)=>({
  id:item.id,
  status:"MANUAL_REVIEW",
  reason:"Not reviewed; no evidence was collected.",
  evidenceIds:[]
 });
 return {
  schemaVersion:"1.0.0",
  project:project.trim(),
  mode:"AUDIT_ONLY",
  startedAt:new Date().toISOString(),
  scope:{environment:"local",gitCommit:null,filesConsidered:0,notes:"Template only; replace with authorized scope before assessment."},
  modules:plan.modules.map(id=>({id,status:"MANUAL_REVIEW",reason:"Selected for human review; not executed."})),
  attacks:attacks.map(check),
  controls:controls.filter(x=>selected.has(x.module)).map(check),
  findings:[],
  releaseGate:{status:"NOT_EVALUATED",reason:"No code or runtime has been reviewed.",unresolvedCritical:0},
  limitations:["Generated plan/template only; NO vulnerability scanning performed.","All checks require actual evidence and owner authorization."]
 };
}
export function writeBlankReport(output,report){
 const name=path.resolve(output);
 fs.mkdirSync(path.dirname(name),{recursive:true});
 fs.writeFileSync(name,JSON.stringify(report,null,2)+"\n",{encoding:"utf8",flag:"wx",mode:0o600});
 return name;
}

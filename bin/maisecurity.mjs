#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {buildBlankReport,writeBlankReport} from "./report-template.mjs";

const base=fileURLToPath(new URL("../",import.meta.url));
const read=name=>JSON.parse(fs.readFileSync(path.join(base,name),"utf8"));
const modules=read("methodology/modules.json").modules;
const controls=read("methodology/controls.json").controls;
const attacks=read("methodology/attacks.json").attacks;
const byModule=new Map(modules.map(m=>[m.id,m]));
const signalsKnown=new Set(modules.flatMap(m=>m.triggers));

export function plan(stack) {
 if(typeof stack!=="string"||!stack.trim())throw new Error("Provide --stack, e.g. web,api,ai,mcp");
 const signals=new Set(stack.split(",").map(x=>x.trim().toLowerCase()).filter(Boolean));
 for(const signal of signals)if(!signalsKnown.has(signal))throw new Error("Unknown stack signal: "+signal);
 const selected=new Set(),visited=new Set();
 function add(id){
  if(visited.has(id))return;
  visited.add(id);
  const m=byModule.get(id);
  if(!m)throw new Error("Unknown module: "+id);
  if(m.execution!=="AUDIT_ONLY")return;
  for(const dep of m.dependsOn)add(dep);
  selected.add(id);
 }
 add("CORE");add("SUPPLY_CHAIN");
 for(const m of modules){
  if(m.execution==="AUDIT_ONLY"&&m.triggers.some(t=>t!=="always"&&signals.has(t)))add(m.id);
 }
 return {mode:"AUDIT_ONLY",signals:[...signals],modules:[...selected],
  notice:"Planning only. No source review, scanners, network requests or security tests performed."};
}

function validate(file){
 const obj=JSON.parse(fs.readFileSync(path.resolve(file),"utf8"));
 const schema=read("schemas/audit-result.schema.json");
 const errors=[];
 const isRecord=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
 if(!isRecord(obj))return ["Report must be an object"];
 for(const name of schema.required??[])if(!(name in obj))errors.push("Missing "+name);
 if(obj.schemaVersion!=="1.0.0")errors.push("Unexpected schemaVersion");
 if(typeof obj.project!=="string"||!obj.project.trim())errors.push("Invalid project");
 if(!schema.properties.mode.enum.includes(obj.mode))errors.push("Invalid mode");
 if(typeof obj.startedAt!=="string"||Number.isNaN(Date.parse(obj.startedAt)))errors.push("Invalid startedAt");
 if(!isRecord(obj.scope)||typeof obj.scope.environment!=="string"||!Number.isInteger(obj.scope.filesConsidered)||!("gitCommit" in obj.scope))errors.push("Invalid scope");
 if(!Array.isArray(obj.modules))errors.push("modules must be an array");
 else for(const [i,item] of obj.modules.entries()){
  if(!byModule.has(item?.id)||!["RUN","SKIPPED","RUNTIME_REQUIRED","MANUAL_REVIEW"].includes(item.status)||typeof item.reason!=="string")errors.push("Invalid modules["+i+"]");
 }
 if(!Array.isArray(obj.attacks)||obj.attacks.length!==8)errors.push("attacks must contain eight entries");
 if(!Array.isArray(obj.controls))errors.push("controls must be an array");
 if(!Array.isArray(obj.findings))errors.push("findings must be an array");
 if(!Array.isArray(obj.limitations)||obj.limitations.some(x=>typeof x!=="string"))errors.push("Invalid limitations");
 if(!isRecord(obj.releaseGate)||!schema.properties.releaseGate.properties.status.enum.includes(obj.releaseGate.status)||typeof obj.releaseGate.reason!=="string"||!Number.isInteger(obj.releaseGate.unresolvedCritical))errors.push("Invalid releaseGate");
 for(const [section,knownIds] of [["attacks",new Set(attacks.map(x=>x.id))],["controls",new Set(controls.map(x=>x.id))]]){
  const seen=new Set();
  for(const [i,item] of (Array.isArray(obj[section])?obj[section]:[]).entries()){
   if(!isRecord(item)||!knownIds.has(item.id)||seen.has(item.id))errors.push("Invalid/duplicate "+section+"["+i+"] id");
   seen.add(item?.id);
   if(!["PASS","FAIL","RUNTIME_REQUIRED","MANUAL_REVIEW","NOT_APPLICABLE"].includes(item?.status))errors.push("Invalid "+section+"["+i+"] status");
   if(typeof item?.reason!=="string"||!Array.isArray(item?.evidenceIds))errors.push("Invalid "+section+"["+i+"] reason/evidenceIds");
   if(["PASS","FAIL"].includes(item?.status)&&item.evidenceIds?.length===0)errors.push(section+"["+i+"] "+item.status+" requires evidenceIds");
   if(item?.status==="NOT_APPLICABLE"&&(!item.reason||item.reason.length<10))errors.push(section+"["+i+"] NOT_APPLICABLE needs a clear reason");
  }
 }
 return errors;
}
function check(){
 const C=new Map(controls.map(c=>[c.id,c]));
 const A=new Map(attacks.map(a=>[a.id,a]));
 if(C.size!==21||A.size!==8||modules.length!==18)throw new Error("Unexpected catalog totals");
 for(const c of controls){
  if(!byModule.has(c.module))throw new Error("Unknown module "+c.module);
  for(const id of c.attacks)if(!A.get(id)?.controls.includes(c.id))throw new Error("Crosswalk mismatch "+id);
 }
 for(const a of attacks)for(const id of a.controls)if(!C.get(id)?.attacks.includes(a.id))throw new Error("Reverse crosswalk mismatch "+id);
 const visiting=new Set(),done=new Set();
 const walk=id=>{
  if(done.has(id))return;
  if(visiting.has(id))throw new Error("Cycle in "+id);
  visiting.add(id);
  for(const d of byModule.get(id)?.dependsOn??[])walk(d);
  visiting.delete(id);done.add(id);
 };
 for(const m of modules)walk(m.id);
 console.log("Catalogs OK: 21 controls, 8 threats, 18 modules");
}
function value(name){
 const idx=process.argv.indexOf(name);
 if(idx<0||!process.argv[idx+1]||process.argv[idx+1].startsWith("--"))throw new Error("Missing "+name);
 return process.argv[idx+1];
}
const cmd=process.argv[2]??"help";
try{
 if(cmd==="modules")console.log(JSON.stringify(modules.map(({id,triggers,dependsOn,execution})=>({id,triggers,dependsOn,execution})),null,2));
 else if(cmd==="plan")console.log(JSON.stringify(plan(value("--stack")),null,2));
 else if(cmd==="init"){
  const p=plan(value("--stack"));
  const report=buildBlankReport({project:value("--project"),plan:p,controls,attacks});
  const saved=writeBlankReport(value("--out"),report);
  console.log("Created unassessed template at "+saved+". No security checks performed.");
 }
 else if(cmd==="validate"){
  if(!process.argv[3])throw new Error("Usage: validate report.json");
  const errors=validate(process.argv[3]);
  if(errors.length){console.error(errors.join("\n"));process.exitCode=1;}
  else console.log("MaiSecurity structural validation passed. This is not full JSON Schema validation or a security assessment.");
 }
 else if(cmd==="check")check();
 else if(cmd==="help")console.log("MaiSecurity\n  modules\n  plan --stack web,api,ai,mcp\n  init --project demo --stack web,api,ai,mcp --out reports/demo.json\n  validate report.json\n  check");
 else throw new Error("Unknown command "+cmd);
}catch(error){console.error("MaiSecurity: "+error.message);process.exitCode=1;}

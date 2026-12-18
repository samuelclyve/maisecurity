#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
const read = name => JSON.parse(fs.readFileSync(path.join(root,name),"utf8"));
const modules=read("methodology/modules.json").modules;
const valid = new Map(modules.map(m=>[m.id,m]));
const known=new Set(modules.flatMap(m=>m.triggers));
function plan(stack) {
 const signals=new Set(stack.split(",").map(x=>x.trim().toLowerCase()).filter(Boolean));
 for(const s of signals) if(!known.has(s)) throw new Error("Unknown signal: "+s);
 const selection=new Set();
 function add(id){
  if(selection.has(id))return;
  const m=valid.get(id);if(!m)throw new Error("Unknown module "+id);
  if(m.execution!=="AUDIT_ONLY")return;
  for(const d of m.dependsOn)add(d);
  selection.add(id);
 }
 add("CORE");add("SUPPLY_CHAIN");
 for(const m of modules){
  if(m.execution==="AUDIT_ONLY"&&m.triggers.some(t=>t!=="always"&&signals.has(t)))add(m.id);
 }
 return {mode:"AUDIT_ONLY",signals:[...signals],modules:[...selection],notice:"Review plan only. No scanners, network access, production changes or verification performed."};
}
function validate(file){
 const obj=JSON.parse(fs.readFileSync(path.resolve(file),"utf8"));
 const schema=read("schemas/audit-result.schema.json");
 const errors=[];
 for(const k of schema.required??[]) if(!(k in obj))errors.push("Missing "+k);
 if(!["AUDIT_ONLY","REMEDIATION","PRE_RELEASE","POST_DEPLOY","PERIODIC_AUDIT","INCIDENT_REVIEW"].includes(obj.mode))errors.push("Invalid mode");
 for(const k of ["attacks","controls","findings","limitations"])if(!Array.isArray(obj[k]))errors.push(k+" must be an array");
 if(!obj.releaseGate||!["PASS","BLOCKED","CONDITIONAL","NOT_EVALUATED"].includes(obj.releaseGate.status))errors.push("Invalid releaseGate.status");
 for(const category of ["attacks","controls"]){
  for(const [i,item] of (Array.isArray(obj[category])?obj[category]:[]).entries()){
   if(!["PASS","FAIL","RUNTIME_REQUIRED","MANUAL_REVIEW","NOT_APPLICABLE"].includes(item.status))errors.push(category+"["+i+"] status invalid");
   if((item.status==="PASS"||item.status==="FAIL")&&(!Array.isArray(item.evidenceIds)||item.evidenceIds.length===0))errors.push(category+"["+i+"] "+item.status+" needs evidenceIds");
   if(item.status==="NOT_APPLICABLE"&&!item.reason)errors.push(category+"["+i+"] NOT_APPLICABLE needs reason");
  }
 }
 return errors;
}
function check(){
 const controls=read("methodology/controls.json").controls;
 const attacks=read("methodology/attacks.json").attacks;
 const c=new Map(controls.map(x=>[x.id,x]));const a=new Map(attacks.map(x=>[x.id,x]));
 if(c.size!==21||a.size!==8||modules.length!==18)throw new Error("Catalog totals unexpected");
 for(const control of controls){
  if(!valid.has(control.module))throw new Error("Unknown module "+control.module);
  for(const id of control.attacks)if(!a.get(id)?.controls.includes(control.id))throw new Error("Crosswalk mismatch "+id);
 }
 for(const attack of attacks)for(const id of attack.controls)if(!c.get(id)?.attacks.includes(attack.id))throw new Error("Reverse crosswalk mismatch "+id);
 for(const m of modules)for(const dep of m.dependsOn)if(!valid.has(dep))throw new Error("Unknown dependency "+dep);
 console.log("Catalogs OK: 21 controls, 8 attacks, 18 modules");
}
const args=process.argv.slice(2);
try{
 const cmd=args[0]??"help";
 if(cmd==="modules")console.log(JSON.stringify(modules.map(({id,triggers,dependsOn,execution})=>({id,triggers,dependsOn,execution})),null,2));
 else if(cmd==="plan"){const i=args.indexOf("--stack");if(i<0||!args[i+1])throw new Error("Usage: plan --stack web,api,ai,mcp");console.log(JSON.stringify(plan(args[i+1]),null,2));}
 else if(cmd==="validate"){if(!args[1])throw new Error("Usage: validate path/to/report.json");const e=validate(args[1]);if(e.length){console.error(e.join("\n"));process.exitCode=1;}else console.log("Basic structural checks passed. This does NOT imply a security audit or full JSON Schema validation.");}
 else if(cmd==="check")check();
 else if(cmd==="help")console.log("MaiSecurity | modules | plan --stack web,api,ai,mcp | validate report.json | check");
 else throw new Error("Unknown command "+cmd);
}catch(err){console.error("MaiSecurity error: "+err.message);process.exitCode=1;}

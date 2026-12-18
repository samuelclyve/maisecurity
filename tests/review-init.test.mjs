import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {spawnSync} from "node:child_process";
import {fileURLToPath} from "node:url";
const root=fileURLToPath(new URL("../",import.meta.url));
const cli=(args)=>spawnSync(process.execPath,["bin/maisecurity.mjs",...args],{cwd:root,encoding:"utf8"});
test("init generates only unassessed checks, without overwriting files",()=>{
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),"maisecurity-test-"));
 try{
  const destination=path.join(temp,"report.json");
  const generated=cli(["init","--project","fictional-demo","--stack","web,api,ai,mcp","--out",destination]);
  assert.equal(generated.status,0,generated.stderr);
  const doc=JSON.parse(fs.readFileSync(destination,"utf8"));
  assert.equal(doc.mode,"AUDIT_ONLY");
  assert.equal(doc.releaseGate.status,"NOT_EVALUATED");
  assert.equal(doc.attacks.length,8);
  assert(doc.controls.length>0);
  assert(doc.controls.every(x=>x.status==="MANUAL_REVIEW"&&x.evidenceIds.length===0));
  assert(doc.modules.some(x=>x.id==="MCP"));
  const valid=cli(["validate",destination]);assert.equal(valid.status,0,valid.stderr);
  const repeat=cli(["init","--project","fictional-demo","--stack","web,api,ai,mcp","--out",destination]);
  assert.notEqual(repeat.status,0,"Must refuse overwriting existing report");
  assert.equal(JSON.parse(fs.readFileSync(destination,"utf8")).releaseGate.status,"NOT_EVALUATED");
 }finally{fs.rmSync(temp,{recursive:true,force:true})}
});
test("rejects unknown stack signals and missing report evidence",()=>{
 const unknown=cli(["plan","--stack","web,totally-fictional-stack"]);
 assert.notEqual(unknown.status,0);
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),"maisecurity-validator-"));
 try{
  const destination=path.join(temp,"bad.json");
  const template=JSON.parse(fs.readFileSync(path.join(root,"examples/audit-example.json"),"utf8"));
  template.attacks[0].status="PASS";
  fs.writeFileSync(destination,JSON.stringify(template));
  const result=cli(["validate",destination]);
  assert.notEqual(result.status,0,"PASS without evidenceIds must be rejected");
 }finally{fs.rmSync(temp,{recursive:true,force:true})}
});
test("Agent Skill frontmatter and safety are documented",()=>{
 const s=fs.readFileSync(path.join(root,"skills/maisecurity-review/SKILL.md"),"utf8");
 assert(s.startsWith("---\nname: maisecurity-review\n"));
 for(const phrase of ["AUDIT_ONLY","untrusted data","Do not install","Never paste"])assert(s.includes(phrase),phrase);
});

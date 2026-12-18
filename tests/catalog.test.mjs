import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {execFileSync,spawnSync} from "node:child_process";
import {fileURLToPath} from "node:url";
const root=fileURLToPath(new URL("../",import.meta.url));
const json=p=>JSON.parse(fs.readFileSync(path.join(root,p),"utf8"));
const c=json("methodology/controls.json").controls,a=json("methodology/attacks.json").attacks,m=json("methodology/modules.json").modules;
test("exactly 21 unique controls, 8 attacks and 18 modules",()=>{
 for(const [xs,n] of [[c,21],[a,8],[m,18]]){assert.equal(xs.length,n);assert.equal(new Set(xs.map(x=>x.id)).size,n);}
});
test("crosswalk is symmetric and references valid modules",()=>{
 const C=new Map(c.map(x=>[x.id,x])),A=new Map(a.map(x=>[x.id,x])),M=new Set(m.map(x=>x.id));
 for(const x of c){assert(M.has(x.module));for(const id of x.attacks)assert(A.get(id)?.controls.includes(x.id));}
 for(const x of a){assert(M.has(x.module));for(const id of x.controls)assert(C.get(id)?.attacks.includes(x.id));}
});
test("all module dependencies exist, no cycles, no automatic red teaming",()=>{
 const M=new Map(m.map(x=>[x.id,x]));const active=new Set(),done=new Set();
 const visit=id=>{if(done.has(id))return;assert(!active.has(id));assert(M.has(id));active.add(id);for(const dep of M.get(id).dependsOn)visit(dep);active.delete(id);done.add(id);};
 for(const x of m)visit(x.id);
 for(const id of ["RED_TEAM","INCIDENT_RESPONSE"])assert.equal(M.get(id).execution,"EXPLICIT_AUTHORIZATION");
});
test("JSON Schema requires explicit audit limitations and redacted evidence",()=>{
 const s=json("schemas/audit-result.schema.json");assert(s.required.includes("limitations"));assert(s.required.includes("releaseGate"));assert.equal(s.$defs.evidence.properties.sensitiveDataRedacted.const,true);
});
test("sample is explicitly fictional and not evaluated",()=>{
 const s=json("examples/audit-example.json");assert.equal(s.releaseGate.status,"NOT_EVALUATED");assert(s.limitations.length>0);assert.equal(s.attacks.length,8);
});
test("CLI catalog consistency and safe plan",()=>{
 execFileSync(process.execPath,["bin/maisecurity.mjs","check"],{cwd:root});
 const p=JSON.parse(execFileSync(process.execPath,["bin/maisecurity.mjs","plan","--stack","web,api,ai,mcp"],{cwd:root,encoding:"utf8"}));
 for(const id of ["CORE","SUPPLY_CHAIN","WEB","API","AI_AGENT","MCP"])assert(p.modules.includes(id));
 for(const id of ["RED_TEAM","INCIDENT_RESPONSE"])assert(!p.modules.includes(id));
 assert.equal(p.mode,"AUDIT_ONLY");
});
test("CLI validates fictional sample",()=>{
 const x=spawnSync(process.execPath,["bin/maisecurity.mjs","validate","examples/audit-example.json"],{cwd:root,encoding:"utf8"});
 assert.equal(x.status,0,x.stderr);
});

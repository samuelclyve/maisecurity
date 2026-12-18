import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
const root=fileURLToPath(new URL("../",import.meta.url));
const ignored=new Set([".git","node_modules","coverage","dist","build"]);
const forbiddenNames=[/\.env(?:\.|$)/i,/\.(?:pem|p12|pfx|key|kdbx|sqlite|db)$/i,/^credentials(?:\.|$)/i,/^service-account/i];
const join=(...parts)=>parts.join("");
const fingerprints=[
 ["private-key-block",/-----BEGIN (?:RSA |OPENSSH |EC |DSA )?PRIVATE KEY-----/],
 ["github-token",new RegExp(join("(?:gh","p_|gh","o_|gh","u_|gh","s_|github_","pat_)[A-Za-z0-9_]","{15,}"))],
 ["aws-access-key",new RegExp(join("(?:AK","IA)[A-Z0-9]","{16}"))],
 ["provider-secret",new RegExp(join("(?:sk-","ant-|sk-","proj-|sk-","live-)[A-Za-z0-9_-]","{15,}"))],
 ["private-path",new RegExp(join("[A-Za-z]:","[\\\\]","(?:Users|PROJETOS|Projetos|Windows)","[\\\\]"),"i")],
 ["private-url",/https?:\/\/[^\s"'<>]*\.(?:internal|local)(?:[\/:?#]|$)/i]
];
let checked=0;const failures=[];
function walk(dir){
 for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  if(ignored.has(entry.name))continue;
  const full=path.join(dir,entry.name),rel=path.relative(root,full).replaceAll("\\","/");
  if(entry.isDirectory()){walk(full);continue;}
  if(!entry.isFile())continue;checked++;
  if(forbiddenNames.some(re=>re.test(entry.name)))failures.push([rel,"restricted-filename"]);
  if(rel==="scripts/publication-check.mjs")continue;
  const buf=fs.readFileSync(full);if(buf.includes(0))failures.push([rel,"binary-file"]);
  const txt=buf.toString("utf8");
  for(const [id,re] of fingerprints)if(re.test(txt))failures.push([rel,id]);
 }
}
walk(root);
if(failures.length){
 for(const [file,kind] of failures)console.error("BLOCKED",file,kind);
 process.exitCode=1;
}else console.log("Publication heuristics passed for "+checked+" files. Manual inspection and history checks are still required.");

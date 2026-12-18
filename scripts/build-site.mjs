import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
const root=fileURLToPath(new URL("../",import.meta.url));
const source=path.join(root,"site");
const dest=path.join(root,".pages");
fs.rmSync(dest,{recursive:true,force:true});
fs.mkdirSync(path.join(dest,"data"),{recursive:true});
for(const name of ["index.html","style.css","app.js","favicon.svg"]){
 fs.copyFileSync(path.join(source,name),path.join(dest,name));
}
fs.copyFileSync(path.join(root,"methodology/modules.json"),path.join(dest,"data/modules.json"));
fs.writeFileSync(path.join(dest,".nojekyll"),"");
const text=fs.readFileSync(path.join(dest,"index.html"),"utf8");
for(const required of ["./style.css","./app.js","./favicon.svg"]){
 if(!text.includes(required))throw new Error("Missing reference: "+required);
}
console.log("Built static site at .pages/ — no telemetry, dependencies or external runtime calls.");

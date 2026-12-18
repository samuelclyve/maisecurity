const checks=[...document.querySelectorAll("#signals input")];
const output=document.querySelector("#modules");
const copy=document.querySelector("#copy-command");
let allModules=[];
const selected=()=>checks.filter(x=>x.checked).map(x=>x.value);
function resolveModules(signals){
 const all=new Map(allModules.map(x=>[x.id,x]));
 const seen=new Set(),result=[];
 function visit(id){
  if(seen.has(id))return;
  const m=all.get(id);if(!m||m.execution!=="AUDIT_ONLY")return;
  for(const dep of m.dependsOn)visit(dep);
  seen.add(id);result.push(id);
 }
 visit("CORE");visit("SUPPLY_CHAIN");
 for(const m of allModules)if(m.execution==="AUDIT_ONLY"&&m.triggers.some(x=>signals.includes(x)&&x!=="always"))visit(m.id);
 return result;
}
function render(){
 if(!allModules.length)return;
 const items=resolveModules(selected());
 output.replaceChildren();
 for(const id of items){
  const node=document.createElement("span");
  node.className="module";node.textContent=id;output.append(node);
 }
 const info=document.createElement("small");
 info.textContent=items.length+" modules selected · 0 tests executed";
 output.append(info);
}
for(const box of checks)box.addEventListener("change",render);
copy.addEventListener("click",async ()=>{
 const command="node bin/maisecurity.mjs plan --stack "+(selected().join(",")||"always");
 try{await navigator.clipboard.writeText(command);copy.textContent="Copied CLI command";}
 catch{copy.textContent=command;}
 setTimeout(()=>{copy.textContent="Copy CLI command"},3200);
});
fetch("./data/modules.json").then(response=>{if(!response.ok)throw new Error("Catalog not available");return response.json()}).then(json=>{allModules=json.modules;render()}).catch(()=>{
 output.textContent="The module catalog is unavailable. Try the local CLI in the GitHub repository.";
 copy.disabled=true;
});

// ===== เขียนบันทึก: To-do ติ๊กได้ · ย่อหน้า · สีตัวอักษร · แนบรูป · ตารางแบบ Excel =====
// (ใช้ร่วมกับตัวกรอง ntClean ใน 05-views-more.js — ถ้าเพิ่มรูปแบบใหม่ต้องอนุญาตที่ตัวกรองด้วย)
const NE_COLS=["#dc2626","#ea580c","#ca8a04","#16a34a","#0d9488","#2563eb","#7c3aed","#db2777","#6b7280",
 "#000000","#3f3f46","#9ca3af","#7f1d1d","#f87171","#9a3412","#fb923c","#a16207","#eab308","#14532d","#4ade80","#115e59","#14b8a6","#075985","#0ea5e9","#1e3a8a","#60a5fa","#4c1d95","#a78bfa","#831843","#f472b6","#78350f","#a16a3a"];
const NE_HIL=["#fef08a","#bbf7d0","#bfdbfe","#fecaca","#e9d5ff","#fed7aa","#e5e7eb",
 "#fde047","#86efac","#93c5fd","#fca5a5","#c4b5fd","#fdba74","#f9a8d4","#99f6e4","#d6d3d1","#fff7cd"];
const NE_BG={y:"#fef9c3",g:"#dcfce7",b:"#dbeafe",r:"#fee2e2",p:"#f3e8ff",o:"#ffedd5",x:"#e5e7eb"};
let neRange=null, neScope="cell", neImgSel=null;

// ---------- ตัวช่วยเรื่อง selection ----------
function neIn(tags){ const s=getSelection(); let n=s.anchorNode; while(n&&n!==NE()){ if(n.nodeType===1&&tags.indexOf(n.tagName)>=0)return n; n=n.parentNode; } return null; }
const neCell=()=>neIn(["TD","TH"]);
const neLi=()=>neIn(["LI"]);
function neSave(){ const s=getSelection(); if(s.rangeCount&&NE().contains(s.getRangeAt(0).commonAncestorContainer))neRange=s.getRangeAt(0).cloneRange(); }
function neRestore(){
NE().focus(); const s=getSelection();
if(!neRange||!NE().contains(neRange.commonAncestorContainer)){ neRange=document.createRange(); neRange.selectNodeContents(NE()); neRange.collapse(false); }
s.removeAllRanges(); s.addRange(neRange);
}
function neFocusCell(c,end){ const r=document.createRange(); r.selectNodeContents(c); r.collapse(!end); const s=getSelection(); s.removeAllRanges(); s.addRange(r); try{ c.scrollIntoView({block:"nearest"}); }catch(e){} }

// ---------- เมนูลอย (สี / ตาราง / สีช่อง) ----------
function nePopEl(){
let p=el("nepop"); if(p)return p;
p=document.createElement("div"); p.id="nepop"; p.className="nepop"; p.hidden=true; el("ndlg").appendChild(p);
p.addEventListener("mousedown",e=>{ if(!e.target.closest("input"))e.preventDefault(); });
p.addEventListener("click",nePopClick); return p;
}
function nePopShow(html,anchor,key){
const p=nePopEl(); if(!p.hidden&&p.dataset.for===key){ p.hidden=true; return; }
p.innerHTML=html; p.hidden=false; p.dataset.for=key;
const r=anchor.getBoundingClientRect();
p.style.top=Math.max(8,Math.min(innerHeight-p.offsetHeight-8,r.bottom+6))+"px"; p.style.left=Math.max(8,Math.min(innerWidth-p.offsetWidth-8,r.left))+"px";
}
function neHideAll(){ const p=el("nepop"); if(p)p.hidden=true; neImgDeselect(); }
document.addEventListener("pointerdown",e=>{
const p=el("nepop"); if(p&&!p.hidden&&!e.target.closest("#nepop,[data-ne],[data-nt]"))p.hidden=true;
const b=el("neimgbar"); if(b&&!b.hidden&&!e.target.closest("#neimgbar,#n-body img"))neImgDeselect();
},true);
el("ndlg").addEventListener("close",neHideAll);
el("ndlg").addEventListener("scroll",()=>{ const p=el("nepop"); if(p)p.hidden=true; neImgPos(); },true);

const neColorHtml=()=>`<div class="nepl">สีตัวอักษร</div><div class="nesw">${NE_COLS.map(c=>`<button type="button" data-cc="fore:${c}" style="background:${c}" aria-label="สี ${c}"></button>`).join("")}<button type="button" class="nex" data-cc="fore:">ค่าเริ่มต้น</button><label class="nex nepick">🎨 เลือกสีเอง <input type="color" data-ncust="fore" value="#2563eb"></label></div>
<div class="nepl">ไฮไลต์พื้นหลัง</div><div class="nesw">${NE_HIL.map(c=>`<button type="button" data-cc="hil:${c}" style="background:${c}" aria-label="ไฮไลต์ ${c}"></button>`).join("")}<button type="button" class="nex" data-cc="hil:">ไม่มี</button><label class="nex nepick">🎨 เลือกสีเอง <input type="color" data-ncust="hil" value="#fef08a"></label></div>`;
const neTableHtml=()=>`<div class="nepl">แทรกตาราง</div><div class="nrow"><label>แถว <input type="number" id="net-r" min="1" max="50" value="3"></label><label>คอลัมน์ <input type="number" id="net-c" min="1" max="12" value="3"></label></div>
<label style="display:flex;gap:6px;align-items:center;font-size:13px"><input type="checkbox" id="net-h" checked> แถวแรกเป็นหัวตาราง</label><button type="button" class="go" data-tmake="1">สร้างตาราง</button>`;
const neCellBgHtml=()=>`<div class="nepl">ใส่สีให้</div><div class="nesw">${[["cell","ช่องนี้"],["row","ทั้งแถว"],["col","ทั้งคอลัมน์"]].map(([k,l])=>`<button type="button" class="nex${neScope===k?" on":""}" data-scope="${k}">${l}</button>`).join("")}</div>
<div class="nepl">สี</div><div class="nesw">${Object.keys(NE_BG).map(k=>`<button type="button" data-cbg="${k}" style="background:${NE_BG[k]}" aria-label="สีช่อง"></button>`).join("")}<button type="button" class="nex" data-cbg="">ไม่มีสี</button></div>`;
const neScopeHtml=()=>[["cell","ช่องนี้"],["row","ทั้งแถว"],["col","ทั้งคอลัมน์"]].map(([k,l])=>`<button type="button" class="nex${neScope===k?" on":""}" data-scope="${k}" data-from="align">${l}</button>`).join("");
const neAlignHtml=()=>{ const c=neCell(), tb=c&&c.closest("table"), ta=tb&&tb.getAttribute("data-ta")||"";
return `<div class="nepl">จัดข้อความในช่อง — ใช้กับ</div><div class="nesw">${neScopeHtml()}</div>
<div class="nesw" style="margin-top:6px">${[["l","ชิดซ้าย"],["c","กึ่งกลาง"],["r","ชิดขวา"],["","ค่าเริ่มต้น"]].map(([k,l])=>`<button type="button" class="nex" data-tal="${k}">${l}</button>`).join("")}</div>
<div class="nepl">ตำแหน่งตารางในหน้า</div><div class="nesw">${[["","เต็มความกว้าง"],["l","ชิดซ้าย"],["c","กึ่งกลาง"],["r","ชิดขวา"]].map(([k,l])=>`<button type="button" class="nex${ta===k?" on":""}" data-tpos="${k}">${l}</button>`).join("")}</div>`; };
function neCellsByScope(c){ const tb=c.closest("table"); if(neScope==="row")return [...c.parentNode.cells]; if(neScope==="col")return [...tb.rows].map(r=>r.cells[c.cellIndex]).filter(Boolean); return [c]; }
function neCellAlign(k){ const c=neCell(); if(!c)return; neCellsByScope(c).forEach(x=>{ if(k)x.setAttribute("data-a",k); else x.removeAttribute("data-a"); }); }
function neTablePos(k){ const c=neCell(); if(!c)return; const tb=c.closest("table"); if(k)tb.setAttribute("data-ta",k); else tb.removeAttribute("data-ta"); }
function nePopClick(e){
const b=e.target.closest("button"); if(!b)return;
if(b.dataset.cc!=null){ const [k,v]=b.dataset.cc.split(":"); el("nepop").hidden=true; neColor(k,v); }
else if(b.dataset.tmake){ const r=Math.max(1,Math.min(50,+el("net-r").value||3)), c=Math.max(1,Math.min(12,+el("net-c").value||3)); el("nepop").hidden=true; neInsertTable(Array.from({length:r},()=>Array(c).fill("")),el("net-h").checked); }
else if(b.dataset.scope){ neScope=b.dataset.scope; el("nepop").innerHTML=b.dataset.from==="align"?neAlignHtml():neCellBgHtml(); }
else if(b.dataset.tal!=null){ neCellAlign(b.dataset.tal); el("nepop").hidden=true; }
else if(b.dataset.tpos!=null){ neTablePos(b.dataset.tpos); el("nepop").hidden=true; }
else if(b.dataset.cbg!=null){ neCellBg(b.dataset.cbg); el("nepop").hidden=true; }
else if(b.dataset.stkp){ el("nepop").hidden=true; neStkInsert(b.dataset.stkp); }
}

// ---------- สีตัวอักษร / ไฮไลต์ ----------
function neColor(kind,hex){
neRestore();
if(!hex){ neClearColor(kind==="fore"?"color":"backgroundColor"); neSave(); neState(); return; }
document.execCommand("styleWithCSS",false,true);
if(kind==="fore")document.execCommand("foreColor",false,hex);
else{ document.execCommand("hiliteColor",false,hex); document.execCommand("foreColor",false,"#1f2937"); }
document.execCommand("styleWithCSS",false,false); neSave(); neState();
}
function neClearColor(prop){
const s=getSelection(); if(!s.rangeCount)return; const r=s.getRangeAt(0);
NE().querySelectorAll("span[style],b[style],strong[style],i[style],em[style],u[style],s[style],a[style],font").forEach(sp=>{ if(!r.intersectsNode(sp))return; if(sp.tagName==="FONT"){ if(prop==="color")sp.removeAttribute("color"); if(!sp.getAttribute("style")&&!sp.getAttribute("color")){ while(sp.firstChild)sp.parentNode.insertBefore(sp.firstChild,sp); sp.remove(); } return; }
 const hadBg=!!sp.style.backgroundColor; sp.style[prop]=""; if(prop==="backgroundColor"&&hadBg)sp.style.color="";
 if(!sp.getAttribute("style")){ sp.removeAttribute("style"); if(sp.tagName==="SPAN"&&!sp.className){ while(sp.firstChild)sp.parentNode.insertBefore(sp.firstChild,sp); sp.remove(); } } });
}

// ---------- ช่องติ๊ก (To-do) ----------
function neCheck(){
NE().focus(); let li=neLi();
{ const bl=neBlocks(); if(bl.length){ neBlocksToCk(bl); neState(); return; }   // v15.1.0: ย่อหน้า/หลายบรรทัด → ช่องติ๊ก (ย่อหน้าใต้ช่องติ๊ก = ช่องติ๊กย่อย)
  if(!li){ const sel=getSelection(); let n=sel.anchorNode; while(n&&n!==NE()&&!(n.nodeType===1&&/^(P|DIV|H2|H3|BLOCKQUOTE)$/.test(n.tagName)))n=n.parentNode; if(n&&n!==NE()&&!n.closest("li,td,th")&&!n.querySelector("p,div,table,ul,ol")){ neBlocksToCk([n]); neState(); return; } } }
if(li&&li.parentNode.tagName==="UL"){ const ul=li.parentNode;
 if(ul.classList.contains("ck")){ ul.classList.remove("ck"); ul.querySelectorAll(":scope>li").forEach(l=>l.removeAttribute("data-c")); } else ul.classList.add("ck"); }
else{ document.execCommand("insertUnorderedList"); li=neLi(); if(li&&li.parentNode.tagName==="UL")li.parentNode.classList.add("ck"); }
neState();
}
// แปลงบล็อกเป็นรายการช่องติ๊ก: ถ้าอยู่ต่อจากรายการช่องติ๊ก → ต่อท้ายรายการนั้น · ย่อหน้า (data-i) = ซ้อนเป็นข้อย่อยใต้ข้อก่อนหน้า · บรรทัดที่ขึ้นใหม่ด้วย Shift+Enter แยกเป็นคนละข้อ
function neBlocksToCk(bl){
 const first=bl[0], prev=first.previousElementSibling, anchor=(prev&&prev.tagName==="UL"&&prev.classList.contains("ck"))?prev:null;
 let root=anchor; if(!root){ root=document.createElement("ul"); root.className="ck"; first.parentNode.insertBefore(root,first); }
 const base=anchor?0:Math.min(...bl.map(b=>+b.getAttribute("data-i")||0)); let last=null;
 const target=lvl=>{ let ul=root; for(let d=0;d<lvl;d++){ let li=ul.lastElementChild; if(!li||li.tagName!=="LI"){ li=document.createElement("li"); li.appendChild(document.createElement("br")); ul.appendChild(li); } let sub=[...li.children].find(c=>c.tagName==="UL"); if(!sub){ sub=document.createElement("ul"); sub.className="ck"; li.appendChild(sub); } else sub.classList.add("ck"); ul=sub; } return ul; };
 bl.forEach(b=>{ const lvl=Math.max(0,(+b.getAttribute("data-i")||0)-base), groups=[[]]; [...b.childNodes].forEach(n=>{ if(n.nodeName==="BR")groups.push([]); else groups[groups.length-1].push(n); });
  groups.filter((g,i)=>g.some(n=>(n.textContent||"").trim()||n.nodeName==="IMG")||(groups.length===1&&i===0)).forEach(g=>{ const li=document.createElement("li"); g.forEach(n=>li.appendChild(n)); if(!li.childNodes.length)li.appendChild(document.createElement("br")); target(lvl).appendChild(li); last=li; });
  b.remove(); });
 if(last){ try{ const r=document.createRange(); r.selectNodeContents(last); r.collapse(false); const sl=getSelection(); sl.removeAllRanges(); sl.addRange(r); }catch(e){} } }
function neCkHit(e){
const li=e.target.closest&&e.target.closest("li"); if(!li||e.target!==li)return null;
const ul=li.parentNode; if(!ul||!ul.classList||!ul.classList.contains("ck"))return null;
return e.clientX>li.getBoundingClientRect().left+28?null:li;
}
function neCkToggle(li){ if(li.getAttribute("data-c")==="1")li.removeAttribute("data-c"); else li.setAttribute("data-c","1"); }
async function ntCkSave(){
const n=viewingNote; if(!n||n.fmt!=="h")return; const body=ntClean(el("nvb").innerHTML); n.body=body;
try{ await DB.collection("note").doc(n._id).set({body},{merge:true}); }catch(e){}
}
el("nvb").addEventListener("click",e=>{ const li=neCkHit(e); if(!li)return; neCkToggle(li); ntCkSave(); });

// ---------- ย่อหน้า ----------
function neBlocks(){
const s=getSelection(); if(!s.rangeCount)return []; const r=s.getRangeAt(0);
return [...NE().querySelectorAll("p,div,h2,h3,blockquote")].filter(b=>!b.querySelector("p,div,h2,h3,blockquote,table,ul,ol")&&!b.closest("li")&&r.intersectsNode(b));
}
function neIndent(dir){
NE().focus();
if(neLi()){ document.execCommand(dir>0?"indent":"outdent"); NE().querySelectorAll("ul.ck ul").forEach(u=>u.classList.add("ck")); neState(); return; }
let bl=neBlocks();
if(!bl.length&&!neCell()){ document.execCommand("formatBlock",false,"p"); bl=neBlocks(); }
bl.forEach(b=>{ const v=Math.max(0,Math.min(6,(+b.getAttribute("data-i")||0)+dir)); if(v)b.setAttribute("data-i",v); else b.removeAttribute("data-i"); });
neState();
}

// ---------- ตาราง ----------
function neInsertTable(rows,head){
neRestore(); const cur=neCell(), li=neLi(); let after=null;
if(cur)after=cur.closest("table"); else if(li){ after=li.closest("ul,ol"); while(after.parentNode&&after.parentNode.closest&&after.parentNode.closest("li"))after=after.parentNode.closest("ul,ol"); }

const n=Math.max(...rows.map(r=>r.length));
const html=`<table class="nt" id="ne-new"><tbody>${rows.map((r,i)=>"<tr>"+Array.from({length:n},(_,j)=>{ const t=head&&i===0?"th":"td"; const v=r[j]; return `<${t}>${v?esc(v):"<br>"}</${t}>`; }).join("")+"</tr>").join("")}</tbody></table><p><br></p>`;
if(after){ const w=document.createElement("div"); w.innerHTML=html; after.after(w.querySelector("table"),w.querySelector("p"));
 if(li&&!li.textContent.trim()&&!li.querySelector("img,table")){ const ul=li.parentNode; li.remove(); if(ul&&!ul.children.length)ul.remove(); } }
else document.execCommand("insertHTML",false,html);
const t=el("ne-new"); if(t){ t.removeAttribute("id"); neFocusCell(t.rows[0].cells[0]); }
neState();
}
function neTbOp(op){
const c=neCell(); if(!c)return; const tr=c.parentNode, tb=c.closest("table"), rows=[...tb.rows], ci=c.cellIndex;
const mk=t=>{ const x=document.createElement(t); x.innerHTML="<br>"; return x; };
if(op==="rowa"||op==="rowb"){ const nr=document.createElement("tr"); for(let i=0;i<tr.cells.length;i++){ const x=mk("td"), a=tr.cells[i].getAttribute("data-a"); if(a)x.setAttribute("data-a",a); nr.appendChild(x); } if(op==="rowa")tr.before(nr); else tr.after(nr); }
else if(op==="rowd"){ if(rows.length<=1)tb.remove(); else{ const nx=tr.nextElementSibling||tr.previousElementSibling; tr.remove(); neFocusCell(nx.cells[Math.min(ci,nx.cells.length-1)]); } }
else if(op==="cola"||op==="colb"){ rows.forEach(r=>{ const x=r.cells[ci], n=mk(x&&x.tagName==="TH"?"th":"td"); if(x&&x.getAttribute("data-a"))n.setAttribute("data-a",x.getAttribute("data-a")); if(x){ if(op==="cola")x.before(n); else x.after(n); } else r.appendChild(n); }); }
else if(op==="cold"){ if(tr.cells.length<=1)tb.remove(); else{ const keep=c.nextElementSibling||c.previousElementSibling; rows.forEach(r=>{ if(r.cells[ci])r.cells[ci].remove(); }); neFocusCell(keep); } }
else if(op==="head"){ const r0=rows[0], toTh=r0.cells[0].tagName!=="TH"; [...r0.cells].forEach(x=>{ const n=document.createElement(toTh?"th":"td"); n.innerHTML=x.innerHTML; ["data-bg","data-a"].forEach(a=>{ if(x.getAttribute(a))n.setAttribute(a,x.getAttribute(a)); }); x.replaceWith(n); }); }
else if(op==="hide"){ const vis=rows[0]?[...rows[0].cells].filter(x=>!x.hasAttribute("data-h")).length:0; if(vis<=1){ if(typeof tell==="function")tell("ต้องเหลืออย่างน้อย 1 คอลัมน์ที่แสดงอยู่ค่ะ"); return; } rows.forEach(r=>{ if(r.cells[ci])r.cells[ci].setAttribute("data-h","1"); }); const cs=[...tr.cells], nx=cs.slice(ci+1).find(x=>!x.hasAttribute("data-h"))||cs.slice(0,ci).reverse().find(x=>!x.hasAttribute("data-h")); if(nx)neFocusCell(nx); }
else if(op==="show"){ tb.querySelectorAll("[data-h]").forEach(x=>x.removeAttribute("data-h")); }
else if(op==="tdel"){ tb.remove(); NE().focus(); }
neExtraState();
}
function neCellBg(k){
const c=neCell(); if(!c)return; let cs=[c]; const tb=c.closest("table");
if(neScope==="row")cs=[...c.parentNode.cells]; else if(neScope==="col")cs=[...tb.rows].map(r=>r.cells[c.cellIndex]).filter(Boolean);
cs.forEach(x=>{ if(k)x.setAttribute("data-bg",k); else x.removeAttribute("data-bg"); });
}
function neCellMove(c,dir){
const tb=c.closest("table"), all=[...tb.querySelectorAll("th,td")], i=all.indexOf(c)+dir;
if(i<0)return;
if(i>=all.length){ const tr=c.parentNode; neTbOp("rowb"); const nx=tr.nextElementSibling; if(nx)neFocusCell(nx.cells[0]); return; }
neFocusCell(all[i]);
}
function neCellDown(c){
const tr=c.parentNode, ci=c.cellIndex; let nx=tr.nextElementSibling;
if(!nx){ neTbOp("rowb"); nx=tr.nextElementSibling; }
if(nx)neFocusCell(nx.cells[Math.min(ci,nx.cells.length-1)]);
}
function neFillTable(c,rows){
const tb=c.closest("table"), r0=[...tb.rows].indexOf(c.parentNode), c0=c.cellIndex;
rows.forEach((row,i)=>{
 while(tb.rows.length<=r0+i){ const nr=tb.insertRow(-1); for(let k=0;k<tb.rows[0].cells.length;k++){ const x=document.createElement("td"); x.innerHTML="<br>"; nr.appendChild(x); } }
 row.forEach((v,j)=>{ const need=c0+j+1; [...tb.rows].forEach(r=>{ while(r.cells.length<need){ const x=document.createElement("td"); x.innerHTML="<br>"; r.appendChild(x); } }); tb.rows[r0+i].cells[c0+j].textContent=v; }); });
neFocusCell(c,true);
}
function neParseTSV(t){ t=String(t||"").replace(/\r\n?/g,"\n").replace(/\n+$/,""); if(t.indexOf("\t")<0)return null; return t.split("\n").map(l=>l.split("\t").map(x=>x.replace(/^"([\s\S]*)"$/,"$1").trim())); }
el("netbar").addEventListener("mousedown",e=>{ if(e.target.closest("button"))e.preventDefault(); });
el("netbar").addEventListener("click",e=>{ const b=e.target.closest("[data-nt]"); if(!b)return; const op=b.dataset.nt; if(op==="bg"){ nePopShow(neCellBgHtml(),b,"cellbg"); return; } if(op==="align"){ nePopShow(neAlignHtml(),b,"align"); return; } neTbOp(op); });

// ---------- รูปภาพ ----------
const NIMG=new Map();
async function nimgGet(id){
if(NIMG.has(id))return NIMG.get(id); if(!SB)return "";
try{ const {data,error}=await SB.from("rows").select("id,data").eq("uid",uid).eq("id",id); if(error)throw error; const d=(data&&data[0]&&data[0].data&&data[0].data.d)||""; if(d)NIMG.set(id,d); return d; }catch(e){ return ""; }
}
function ntHydrate(root){
if(!root)return; root.querySelectorAll("img[data-nid]").forEach(async im=>{ if(im.getAttribute("src"))return;
 im.alt="กำลังโหลดรูป…"; const d=await nimgGet(im.getAttribute("data-nid")); if(d&&im.isConnected){ im.src=d; im.alt=""; } else if(!d)im.alt="(โหลดรูปไม่ได้)"; });
}
function neImgScale(file,maxSide,q){
return new Promise((res,rej)=>{ const u=URL.createObjectURL(file), im=new Image();
 im.onload=()=>{ const w=im.naturalWidth, h=im.naturalHeight, c=document.createElement("canvas"); let sc=Math.min(1,maxSide/Math.max(w,h));
  const draw=()=>{ c.width=Math.max(1,Math.round(w*sc)); c.height=Math.max(1,Math.round(h*sc)); const x=c.getContext("2d"); x.fillStyle="#fff"; x.fillRect(0,0,c.width,c.height); x.drawImage(im,0,0,c.width,c.height); return c.toDataURL("image/jpeg",q); };
  let out=draw(), t=0; while(out.length>650000&&t<4){ sc*=.8; q=Math.max(.6,q-.05); out=draw(); t++; }
  URL.revokeObjectURL(u); res(out); };
 im.onerror=()=>{ URL.revokeObjectURL(u); rej(new Error("อ่านรูปไม่ได้")); }; im.src=u; });
}
function neInsertNode(node,tail){
neRestore(); const s=getSelection(); let r=s.getRangeAt(0); r.deleteContents(); r.insertNode(node);
let last=node; if(tail){ const t=document.createTextNode(" "); node.after(t); last=t; }
r=document.createRange(); r.setStartAfter(last); r.collapse(true); s.removeAllRanges(); s.addRange(r); neRange=r.cloneRange();
}
async function neImgInsert(file){
if(!file||!/^image\//.test(file.type))return;
let url; try{ url=await neImgScale(file,1280,.82); }catch(e){ tell("<b>อ่านรูปนี้ไม่ได้ค่ะ</b>"); return; }
const id="nimg-"+Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-4); let ok=false;
if(SB&&uid){ try{ const {error}=await SB.from("rows").upsert({id,uid,kind:"nimg",data:{d:url},updated_at:new Date().toISOString()}); ok=!error; }catch(e){} }
NIMG.set(id,url);
const im=document.createElement("img"); im.src=url; if(ok)im.setAttribute("data-nid",id); im.setAttribute("data-w","50"); im.alt="";
neInsertNode(im,true);
}
async function neImgMany(files){ setFoot("กำลังแนบรูป…"); for(const f of files)await neImgInsert(f); setFoot("แนบรูปแล้ว — กดที่รูปเพื่อปรับขนาด/ลบ"); }
function neImgPos(){ const b=el("neimgbar"); if(!b||b.hidden||!neImgSel)return; const r=neImgSel.getBoundingClientRect(); b.style.top=Math.max(8,r.top-48)+"px"; b.style.left=Math.max(8,Math.min(innerWidth-b.offsetWidth-8,r.left))+"px"; }
function neImgDeselect(){ if(neImgSel)neImgSel.classList.remove("nesel"); neImgSel=null; const b=el("neimgbar"); if(b)b.hidden=true; }
function neImgSelect(im){
neImgDeselect(); neImgSel=im; im.classList.add("nesel"); let b=el("neimgbar");
if(!b){ b=document.createElement("div"); b.id="neimgbar"; b.className="nepop neimgbar";
 b.innerHTML='<button type="button" data-iw="33">เล็ก</button><button type="button" data-iw="50">กลาง</button><button type="button" data-iw="100">ใหญ่</button><button type="button" data-iw="del" class="danger">ลบรูป</button>';
 el("ndlg").appendChild(b); b.addEventListener("mousedown",e=>e.preventDefault());
 b.addEventListener("click",e=>{ const x=e.target.closest("button"); if(!x||!neImgSel)return; if(x.dataset.iw==="del"){ neImgSel.remove(); neImgDeselect(); } else{ neImgSel.setAttribute("data-w",x.dataset.iw); neImgPos(); } }); }
b.hidden=false; neImgPos();
}
el("ne-file").addEventListener("change",e=>{ const fs=[...e.target.files]; e.target.value=""; if(fs.length)neImgMany(fs); });

// ---------- ผูกปุ่ม / คีย์ลัด ----------
el("ntool").addEventListener("click",e=>{
const b=e.target.closest("[data-ne]"); if(!b)return; const k=b.dataset.ne;
if(k==="ck")neCheck(); else if(k==="indent")neIndent(1); else if(k==="outdent")neIndent(-1);
else if(k==="color"){ neSave(); nePopShow(neColorHtml(),b,"color"); }
else if(k==="stk"){ neSave(); nePopShow(neStkHtml(),b,"stk"); }
else if(k==="table"){ neSave(); nePopShow(neTableHtml(),b,"table"); }
else if(k==="img"){ neSave(); el("ne-file").click(); }
else if(k==="clear"){ NE().querySelectorAll("span[style]").forEach(sp=>{ while(sp.firstChild)sp.parentNode.insertBefore(sp.firstChild,sp); sp.remove(); }); }
});
NE().addEventListener("click",e=>{
const t=e.target;
if(t.tagName==="IMG"){ neImgSelect(t); return; } neImgDeselect();
const li=neCkHit(e); if(li)neCkToggle(li);
});
NE().addEventListener("keydown",e=>{
if(e.isComposing||e.keyCode===229)return;
if(e.key==="Tab"){ e.preventDefault(); const c=neCell(); if(c)neCellMove(c,e.shiftKey?-1:1); else neIndent(e.shiftKey?-1:1); return; }
if(e.key==="Enter"&&!e.shiftKey&&!e.ctrlKey&&!e.metaKey){ const c=neCell(); if(c){ e.preventDefault(); neCellDown(c); } }
else if(e.key==="Enter"&&e.shiftKey){ const c=neCell(); if(c){ e.preventDefault(); document.execCommand("insertLineBreak"); } }
});
NE().addEventListener("input",e=>{
if(e.inputType==="insertParagraph"){ const li=neLi(); if(li&&li.getAttribute("data-c")==="1"&&li.parentNode.classList&&li.parentNode.classList.contains("ck"))li.removeAttribute("data-c"); }
});
NE().addEventListener("scroll",neImgPos);
NE().addEventListener("paste",e=>{
const cd=e.clipboardData||window.clipboardData; if(!cd)return;
const files=[...(cd.files||[])].filter(f=>/^image\//.test(f.type));
if(files.length){ e.preventDefault(); neSave(); neImgMany(files); return; }
e.preventDefault(); const t=cd.getData("text/plain"), rows=neParseTSV(t);
if(rows&&(rows.length>1||rows[0].length>1)){ const c=neCell(); if(c)neFillTable(c,rows); else{ neSave(); neInsertTable(rows,false); } return; }
document.execCommand("insertText",false,t);
});
NE().addEventListener("drop",e=>{
const fs=[...((e.dataTransfer&&e.dataTransfer.files)||[])].filter(f=>/^image\//.test(f.type)); if(!fs.length)return;
e.preventDefault(); const r=document.caretRangeFromPoint&&document.caretRangeFromPoint(e.clientX,e.clientY); if(r&&NE().contains(r.commonAncestorContainer))neRange=r; neImgMany(fs);
});
NE().addEventListener("dragover",e=>{ if(e.dataTransfer&&[...e.dataTransfer.types].indexOf("Files")>=0)e.preventDefault(); });

// ---------- สถานะแถบเครื่องมือ ----------
function neExtraState(){
const c=neCell(), bar=el("netbar"); bar.hidden=!c;
if(c){ const nh=c.closest("table").rows[0]?[...c.closest("table").rows[0].cells].filter(x=>x.hasAttribute("data-h")).length:0, sb=bar.querySelector('[data-nt="show"]'); if(sb){ sb.hidden=!nh; sb.textContent="แสดงที่ซ่อน ("+nh+")"; } const th=c.closest("table").rows[0].cells[0].tagName==="TH"; const hb=bar.querySelector('[data-nt="head"]'); if(hb)hb.classList.toggle("on",th); }
const li=neLi(), cb=document.querySelector('#ntool [data-ne="ck"]'); if(cb)cb.classList.toggle("on",!!(li&&li.parentNode.classList&&li.parentNode.classList.contains("ck")));
}
document.addEventListener("selectionchange",()=>{ if(el("ndlg").open&&document.activeElement===NE())neExtraState(); });

// ===== ย้อนกลับ / ทำซ้ำ (ประวัติของตัวแก้ไขเอง — ครอบคลุมทั้งพิมพ์ ตาราง รูป ช่องติ๊ก ย่อหน้า สี) =====
const neH={s:[],i:-1,t:0,pend:0,busy:0};
function neSer(){ return NE().innerHTML.replace(/<img\b[^>]*>/g,t=>(/data-nid=/.test(t)?t.replace(/\ssrc="[^"]*"/,""):t).replace(/\sclass="nesel"/,"")); }
function neOffsets(){
const s=getSelection(); if(!s.rangeCount||!NE().contains(s.anchorNode))return null; const r=s.getRangeAt(0);
const pre=(n,o)=>{ const q=document.createRange(); q.selectNodeContents(NE()); q.setEnd(n,o); return q.toString().length; };
try{ return [pre(r.startContainer,r.startOffset),pre(r.endContainer,r.endOffset)]; }catch(e){ return null; }
}
function neSetOffsets(o){
if(!o)return; const w=document.createTreeWalker(NE(),NodeFilter.SHOW_TEXT); let pos=0,a=null,b=null,n;
while((n=w.nextNode())){ const l=n.nodeValue.length; if(a==null&&pos+l>=o[0])a=[n,o[0]-pos]; if(b==null&&pos+l>=o[1]){ b=[n,o[1]-pos]; break; } pos+=l; }
if(!a)return; if(!b)b=a; try{ const r=document.createRange(); r.setStart(a[0],a[1]); r.setEnd(b[0],b[1]); const s=getSelection(); s.removeAllRanges(); s.addRange(r); }catch(e){}
}
function neHistUi(){
const u=document.querySelector('#ntool [data-ne="undo"]'), r=document.querySelector('#ntool [data-ne="redo"]');
if(u)u.disabled=neH.i<=0; if(r)r.disabled=neH.i>=neH.s.length-1;
}
function neSnap(){
clearTimeout(neH.t); neH.pend=0; const h=neSer();
if(neH.i>=0&&neH.s[neH.i].h===h){ neHistUi(); return; }
neH.s.length=neH.i+1; neH.s.push({h,c:neOffsets()});
let tot=neH.s.reduce((a,x)=>a+x.h.length,0); while(neH.s.length>2&&(neH.s.length>150||tot>6e6)){ tot-=neH.s.shift().h.length; }
neH.i=neH.s.length-1; neHistUi();
}
function neFlush(){ if(neH.pend)neSnap(); }
function neHistReset(){ clearTimeout(neH.t); neH.s=[]; neH.i=-1; neH.pend=0; neSnap(); }
function neGo(d){
neFlush(); const k=neH.i+d; if(k<0||k>=neH.s.length)return;
neH.i=k; const st=neH.s[k]; neH.busy=1; neHideAll();
NE().innerHTML=st.h; ntHydrate(NE()); ntFoldApply(NE()); NE().focus(); neSetOffsets(st.c); neH.busy=0; neHistUi(); neState();
}
const neUndo=()=>neGo(-1), neRedo=()=>neGo(1);
// ครอบการแก้ไขที่ทำเองกับ DOM (ไม่มี input event) ให้บันทึกสถานะก่อน/หลัง
function neOp(fn){ return function(...a){ neFlush(); const r=fn.apply(this,a); neSnap(); return r; }; }
neTbOp=neOp(neTbOp); neCellBg=neOp(neCellBg); neCellAlign=neOp(neCellAlign); neTablePos=neOp(neTablePos);
neCheck=neOp(neCheck); neIndent=neOp(neIndent); neInsertTable=neOp(neInsertTable); neFillTable=neOp(neFillTable);
neInsertNode=neOp(neInsertNode); neColor=neOp(neColor); neCkToggle=neOp(neCkToggle);
el("ntool").addEventListener("click",e=>{ const b=e.target.closest("[data-ne]"); if(!b)return; if(b.dataset.ne==="undo")neUndo(); else if(b.dataset.ne==="redo")neRedo(); else if(b.dataset.ne==="hist"){ neSave(); neHistPop(b); } });
NE().addEventListener("input",()=>{ if(neH.busy)return; neH.pend=1; clearTimeout(neH.t); neH.t=setTimeout(neSnap,500); });
NE().addEventListener("beforeinput",e=>{
if(e.inputType==="historyUndo"){ e.preventDefault(); neUndo(); return; }
if(e.inputType==="historyRedo"){ e.preventDefault(); neRedo(); return; }
if(neH.pend&&!/^(insertText|insertCompositionText|deleteContentBackward|deleteContentForward)$/.test(e.inputType))neFlush();
});
NE().addEventListener("keydown",e=>{
if(!(e.ctrlKey||e.metaKey)||e.altKey)return; const k=e.key.toLowerCase();
if(k==="z"){ e.preventDefault(); if(e.shiftKey)neRedo(); else neUndo(); } else if(k==="y"){ e.preventDefault(); neRedo(); }
},true);
// รูป: ปรับขนาด/ลบ ให้เข้าประวัติด้วย
el("ndlg").addEventListener("click",e=>{ if(e.target.closest("#neimgbar button"))setTimeout(neSnap,0); },true);

// ===== ประวัติการบันทึก (กู้เวอร์ชันที่บันทึกไว้ก่อนหน้า) =====
function neHistPop(anchor){
const h=(editingNote&&editingNote.hist)||[];
const fmt=iso=>{ try{ return new Date(iso).toLocaleString("th-TH",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}); }catch(e){ return iso; } };
const html=`<div class="nepl">เวอร์ชันที่บันทึกไว้ก่อนหน้า (ล่าสุด ${h.length}/8)</div>`+(h.length?`<div class="nehist">${h.map((v,i)=>`<button type="button" data-hv="${i}"><b>${esc(fmt(v.at))}</b><span>${esc(ntPlain({fmt:v.f,body:v.b}).replace(/\s+/g," ").slice(0,70)||"(ว่าง)")}</span></button>`).join("")}</div><div class="hint" style="margin:8px 0 0;font-size:12px">ระบบเก็บให้ทุกครั้งที่กด “บันทึก” — กดเลือกเพื่อกู้มาแทนเนื้อหาตอนนี้ (ย้อนกลับได้ด้วยปุ่ม ↶)</div>`:`<div class="hint" style="margin:6px 0 0">ยังไม่มีเวอร์ชันเก่า — จะเริ่มเก็บตั้งแต่การบันทึกครั้งถัดไป</div>`);
nePopShow(html,anchor,"hist");
}
el("ndlg").addEventListener("click",async e=>{
const b=e.target.closest("[data-hv]"); if(!b||!editingNote)return; const v=(editingNote.hist||[])[+b.dataset.hv]; if(!v)return;
el("nepop").hidden=true;
if(!await ask("กู้เวอร์ชันนี้มาแทนเนื้อหาตอนนี้ไหมคะ? (ถ้าเปลี่ยนใจกดปุ่มย้อนกลับ ↶ ได้)","กู้เวอร์ชันนี้"))return;
neFlush(); NE().innerHTML=ntHtml({fmt:v.f,body:v.b}); ntHydrate(NE()); ntFoldApply(NE()); neSnap(); NE().focus();
});

document.addEventListener("change",e=>{ const t=e.target; if(t&&t.dataset&&t.dataset.ncust){ el("nepop").hidden=true; neColor(t.dataset.ncust,t.value); } });

// ===== พับ / ย่อส่วนใต้หัวข้อ (H1 พับถึงหัวข้อใหญ่ถัดไป · H2 พับถึงหัวข้อใดก็ได้ถัดไป) =====
// สถานะที่บันทึก: data-fold="1" บนหัวข้อ · การซ่อนจริงใช้ data-nfh ชั่วคราว (ไม่ถูกบันทึก)
function ntFoldApply(root){ if(!root)return; root.querySelectorAll("[data-nfh]").forEach(n=>n.removeAttribute("data-nfh"));
 let cur=0; [...root.children].forEach(n=>{ const L=n.tagName==="H2"?2:n.tagName==="H3"?3:0;
  if(L){ if(cur&&L>cur){ n.setAttribute("data-nfh","1"); return; } cur=n.getAttribute("data-fold")==="1"?L:0; return; }
  if(cur)n.setAttribute("data-nfh","1"); }); }
function ntFoldToggle(h,root){ if(h.getAttribute("data-fold")==="1")h.removeAttribute("data-fold"); else h.setAttribute("data-fold","1"); ntFoldApply(root); }
function ntFoldAll(root){ const hs=[...root.querySelectorAll(":scope>h2,:scope>h3")]; if(!hs.length)return false; const any=hs.some(h=>h.getAttribute("data-fold")!=="1"); hs.forEach(h=>{ if(any)h.setAttribute("data-fold","1"); else h.removeAttribute("data-fold"); }); ntFoldApply(root); return any; }
function ntFoldHit(e,root){ const h=e.target&&e.target.closest?e.target.closest("h2,h3"):null; if(!h||h.parentNode!==root)return null; return (e.clientX-h.getBoundingClientRect().left)<34?h:null; }
NE().addEventListener("click",e=>{ const h=ntFoldHit(e,NE()); if(h){ e.preventDefault(); ntFoldToggle(h,NE()); } },true);
el("nvb").addEventListener("click",e=>{ const h=ntFoldHit(e,el("nvb")); if(h)ntFoldToggle(h,el("nvb")); });
function ntFoldBar(){ let b=el("nvfold"); if(!b){ b=document.createElement("div"); b.id="nvfold"; b.className="nvfold"; el("nvb").parentNode.insertBefore(b,el("nvb")); b.onclick=e=>{ const x=e.target.closest("button"); if(!x)return; ntFoldAll(el("nvb")); ntFoldBar(); }; }
 const hs=el("nvb").querySelectorAll(":scope>h2,:scope>h3"); b.hidden=hs.length<2; const any=[...hs].some(h=>h.getAttribute("data-fold")!=="1"); b.innerHTML=`<button type="button">${any?"▾ พับทุกหัวข้อ":"▸ ขยายทุกหัวข้อ"}</button><small>แตะลูกศรหน้าหัวข้อเพื่อพับ/ขยายเฉพาะส่วน</small>`; }
el("ntool").addEventListener("click",e=>{ const b=e.target.closest('[data-ne="fold"]'); if(!b)return; const any=ntFoldAll(NE()); b.textContent=any?"▸ ขยายทุกหัวข้อ":"▾ พับทุกหัวข้อ"; });
// v15.1.0: ช่องติ๊กที่มีข้อย่อย ต้องยังเห็นกล่องติ๊กของข้อหลัก (CSS เดิมซ่อนเมื่อ li มีแค่ <ul> เป็นลูก เพราะนับข้อความไม่ได้)
function ntCkMark(root){ if(!root)return; root.querySelectorAll("ul.ck>li").forEach(li=>{ const t=[...li.childNodes].some(n=>(n.nodeType===3&&n.textContent.trim())||(n.nodeType===1&&n.tagName!=="UL"&&n.tagName!=="OL"&&n.tagName!=="BR")); if(li.classList.contains("ckp")!==t)li.classList.toggle("ckp",t); }); }
(function(){ const roots=[()=>el("nvb"),()=>typeof NE==="function"?NE():null]; roots.forEach(g=>{ const r=g(); if(!r)return; let q=0; new MutationObserver(()=>{ if(q)return; q=1; requestAnimationFrame(()=>{ q=0; ntCkMark(r); }); }).observe(r,{childList:true,subtree:true,characterData:true}); ntCkMark(r); }); })();

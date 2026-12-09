// ===== โฟลเดอร์ Note: ลากเรียง · เลือกสีเอง · เลือกหลายบันทึกแล้วย้ายทีเดียว (v14.14.71) =====
const FLD_PAL=["#2f80c8","#1f5fa8","#3aa5a5","#14967f","#2e9e6b","#6aa84f","#c9a227","#e08a1e","#e0662b","#c94c4c","#d1568f","#b04fa8","#8a5cc7","#5b5fc7","#6b7a89","#8d6e63","#37474f","#0e7490"];
// ---------- จัดการโฟลเดอร์: ลากจับ ⠿ เพื่อเรียง + จานสี ----------
{ const _m=fldManage; fldManage=function(){ _m.apply(this,arguments); try{ fldEnhance(); }catch(e){ console.error(e); } }; }
function fldEnhance(){ const box=el("fl-list"); if(!box)return;
 box.querySelectorAll(".flrow").forEach(r=>{ const inp=r.querySelector("[data-flname]"); if(!inp)return; const id=inp.dataset.flname; r.dataset.fid=id;
  const h=document.createElement("span"); h.className="fl-h"; h.textContent="⠿"; h.title="ลากขึ้น/ลงเพื่อเรียงลำดับ"; h.setAttribute("aria-hidden","true"); r.insertBefore(h,r.firstChild);
  const c=r.querySelector("[data-flcol]"); if(c){ const f=folderOf(id); c.innerHTML=`<i class="fl-sw" style="background:${f.color}"></i>`; c.title="เลือกสี"; c.onclick=e=>{ e.preventDefault(); fldPal(c,id); }; } });
 box.onpointerdown=fldDragStart; }
let FDG=null;
function fldDragStart(e){ const h=e.target.closest(".fl-h"); if(!h)return; const row=h.closest(".flrow"), f=folderOf(row.dataset.fid); if(!f)return; e.preventDefault();
 const par=fldParentOf(f), sibs=[...el("fl-list").querySelectorAll(".flrow")].filter(r=>{ const x=folderOf(r.dataset.fid); return x&&fldParentOf(x)===par; });
 FDG={row,f,sibs,tgt:null,after:false,y0:e.clientY}; row.classList.add("fl-drag"); try{ h.setPointerCapture(e.pointerId); }catch(er){}
 h.onpointermove=fldDragMove; h.onpointerup=h.onpointercancel=fldDragEnd; }
function fldDragMove(e){ if(!FDG)return; FDG.row.style.transform=`translateY(${e.clientY-FDG.y0}px)`;
 FDG.sibs.forEach(r=>r.classList.remove("fl-ins-a","fl-ins-b")); FDG.tgt=null;
 for(const r of FDG.sibs){ if(r===FDG.row)continue; const b=r.getBoundingClientRect(); if(e.clientY>=b.top&&e.clientY<=b.bottom){ FDG.tgt=r; FDG.after=e.clientY>b.top+b.height/2; r.classList.add(FDG.after?"fl-ins-b":"fl-ins-a"); break; } }
 const lst=el("fl-list").closest(".dlg-b"); if(lst){ const b=lst.getBoundingClientRect(); if(e.clientY<b.top+30)lst.scrollTop-=12; else if(e.clientY>b.bottom-30)lst.scrollTop+=12; } }
async function fldDragEnd(){ const D=FDG; FDG=null; if(!D)return; D.row.style.transform=""; D.row.classList.remove("fl-drag"); D.sibs.forEach(r=>r.classList.remove("fl-ins-a","fl-ins-b"));
 if(!D.tgt)return; const t=folderOf(D.tgt.dataset.fid); if(!t)return; const a=noteFolders.filter(x=>x.id!==D.f.id); let k=a.indexOf(t); if(D.after)k++; a.splice(k,0,D.f); await fldSave(a); fldManage(); }
function fldPal(btn,id){ let p=el("fl-pal"); if(p&&p.dataset.id===id){ p.remove(); return; } if(p)p.remove(); const f=folderOf(id); if(!f)return;
 p=document.createElement("div"); p.id="fl-pal"; p.className="fl-pal"; p.dataset.id=id;
 p.innerHTML=`<div class="fl-palh">สีโฟลเดอร์ “${esc(f.name)}”</div><div class="fl-palg">${FLD_PAL.map(c=>`<button type="button" data-pc="${c}" style="background:${c}"${c.toLowerCase()===String(f.color).toLowerCase()?' class="on"':""} aria-label="สี ${c}"></button>`).join("")}</div>
 <label class="fl-palc">🎨 สีอื่น… <input type="color" value="${/^#[0-9a-f]{6}$/i.test(f.color)?f.color:"#2f80c8"}"></label>${fldKids(id).length?`<label class="fl-palk"><input type="checkbox" id="fl-palkid"> ใช้สีนี้กับโฟลเดอร์ย่อยด้วย</label>`:""}`;
 el("fldlg").appendChild(p); const r=btn.getBoundingClientRect(), d=el("fldlg").getBoundingClientRect(), z=(el("fldlg").offsetWidth?d.width/el("fldlg").offsetWidth:1)||1;
 p.style.top=((r.bottom-d.top)/z+4)+"px"; p.style.left=Math.max(8,Math.min((r.right-d.left)/z-p.offsetWidth,(d.width/z)-p.offsetWidth-8))+"px";
 const apply=async c=>{ if(!/^#[0-9a-f]{6}$/i.test(c))return; const kids=el("fl-palkid")&&el("fl-palkid").checked?fldDesc(id):[id]; p.remove(); await fldSave(noteFolders.map(x=>kids.includes(x.id)?{...x,color:c}:x)); fldManage(); };
 p.querySelectorAll("[data-pc]").forEach(b=>b.onclick=()=>apply(b.dataset.pc)); const ci=p.querySelector("input[type=color]"); ci.onchange=()=>apply(ci.value); }
document.addEventListener("pointerdown",e=>{ const p=el("fl-pal"); if(p&&!e.target.closest("#fl-pal,[data-flcol]"))p.remove(); },true);
// ---------- เลือกหลายบันทึก → ย้ายโฟลเดอร์ / ปักหมุด / เก็บเข้าคลัง ทีเดียว ----------
const NSEL={on:false,ids:new Set()};
{ const _b=noteFolderBar; noteFolderBar=function(){ const h=_b.apply(this,arguments); const btn=`<button type="button" class="fchip add${NSEL.on?" on":""}" id="nsel-tg">${NSEL.on?"✓ กำลังเลือก":"☑ เลือกหลายรายการ"}</button>`; const i=h.lastIndexOf("</div>"); return i>0?h.slice(0,i)+btn+h.slice(i):h+btn; }; }
function nselBar(){ let b=el("nsel-bar"); if(!NSEL.on||view!=="note"){ if(b)b.remove(); return; }
 if(!b){ b=document.createElement("div"); b.id="nsel-bar"; b.className="nsel-bar"; document.body.appendChild(b); }
 const n=NSEL.ids.size;
 b.innerHTML=`<b>เลือก ${n} รายการ</b><button type="button" class="btn ghost sm" data-ns="all">เลือกทั้งหมดที่เห็น</button><button type="button" class="btn sm" data-ns="move"${n?"":" disabled"}>📁 ย้ายไปโฟลเดอร์…</button><button type="button" class="btn ghost sm" data-ns="pin"${n?"":" disabled"}>📌 ปักหมุด</button><button type="button" class="btn ghost sm" data-ns="unpin"${n?"":" disabled"}>เลิกปักหมุด</button><button type="button" class="btn ghost sm" data-ns="arch"${n?"":" disabled"}>🏯 เก็บเข้าคลัง</button><button type="button" class="btn ghost sm ns-del" data-ns="del"${n?"":" disabled"}>🗑 ลบ</button>${n?`<button type="button" class="btn ghost sm" data-ns="none">ล้างที่เลือก</button>`:""}<button type="button" class="btn ghost sm" data-ns="x">เสร็จ</button>`;
 b.onclick=async e=>{ const x=e.target.closest("[data-ns]"); if(!x)return; const k=x.dataset.ns, ids=[...NSEL.ids];
  if(k==="x"){ NSEL.on=false; NSEL.ids.clear(); render(); return; }
  if(k==="none"){ NSEL.ids.clear(); nselPaint(); return; }
  if(k==="arch"){ let ok=0; for(const id of ids){ if(await ntSet(id,{arch:true,pin:false}))ok++; } setFoot("เก็บเข้าคลังแล้ว "+ok+" รายการ (ไม่ได้ลบ · ยังอยู่ในโฟลเดอร์เดิม)"); NSEL.ids.clear(); nselPaint(); return; }
  if(k==="del"){ const L=ids.map(id=>notes.find(x=>x._id===id)).filter(Boolean); if(!L.length)return;
   const ok=await ask(`<b>ลบ ${L.length} รายการที่เลือกใช่ไหมคะ?</b><div style="font-size:13px;margin-top:8px;line-height:1.7;color:var(--ink-3)">${L.slice(0,6).map(n=>"• "+esc(n.title||"ไม่มีหัวข้อ")).join("<br>")}${L.length>6?"<br>… และอีก "+(L.length-6)+" รายการ":""}<br><br>ย้ายไปถังขยะ — กู้คืนได้ภายใน 30 วัน ที่ ตั้งค่า › ถังขยะ</div>`,"ลบ "+L.length+" รายการ");
   if(!ok)return; let done=0; for(const n of L){ try{ await softDel("note",n); done++; }catch(er){ const x=explainErr(er); tell("<b>"+esc(x.title)+"</b>"); break; } }
   setFoot("ลบแล้ว "+done+" รายการ — กู้คืนได้ที่ ตั้งค่า › ถังขยะ"); NSEL.ids.clear(); nselPaint(); return; }
  if(k==="all"){ document.querySelectorAll("#view .notecard[data-nt]").forEach(c=>NSEL.ids.add(c.dataset.nt)); nselPaint(); return; }
  if(k==="move"){ const v=await pickFolder(""); if(v===null)return; await noteMoveTo(ids,v); setFoot("ย้าย "+ids.length+" บันทึกไป"+(v?"โฟลเดอร์ “"+folderName(v)+"”":"ยังไม่จัดโฟลเดอร์")+" แล้ว"); NSEL.ids.clear(); nselPaint(); return; }
  if(k==="pin"||k==="unpin"){ for(const id of ids){ try{ await DB.collection("note").doc(id).set({pin:k==="pin"},{merge:true}); }catch(er){} } setFoot((k==="pin"?"ปักหมุด ":"เลิกปักหมุด ")+ids.length+" บันทึกแล้ว"); NSEL.ids.clear(); nselPaint(); } }; }
function nselPaint(){ document.querySelectorAll("#view .notecard[data-nt]").forEach(c=>{ const on=NSEL.ids.has(c.dataset.nt); c.classList.toggle("nsel-on",on); let k=c.querySelector(".nsel-ck"); if(NSEL.on){ if(!k){ k=document.createElement("span"); k.className="nsel-ck"; c.appendChild(k); } k.textContent=on?"✓":""; } else if(k)k.remove(); });
 const v=el("view"); if(v)v.classList.toggle("nsel-mode",NSEL.on&&view==="note"); nselBar(); }
document.addEventListener("click",e=>{ if(!NSEL.on||view!=="note")return; const c=e.target.closest&&e.target.closest("#view .notecard[data-nt]"); if(!c)return; e.preventDefault(); e.stopPropagation(); const id=c.dataset.nt; if(NSEL.ids.has(id))NSEL.ids.delete(id); else NSEL.ids.add(id); nselPaint(); },true);
{ const _w=wire; wire=function(){ _w.apply(this,arguments); if(view!=="note"&&NSEL.on){ NSEL.on=false; NSEL.ids.clear(); }
  const t=el("nsel-tg"); if(t)t.onclick=()=>{ NSEL.on=!NSEL.on; NSEL.ids.clear(); render(); }; nselPaint(); }; }

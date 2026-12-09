// ===== บันทึก & ไอเดีย: แถบโฟลเดอร์จัดใหม่ (v14.14.77) =====
// แถวหลัก 5 ปุ่ม: 📌 ปักหมุด · 📁 ทั้งหมด · 📫 ยังไม่จัดโฟลเดอร์ · ⭕ แสดง/ซ่อนโฟลเดอร์ · 🏯 คลัง
// โฟลเดอร์ทั้งหมด (+ โฟลเดอร์ · จัดการ · เลือกหลายรายการ) อยู่แถวล่าง แสดงเมื่อกด “แสดงโฟลเดอร์” เท่านั้น (จำค่าไว้ในเครื่อง)
const FBO_K="sw-fldopen";
const fbOpen=()=>{ try{ return localStorage.getItem(FBO_K)==="1"; }catch(e){ return false; } };
// v14.14.81: ตัวเลขบนชิป = จำนวนการ์ดที่จะเห็นจริง (ใช้ตัวกรองเดียวกับรายการ: คลัง/ประเภท/คำค้น/รวมโฟลเดอร์ย่อย)
const fbPool=arch=>{ const fk=R.noteKind||"", q=(R.noteQ||"").toLowerCase(); return notes.filter(n=>ntArch(n)===!!arch&&(!fk||n.kind===fk)&&(!q||((n.title||"")+" "+ntPlain(n)+" "+(n.tag||"")).toLowerCase().includes(q))); };
// v14.14.87: จำนวนที่อยู่ในคลังของแต่ละโฟลเดอร์ (บันทึกในคลังยังอยู่ในโฟลเดอร์เดิม ไม่ได้ลบ)
const fbArchN=key=>{ const P=fbPool(true); if(key==="")return P.length; if(key==="__none")return P.filter(n=>!n.folder||!folderOf(n.folder)).length; const ids=new Set(fldDesc(key)); return P.filter(n=>ids.has(n.folder)).length; };
fbArchN.act=key=>{ const P=fbPool(false), ids=new Set(fldDesc(key)); return P.filter(n=>ids.has(n.folder)).length; };
function fbCount(key,pool){ const P=pool||fbPool(R.noteArch); if(key==="__none")return P.filter(n=>!n.folder||!folderOf(n.folder)).length; const ids=new Set(R.noteSub===false&&key===R.noteFolder?[key]:fldDesc(key)); return P.filter(n=>ids.has(n.folder)).length; }
noteFolderBar=function(){
 const cur=R.noteFolder||"", arch=!!R.noteArch, inF=!!(cur&&cur!=="__none"&&cur!=="__pin"&&folderOf(cur)), open=fbOpen();
 const act=fbPool(false), nArch=fbPool(true).length;
 const chip=(key,label,n,col,on,extra)=>{ const m=(!arch&&key!=="__pin")?fbArchN(key):0; return `<button type="button" class="fchip${on?" on":""}${extra?" "+extra:""}" data-fld="${esc(key)}"${key&&key!=="__none"&&key!=="__pin"?` data-fdrop="${esc(key)}"`:key==="__none"?` data-fdrop=""`:""}${m?` title="ใช้งาน ${n} · ในคลัง ${m} (ยังอยู่ในโฟลเดอร์นี้ ไม่ได้ลบ)"`:""}>${col?`<i style="background:${col}"></i>`:""}<span>${label}</span><b>${n}</b>${m?`<em class="fca">🏯${m}</em>`:""}</button>`; };
 const top=`<div class="fbar fbar-main" id="fbar">`+
  chip("__pin","📌 ปักหมุด",act.filter(n=>n.pin).length,"",!arch&&cur==="__pin","fchip-pin")+
  chip("","📁 ทั้งหมด",act.length,"",!arch&&cur==="")+
  chip("__none","📫 ยังไม่จัดโฟลเดอร์",act.filter(n=>!n.folder||!folderOf(n.folder)).length,"",!arch&&cur==="__none")+
  `<button type="button" class="fchip fchip-tg${open?" on":""}" id="fld-tg" aria-expanded="${open}"><span>⭕ ${open?"ซ่อนโฟลเดอร์ทั้งหมด":"แสดงโฟลเดอร์"}</span><b>${noteFolders.length}</b></button>`+
  `<button type="button" class="fchip fchip-arch${arch?" on":""}" id="fld-arch" title="บันทึกที่เก็บเข้าคลัง (ไม่ได้ลบ)"><span>🏯 คลัง${inF||cur==="__none"?" · "+esc(cur==="__none"?"ยังไม่จัด":folderOf(cur).name):""}</span><b>${inF||cur==="__none"?fbArchN(cur):nArch}</b></button></div>`;
 let rows="";
 if(inF){ const path=fldPath(cur), kids=fldKids(cur), sub=R.noteSub!==false;
  rows+=`<div class="fbar fbar-path" id="fbar1"><span class="fsep">📂</span>${path.map((f,i)=>(i?`<span class="fsep">›</span>`:"")+chip(f.id,esc(f.name),fbCount(f.id),f.color,i===path.length-1)).join("")}</div>`+
   `<div class="fbar" id="fbar2"><button type="button" class="fchip fchip-fa${arch?" on":""}" id="fld-farch">${arch?`↩ รายการใช้งาน <b>${fbArchN.act(cur)}</b>`:`🏯 คลังของโฟลเดอร์นี้ <b>${fbArchN(cur)}</b>`}</button>${kids.map(f=>chip(f.id,esc(f.name),fbCount(f.id),f.color,false)).join("")}${fldDepth(cur)<FLD_MAXD-1?`<button type="button" class="fchip add" id="fld-addsub">＋ โฟลเดอร์ย่อย</button>`:""}${kids.length?`<button type="button" class="fchip add" id="fld-sub" aria-pressed="${sub}">${sub?"✓ ":""}รวมบันทึกในโฟลเดอร์ย่อย</button>`:""}</div>`; }
 if(open)rows+=`<div class="fbar fbar-flds" id="fbar3">${fldKids("").map(f=>chip(f.id,esc(f.name),fbCount(f.id),f.color,(cur===f.id||(inF&&fldPath(cur)[0]&&fldPath(cur)[0].id===f.id)))).join("")}
<button type="button" class="fchip add" id="fld-add">＋ โฟลเดอร์</button>${noteFolders.length?`<button type="button" class="fchip add" id="fld-mng">จัดการ</button>`:""}<button type="button" class="fchip add${NSEL.on?" on":""}" id="nsel-tg">${NSEL.on?"✓ กำลังเลือก":"☑ เลือกหลายรายการ"}</button></div>`;
 return top+rows; };
document.addEventListener("click",e=>{ if(!e.target.closest)return;
 if(e.target.closest("#fbar [data-fld]")){ R.noteArch=false; return; }
 if(e.target.closest("#fbar1 [data-fld],#fbar2 [data-fld],#fbar3 [data-fld]"))return;   // เปลี่ยนโฟลเดอร์ โดยคงโหมด (ใช้งาน/คลัง) เดิม
 const fa=e.target.closest("#fld-farch"); if(fa){ e.preventDefault(); R.noteArch=!R.noteArch; R.notePinAuto=false; render(); return; }
 const t=e.target.closest("#fld-tg"); if(t){ e.preventDefault(); try{ localStorage.setItem(FBO_K,fbOpen()?"0":"1"); }catch(er){} if(!fbOpen()&&NSEL.on){ NSEL.on=false; NSEL.ids.clear(); } render(); return; }
 const a=e.target.closest("#fld-arch"); if(a){ e.preventDefault(); R.noteArch=!R.noteArch; if(R.noteArch){ if(R.noteFolder==="__pin")R.noteFolder=""; R.notePinAuto=false; } render(); } },true);
// ---------- ปุ่มลบบนการ์ดบันทึก (ยืนยันก่อน · ย้ายไปถังขยะ กู้คืนได้ 30 วัน) ----------
document.addEventListener("click",async e=>{ const b=e.target.closest&&e.target.closest("[data-ntdel]"); if(!b)return; e.preventDefault(); e.stopPropagation();
 const n=notes.find(x=>x._id===b.dataset.ntdel); if(!n)return;
 const ok=await ask(`<b>ลบ${n.kind===INKKIND?"สมุด":"บันทึก"} “${esc(n.title||"ไม่มีหัวข้อ")}” ใช่ไหมคะ?</b><div style="font-size:13px;margin-top:8px;line-height:1.7;color:var(--ink-3)">ย้ายไปถังขยะ — กู้คืนได้ภายใน 30 วัน ที่ ตั้งค่า › ถังขยะ</div>`,"ลบ");
 if(!ok)return; try{ await softDel("note",n); setFoot("ลบแล้ว — กู้คืนได้ที่ ตั้งค่า › ถังขยะ"); }catch(er){ const x=explainErr(er); tell("<b>"+esc(x.title)+"</b>"); } },true);

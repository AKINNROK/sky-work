// ===== 🎨 วาดภาพ: หน้าแยกสำหรับระบายสี · สอนวาดภาพ · วาดอิสระ (v14.14.85) =====
// สมุดงานวาด = note.art===1 (สร้างจากหน้านี้/ระบายสี/สอนวาด) หรือสมุดเก่าที่หน้าเป็นเทมเพลทระบายสี/บทเรียน (เดาให้อัตโนมัติ)
// art===0 = ผู้ใช้ย้ายกลับไปบันทึกเอง · งานวาดไม่แสดง/ไม่นับในหน้าบันทึก & ไอเดีย (รวมตัวเลขโฟลเดอร์)
ICON.art='<path d="M12 3a9 9 0 1 0 0 18c1 0 1.6-.7 1.6-1.5 0-.4-.2-.8-.4-1.1-.3-.3-.4-.6-.4-1 0-.8.7-1.5 1.5-1.5H16a5 5 0 0 0 5-5c0-4.4-4-7.9-9-7.9z"/><circle cx="7.5" cy="11" r="1.1"/><circle cx="10.5" cy="7.2" r="1.1"/><circle cx="15.2" cy="7.6" r="1.1"/>';
{ const i=VIEWS.findIndex(v=>v[0]==="note"); VIEWS.splice(i+1,0,["art","วาดภาพ"]); const j=TABS.indexOf("note"); TABS.splice(j+1,0,"art"); TABLABEL.art="วาดภาพ";
  const g=NAVG.find(x=>x[1].includes("note")); if(g){ const k=g[1].indexOf("note"); g[1].splice(k+1,0,"art"); } }
const artKind=n=>{ const t=Object.values(n.ptpl||{}).map(x=>x&&x.k||""); if(t.some(k=>/^les/.test(k))||/^(ฝึกวาด|สมุดฝึกวาด)/.test(n.title||""))return "les"; if(t.some(k=>/^(col|cn)/.test(k))||/^ระบายสี/.test(n.title||""))return "col"; return "free"; };
const isArt=n=>!!n&&n.kind===INKKIND&&(n.art===1||(n.art!==0&&artKind(n)!=="free"));
// หน้าบันทึก: ซ่อนงานวาด (สลับ notes ชั่วคราวระหว่างวาดหน้า)
{ const _n=noteView; noteView=function(){ const all=notes; notes=all.filter(n=>!isArt(n)); try{ return _n.apply(this,arguments); }finally{ notes=all; } }; }
const ART={f:(()=>{ try{ return localStorage.getItem("sw-artf")||""; }catch(e){ return ""; } })()};
function artView(){ const L=notes.filter(isArt).sort((a,b)=>String(b.opened||b.date||"").localeCompare(String(a.opened||a.date||""))), cnt=k=>L.filter(n=>artKind(n)===k).length;
 const shown=L.filter(n=>!ART.f||artKind(n)===ART.f);
 const lab={col:"ระบายสี",les:"ฝึกวาด",free:"วาดอิสระ"}, ico={col:"🖌",les:"✏️",free:"∞"};
 const chip=(k,t,n)=>`<button type="button" class="fchip${ART.f===k?" on":""}" data-artf="${k}"><span>${t}</span><b>${n}</b></button>`;
 const card=n=>{ const k=artKind(n); return `<div class="art-c" data-arto="${n._id}" role="button" tabindex="0"><div class="art-th">${n.thumb?`<img src="${esc(n.thumb)}" alt="" loading="lazy">`:`<span>${ico[k]}</span>`}</div>
  <div class="art-m"><span class="tag${k==="col"?" sky":""}">${ico[k]} ${lab[k]}</span><small>${esc(n.date||"")} · ${n.pages||1} หน้า</small></div><b class="art-t">${esc(n.title||"ไม่มีชื่อ")}</b>
  <div class="art-a"><button type="button" class="ntedit" data-artback="${n._id}" title="ย้ายกลับไปหน้าบันทึก">${svg('<path d="M9 14l-5-5 5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',14)}</button><button type="button" class="ntedit ntdel" data-ntdel="${n._id}" title="ลบ">${svg('<path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12"/><path d="M9 7V4h6v3"/>',14)}</button></div></div>`; };
 return header("🎨 วาดภาพ","ระบายสี · สอนวาดภาพ · วาดอิสระ — แยกจากบันทึกงาน",false)+
 `<div class="art-bar"><button class="btn" id="artColor">${svg('<path d="M5 11l7-7 7 7-7 7z"/><path d="M5 11h14"/><path d="M20 15s2 2.4 2 3.6a2 2 0 0 1-4 0c0-1.2 2-3.6 2-3.6z"/>',18)}<span>ระบายสี (${COL_N} แบบ)</span></button>
 <button class="btn" id="artLesson">${svg('<path d="M3 21l3-1 11-11-2-2L4 18z"/><path d="M14 6l2-2 4 4-2 2"/>',18)}<span>สอนวาดภาพ (${LES.length} บท)</span></button>
 <button class="btn ghost" id="artBoard">${svg('<circle cx="12" cy="12" r="9"/><path d="M8 12c0-2 1.5-3 2.7-3 1.8 0 2.3 3 4.3 3 1.2 0 2-.8 2-2"/>',18)}<span>กระดานวาดอิสระ</span></button>
 <button class="btn ghost" id="artBook">${svg('<path d="M4 20l1-4L17 4l3 3L8 19z"/><path d="M14 7l3 3"/>',18)}<span>สมุดวาดภาพ</span></button></div>
 <div class="card art-card"><div class="fbar">${chip("","🎨 ทั้งหมด",L.length)}${chip("col","🖌 ระบายสี",cnt("col"))}${chip("les","✏️ ฝึกวาด",cnt("les"))}${chip("free","∞ วาดอิสระ",cnt("free"))}</div>
 <div class="art-grid">${shown.map(card).join("")||`<div class="empty">ยังไม่มีผลงาน — เริ่มจาก “ระบายสี” หรือ “สอนวาดภาพ” ด้านบน<br><small>ย้ายสมุดเขียนมือจากหน้าบันทึกมาที่นี่ได้: เปิดสมุด › ⋯ › “ย้ายไปหน้าวาดภาพ”</small></div>`}</div></div>`; }
{ const _r=render; render=function(){ if(view!=="art"||LOADING||(typeof ink!=="undefined"&&ink.note&&document.body.classList.contains("ink-on")))return _r.apply(this,arguments);
  LISTBOX={}; el("view").innerHTML=artView(); paintSync(); wire(); if(typeof AI!=="undefined"&&AI.open&&typeof aiPopRender==="function")aiPopRender(); if(typeof pushPlanKick==="function")pushPlanKick(); }; }
async function artSet(id,v){ const n=notes.find(x=>x._id===id); if(!n)return; n.art=v; try{ await DB.collection("note").doc(id).set({art:v,...(v?{folder:""}:{})},{merge:true}); }catch(e){ const x=explainErr(e); tell("<b>"+esc(x.title)+"</b>"); return; } setFoot(v?"ย้ายไปหน้า 🎨 วาดภาพแล้ว":"ย้ายกลับไปหน้าบันทึกแล้ว"); render(); }
{ const _w=wire; wire=function(){ _w.apply(this,arguments); if(view!=="art")return;
  const on=(id,f)=>{ const b=el(id); if(b)b.onclick=f; };
  on("artColor",()=>inkColorGallery()); on("artLesson",()=>inkLessonGallery());
  on("artBoard",()=>inkNew({mode:"board",art:1,title:"วาดอิสระ "+fmtDate(isoOf(new Date()))}));
  on("artBook",()=>inkNew({mode:"page",tpl:"blank",art:1,title:"สมุดวาดภาพ "+fmtDate(isoOf(new Date()))}));
  document.querySelectorAll("[data-artf]").forEach(b=>b.onclick=()=>{ ART.f=b.dataset.artf; try{ localStorage.setItem("sw-artf",ART.f); }catch(e){} render(); });
  document.querySelectorAll("[data-arto]").forEach(c=>{ const open=e=>{ if(e.target.closest("button"))return; const n=notes.find(x=>x._id===c.dataset.arto); if(n)inkOpen(n); }; c.onclick=open; c.onkeydown=e=>{ if(e.key==="Enter")open(e); }; });
  document.querySelectorAll("[data-artback]").forEach(b=>b.onclick=e=>{ e.stopPropagation(); artSet(b.dataset.artback,0); }); }; }
// สมุด ⋯ เมนู: ย้ายไป/กลับ
{ const _m=inkMoreMenu; inkMoreMenu=function(a){ const r=_m.apply(this,arguments); try{ const p=el("ink-pop"), n=ink.note&&notes.find(x=>x._id===ink.note._id)||ink.note; if(!p||!n)return r;
  const b=document.createElement("button"); b.type="button"; b.className="ink-mi"; b.dataset.imart="1"; b.textContent=isArt(n)?"↩ ย้ายกลับไปหน้าบันทึก":"🎨 ย้ายไปหน้าวาดภาพ"; p.insertBefore(b,p.firstChild);
  b.onclick=async e=>{ e.stopPropagation(); inkClosePop(); const v=isArt(n)?0:1; ink.note.art=v; await artSet(n._id,v); }; }catch(e){ console.error(e); } return r; }; }
// เลือกหลายรายการในหน้าบันทึก → ย้ายไปวาดภาพ
{ const _b=nselBar; nselBar=function(){ const r=_b.apply(this,arguments); try{ const bar=el("nsel-bar"); if(!bar||bar.querySelector('[data-ns="art"]'))return r; const x=bar.querySelector('[data-ns="x"]'); const b=document.createElement("button"); b.type="button"; b.className="btn ghost sm"; b.dataset.ns="art"; b.textContent="🎨 ย้ายไปวาดภาพ"; if(!NSEL.ids.size)b.disabled=true; bar.insertBefore(b,x);
  b.onclick=async e=>{ e.stopPropagation(); const ids=[...NSEL.ids].filter(id=>{ const n=notes.find(x=>x._id===id); return n&&n.kind===INKKIND; }); if(!ids.length){ tell("ย้ายได้เฉพาะ “สมุดเขียนมือ / กระดาน” ค่ะ"); return; } for(const id of ids){ const n=notes.find(x=>x._id===id); if(n)n.art=1; try{ await DB.collection("note").doc(id).set({art:1,folder:""},{merge:true}); }catch(er){} } setFoot("ย้าย "+ids.length+" สมุดไปหน้าวาดภาพแล้ว"); NSEL.ids.clear(); render(); }; }catch(e){} return r; }; }

// ===== ระบายสี/ฝึกวาด: แถบเครื่องมือระบายสีแบบเห็นชัด (v14.14.90) =====
// ปัญหา: เปิดหน้าระบายสีแล้วหาถังสี/ปากกา/ไฮไลต์ไม่เจอ (ไอคอนเล็กปนกับเครื่องมือทำงาน 20 ตัว · มือถืออยู่นอกจอ ต้องเลื่อน · เลือกถังสีแล้วไม่มีแถบสี)
// แก้: สมุดระบายสี/ฝึกวาด/ภาพของฉัน → แถบ “ระบายสี” ใต้หัว: ปุ่มใหญ่มีชื่อ 🪣 ถังสี · ✏️ ปากกา · 🖍 ไฮไลต์ · ยางลบ · ✋ เลื่อน + จานสี 24 สี
//     เปิดหน้าระบายสี = เลือกถังสีให้เลย · ฝึกวาด = ปากกา · ถังสีในแถบเครื่องมือหลักมีแถบสีแล้ว
const ART_PAL=["#e53935","#fb8c00","#fdd835","#7cb342","#43a047","#00acc1","#1e88e5","#3949ab","#8e24aa","#d81b60","#f8bbd0","#795548","#9e9e9e","#212121"];   // v14.14.93: ย่อเหลือ 14 สี (＋ = พาเลตเต็ม 38 สี)
const ART_TOOLS=[["fill","🪣","ถังสี"],["pen","✏️","ปากกา"],["hl","🖍","ไฮไลต์"],["eraser","🧽","ยางลบ"],["hand","✋","เลื่อน"]];
const inkArtKind=n=>{ if(!n||n.kind!==INKKIND)return ""; const ks=Object.values(n.ptpl||{}).map(t=>t&&t.k||""); if(ks.some(k=>/^les/.test(k))||/^(ฝึกวาด|สมุดฝึกวาด)/.test(n.title||""))return "les"; if(ks.some(k=>/^(col|cn)\d/.test(k))||/^ระบายสี/.test(n.title||""))return "col"; return n.art===1?"free":""; };
function inkArtBar(){ const d=el("inkdlg"); if(!d)return; let b=el("ink-artbar"); const kind=ink.note?inkArtKind(ink.note):"";
 d.classList.toggle("art-mode",!!kind); if(!kind){ if(b)b.hidden=true; return; }
 if(!b){ b=document.createElement("div"); b.id="ink-artbar"; b.className="ink-artbar"; const top=d.querySelector(".ink-top"); top.insertAdjacentElement("afterend",b);
  b.addEventListener("click",e=>{ const c=e.target.closest("[data-icolor]"); if(c&&!["fill","pen","hl"].includes(ink.tool)){ ink.tool="fill"; ink.sel=null; } },true); }
 b.hidden=false; const key=ink.tool==="hl"?"hl":"pen", cur=(ink.color[key]||"").toLowerCase(), pal=ink.tool==="hl"?INK_HL:ART_PAL;
 b.innerHTML=`<span class="ab-tools">${ART_TOOLS.map(([k,i,l])=>`<button type="button" class="ab-t${ink.tool===k?" on":""}" data-itool="${k}" aria-pressed="${ink.tool===k}" title="${l}"><span>${i}</span><em>${l}</em></button>`).join("")}</span>`+
  `<span class="ab-cols">${typeof inkGradStops==="function"?(()=>{ const st=inkGradStops(); return `<button type="button" class="ab-c ink-gchip${inkGrad.on?" on":""}" data-igrad="tg" title="${inkGrad.on?"กำลังไล่สี — แตะเพื่อปิด":"ไล่สี"}" aria-label="ไล่สี" style="background:${st?inkGradCss(st):"conic-gradient(#e53935,#fdd835,#43a047,#1e88e5,#8e24aa,#e53935)"}"></button>`; })():""}${pal.map(c=>`<button type="button" class="ab-c${cur===c.toLowerCase()?" on":""}" data-icolor="${c}" style="background:${c}" aria-label="สี ${c}"></button>`).join("")}${cur&&!pal.some(c=>c.toLowerCase()===cur)?`<button type="button" class="ab-c on" data-icolor="${cur}" style="background:${cur}" aria-label="สีที่เลือก"></button>`:""}<button type="button" class="ab-c ab-more" data-icmore="1" title="สีเพิ่มเติม / เลือกสีเอง" aria-label="สีเพิ่มเติม">＋</button></span>`+
  ""; }
{ const _t=inkToolbar; inkToolbar=function(){ const r=_t.apply(this,arguments); try{
  // ถังสีในแถบหลัก: แสดงแถบสีด้วย (เดิมว่าง)
  const box=el("ink-colors"); if(box&&ink.tool==="fill"&&!box.innerHTML){ const cur=ink.color.pen; box.innerHTML=INK_PEN.map(c=>`<button type="button" class="ink-c${cur===c?" on":""}" data-icolor="${c}" style="background:${c}" aria-label="สี ${c}"></button>`).join("")+`<button type="button" class="ink-c ink-cmore" data-icmore="1" title="สีเพิ่มเติม" aria-label="สีเพิ่มเติม">＋</button>`; }
  inkArtBar(); }catch(e){ console.error(e); } return r; }; }
// เปิดสมุดระบายสี → ถังสี · ฝึกวาด → ปากกา
{ const _o=inkOpen; inkOpen=function(n){ const k=inkArtKind(n); if(k==="col")ink.tool="fill"; else if(k==="les"&&!["pen","hl","eraser"].includes(ink.tool))ink.tool="pen"; else if(!k&&ink.tool==="fill")ink.tool="pen"; const r=_o.apply(this,arguments); try{ inkArtBar(); }catch(e){} return r; }; }
el("inkdlg")&&el("inkdlg").addEventListener("close",()=>{ const b=el("ink-artbar"); if(b)b.hidden=true; el("inkdlg").classList.remove("art-mode"); });

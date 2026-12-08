// ===== ระบายสี/ฝึกวาด: แถบเครื่องมือระบายสีแบบเห็นชัด (v14.14.90) =====
// ปัญหา: เปิดหน้าระบายสีแล้วหาถังสี/ปากกา/ไฮไลต์ไม่เจอ (ไอคอนเล็กปนกับเครื่องมือทำงาน 20 ตัว · มือถืออยู่นอกจอ ต้องเลื่อน · เลือกถังสีแล้วไม่มีแถบสี)
// แก้: สมุดระบายสี/ฝึกวาด/ภาพของฉัน → แถบ “ระบายสี” ใต้หัว: ปุ่มใหญ่มีชื่อ 🪣 ถังสี · ✏️ ปากกา · 🖍 ไฮไลต์ · ยางลบ · ✋ เลื่อน + จานสี 24 สี
//     เปิดหน้าระบายสี = เลือกถังสีให้เลย · ฝึกวาด = ปากกา · ถังสีในแถบเครื่องมือหลักมีแถบสีแล้ว
const ART_PAL=["#e53935","#f4511e","#fb8c00","#ffb300","#fdd835","#fff176","#c0ca33","#7cb342","#43a047","#aed581","#00897b","#00acc1","#81d4fa","#1e88e5","#3949ab","#b39ddb","#8e24aa","#d81b60","#f06292","#f8bbd0","#a1887f","#795548","#9e9e9e","#212121"];
const ART_TOOLS=[["fill","🪣","ถังสี"],["pen","✏️","ปากกา"],["hl","🖍","ไฮไลต์"],["eraser","🧽","ยางลบ"],["hand","✋","เลื่อน"]];
const inkArtKind=n=>{ if(!n||n.kind!==INKKIND)return ""; const ks=Object.values(n.ptpl||{}).map(t=>t&&t.k||""); if(ks.some(k=>/^les/.test(k))||/^(ฝึกวาด|สมุดฝึกวาด)/.test(n.title||""))return "les"; if(ks.some(k=>/^(col|cn)\d/.test(k))||/^ระบายสี/.test(n.title||""))return "col"; return n.art===1?"free":""; };
function inkArtBar(){ const d=el("inkdlg"); if(!d)return; let b=el("ink-artbar"); const kind=ink.note?inkArtKind(ink.note):"";
 d.classList.toggle("art-mode",!!kind); if(!kind){ if(b)b.hidden=true; return; }
 if(!b){ b=document.createElement("div"); b.id="ink-artbar"; b.className="ink-artbar"; const top=d.querySelector(".ink-top"); top.insertAdjacentElement("afterend",b);
  b.addEventListener("click",e=>{ const c=e.target.closest("[data-icolor]"); if(c&&!["fill","pen","hl"].includes(ink.tool)){ ink.tool="fill"; ink.sel=null; } },true); }
 b.hidden=false; const key=ink.tool==="hl"?"hl":"pen", cur=(ink.color[key]||"").toLowerCase(), pal=ink.tool==="hl"?INK_HL_ALL:ART_PAL;
 b.innerHTML=`<span class="ab-tools">${ART_TOOLS.map(([k,i,l])=>`<button type="button" class="ab-t${ink.tool===k?" on":""}" data-itool="${k}" aria-pressed="${ink.tool===k}"><span>${i}</span>${l}</button>`).join("")}</span>`+
  `<span class="ab-cols">${pal.map(c=>`<button type="button" class="ab-c${cur===c.toLowerCase()?" on":""}" data-icolor="${c}" style="background:${c}" aria-label="สี ${c}"></button>`).join("")}${cur&&!pal.some(c=>c.toLowerCase()===cur)?`<button type="button" class="ab-c on" data-icolor="${cur}" style="background:${cur}" aria-label="สีที่เลือก"></button>`:""}<button type="button" class="ab-c ab-more" data-icmore="1" title="เลือกสีเอง / สีเพิ่มเติม" aria-label="สีเพิ่มเติม">＋</button></span>`+
  `<span class="ab-hint">${ink.tool==="fill"?"แตะในช่องว่างเพื่อเติมสี · แตะซ้ำเพื่อเปลี่ยนสี":ink.tool==="hand"?"ลากเพื่อเลื่อน · สองนิ้วเพื่อซูม":ink.tool==="eraser"?"ลากทับสีที่ต้องการลบ":"เลือกสีแล้วระบายได้เลย"}</span>`; }
{ const _t=inkToolbar; inkToolbar=function(){ const r=_t.apply(this,arguments); try{
  // ถังสีในแถบหลัก: แสดงแถบสีด้วย (เดิมว่าง)
  const box=el("ink-colors"); if(box&&ink.tool==="fill"&&!box.innerHTML){ const cur=ink.color.pen; box.innerHTML=INK_PEN.map(c=>`<button type="button" class="ink-c${cur===c?" on":""}" data-icolor="${c}" style="background:${c}" aria-label="สี ${c}"></button>`).join("")+`<button type="button" class="ink-c ink-cmore" data-icmore="1" title="สีเพิ่มเติม" aria-label="สีเพิ่มเติม">＋</button>`; }
  inkArtBar(); }catch(e){ console.error(e); } return r; }; }
// เปิดสมุดระบายสี → ถังสี · ฝึกวาด → ปากกา
{ const _o=inkOpen; inkOpen=function(n){ const k=inkArtKind(n); if(k==="col")ink.tool="fill"; else if(k==="les"&&!["pen","hl","eraser"].includes(ink.tool))ink.tool="pen"; else if(!k&&ink.tool==="fill")ink.tool="pen"; const r=_o.apply(this,arguments); try{ inkArtBar(); }catch(e){} return r; }; }
el("inkdlg")&&el("inkdlg").addEventListener("close",()=>{ const b=el("ink-artbar"); if(b)b.hidden=true; el("inkdlg").classList.remove("art-mode"); });

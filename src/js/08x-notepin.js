// ===== บันทึก & ไอเดีย: เปิดมาเจอ “📌 ปักหมุด” ก่อน · แยกจาก “ทั้งหมด” (v14.14.75) =====
if(R.noteFolder===undefined){ R.noteFolder="__pin"; R.notePinAuto=true; }
const ntPinN=()=>notes.filter(n=>n.pin&&!ntArch(n)).length;
{ const _f=noteFolderFilter; noteFolderFilter=function(n){ if(R.noteFolder==="__pin")return (R.noteArch||(R.noteQ||"").trim())?true:!!n.pin; return _f.apply(this,arguments); }; }
{ const _b=noteFolderBar; noteFolderBar=function(){ const h=_b.apply(this,arguments), on=R.noteFolder==="__pin";
  const chip=`<button type="button" class="fchip fchip-pin${on?" on":""}" data-fld="__pin" title="บันทึกที่ปักหมุดไว้"><span>📌 ปักหมุด</span><b>${ntPinN()}</b></button>`;
  return h.replace('<div class="fbar" id="fbar">','<div class="fbar" id="fbar">'+chip); }; }
// ครั้งแรกที่เปิด (ยังไม่ได้เลือกเอง) แต่ไม่มีบันทึกปักหมุด → แสดง “ทั้งหมด” แทน
{ const _n=noteView; noteView=function(){ if(R.noteFolder==="__pin"&&R.notePinAuto&&!LOADING&&notes.length&&!ntPinN())R.noteFolder="";
  let h=_n.apply(this,arguments); if(R.noteFolder==="__pin")h=h.replace('ยังไม่มีบันทึก — กด “เขียนบันทึก”','ยังไม่มีบันทึกที่ปักหมุด — เปิดบันทึกแล้วกด “ปักหมุด” หรือกดชิป “ทั้งหมด” เพื่อดูทุกบันทึก'); return h; }; }
document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-fld]"); if(b)R.notePinAuto=false; },true);

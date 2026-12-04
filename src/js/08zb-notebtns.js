// ===== บันทึก & ไอเดีย: ปุ่มด้านบนเรียงใหม่ + ระบายสี + สอนวาดภาพ (v14.14.81) =====
// ลำดับ: กระดานกว้าง · ระบายสี · สอนวาดภาพ · สมุดเขียนมือ · เขียนบันทึก · นำเข้า PDF
{ const _n=noteView; noteView=function(){ let h=_n.apply(this,arguments); try{
  const grab=id=>{ const m=h.match(new RegExp('<button class="btn[^"]*" id="'+id+'"[\\s\\S]*?</button>')); return m?m[0]:""; };
  const bB=grab("addBoard"), bI=grab("addInk"), bN=grab("addNote"), bP=grab("addPdf"); if(!bB||!bI||!bN)return h;
  const bC=`<button class="btn ghost" id="addColor" title="หน้าระบายสี 40 แบบ + ถังสีเติมสีในช่อง">${svg('<path d="M5 11l7-7 7 7-7 7z"/><path d="M5 11h14"/><path d="M20 15s2 2.4 2 3.6a2 2 0 0 1-4 0c0-1.2 2-3.6 2-3.6z"/>',18)}<span>ระบายสี</span></button>`;
  const bL=`<button class="btn ghost" id="addLesson" title="สอนวาดภาพ ${typeof LES!=="undefined"?LES.length:28} บท จากเริ่มต้นถึงมืออาชีพ พร้อมหน้าฝึก">${svg('<path d="M3 21l3-1 11-11-2-2L4 18z"/><path d="M14 6l2-2 4 4-2 2"/><path d="M3 4h7M3 8h4"/>',18)}<span>สอนวาดภาพ</span></button>`;
  [bB,bI,bN,bP].forEach(b=>{ if(b)h=h.replace(b,""); });
  h=h.replace('<span style="display:flex;gap:8px;flex-wrap:wrap">','<span class="nt-addbar" style="display:flex;gap:8px;flex-wrap:wrap">'+bB+bC+bL+bI+bN+bP);
 }catch(e){ console.error(e); } return h; }; }
{ const _w=wire; wire=function(){ _w.apply(this,arguments); if(view!=="note")return;
  const c=el("addColor"); if(c)c.onclick=()=>inkColorGallery(); const l=el("addLesson"); if(l)l.onclick=()=>inkLessonGallery(); }; }

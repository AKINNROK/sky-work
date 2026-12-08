// ===== บันทึก & ไอเดีย: ปุ่มด้านบน (v14.14.85 — งานวาดย้ายไปหน้า 🎨 วาดภาพ) =====
// ลำดับ: กระดานกว้าง · สมุดเขียนมือ · เขียนบันทึก · นำเข้า PDF · 🎨 วาดภาพ →
{ const _n=noteView; noteView=function(){ let h=_n.apply(this,arguments); try{
  const grab=id=>{ const m=h.match(new RegExp('<button class="btn[^"]*" id="'+id+'"[\\s\\S]*?</button>')); return m?m[0]:""; };
  const bB=grab("addBoard"), bI=grab("addInk"), bN=grab("addNote"), bP=grab("addPdf"); if(!bB||!bI||!bN)return h;
  const bA=`<button class="btn ghost" id="goArt" title="ระบายสี · สอนวาดภาพ · วาดอิสระ — แยกจากบันทึกงาน">${svg(ICON.art||'<circle cx="12" cy="12" r="9"/>',18)}<span>วาดภาพ →</span></button>`;
  [bB,bI,bN,bP].forEach(b=>{ if(b)h=h.replace(b,""); });
  h=h.replace('<span style="display:flex;gap:8px;flex-wrap:wrap">','<span class="nt-addbar" style="display:flex;gap:8px;flex-wrap:wrap">'+bB+bI+bN+bP);   // v14.14.88: ตัดปุ่ม “วาดภาพ →” (ซ้ำกับแท็บวาดภาพ)
 }catch(e){ console.error(e); } return h; }; }
{ const _w=wire; wire=function(){ _w.apply(this,arguments); if(view!=="note")return; const a=el("goArt"); if(a)a.onclick=()=>{ view="art"; renderNav(); render(); scrollTo(0,0); }; }; }

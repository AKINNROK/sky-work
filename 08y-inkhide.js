// ===== สมุดเขียนมือ: ปุ่ม “ซ่อน” แถบเครื่องมือ + ไม้บรรทัด (เหลือแค่ชื่อ/บันทึก/ย้อน) (v14.14.76) =====
// ซ่อนแล้ว: เขียนต่อด้วยเครื่องมือ/สีเดิมได้ · ปุ่ม “เครื่องมือ” แสดงกลับ · จำค่าไว้ในเครื่อง · คีย์ลัด Ctrl/⌘+. สลับ
const INKH_K="sw-inkhide";
const inkHideOn=()=>{ try{ return localStorage.getItem(INKH_K)==="1"; }catch(e){ return false; } };
function inkHideSet(on){ try{ localStorage.setItem(INKH_K,on?"1":"0"); }catch(e){} inkHidePaint(); }
function inkHidePaint(){ const d=el("inkdlg"), b=el("ink-hidebtn"); if(!d||!b)return; const on=inkHideOn();
 if(window.inkTopReset)window.inkTopReset(); d.classList.toggle("ink-hide",on);
 b.innerHTML=on?"🧰 เครื่องมือ":"⌃ ซ่อน"; b.title=on?"แสดงแถบเครื่องมือและไม้บรรทัด (Ctrl/⌘+.)":"ซ่อนแถบเครื่องมือและไม้บรรทัด เพื่อให้มีพื้นที่เขียนมากขึ้น (Ctrl/⌘+.)"; b.setAttribute("aria-pressed",on?"true":"false");
 const cur=document.querySelector("#ink-tools [aria-pressed=true], #ink-tools .on"), ic=el("ink-hidecur");
 if(ic){ ic.innerHTML=on&&cur?cur.innerHTML:""; ic.hidden=!on||!cur; }
 requestAnimationFrame(()=>{ try{ if(typeof inkApply==="function"&&ink.note)inkApply(); }catch(e){} }); }
(function(){ const sv=el("ink-savebtn"); if(!sv)return;
 const b=document.createElement("button"); b.type="button"; b.className="ink-t ink-hidebtn"; b.id="ink-hidebtn"; sv.after(b);
 const c=document.createElement("span"); c.id="ink-hidecur"; c.className="ink-hidecur"; c.hidden=true; c.title="เครื่องมือที่ใช้อยู่"; b.after(c);
 b.addEventListener("click",e=>{ e.preventDefault(); e.stopPropagation(); inkHideSet(!inkHideOn()); });
 ["pointerdown","pointerup"].forEach(t=>b.addEventListener(t,e=>e.stopPropagation()));
 document.addEventListener("keydown",e=>{ const d=el("inkdlg"); if(!d||!d.open)return; if((e.ctrlKey||e.metaKey)&&e.key==="."){ e.preventDefault(); inkHideSet(!inkHideOn()); } });
 const d=el("inkdlg"); if(d)new MutationObserver(()=>{ if(d.open)inkHidePaint(); }).observe(d,{attributes:true,attributeFilter:["open"]});
})();
{ const _t=inkToolbar; inkToolbar=function(){ const r=_t.apply(this,arguments); try{ if(inkHideOn()){ const cur=document.querySelector("#ink-tools [aria-pressed=true], #ink-tools .on"), ic=el("ink-hidecur"); if(ic&&cur){ ic.innerHTML=cur.innerHTML; ic.hidden=false; } } }catch(e){} return r; }; }

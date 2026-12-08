// ===== v14.14.88: ปรับใช้งานง่ายจากการทดสอบแบบผู้ใช้ =====
// (1) มือถือ: ปุ่มลอยไม่บังเนื้อหา — ซ่อนปุ่ม AI ลอย (ยังเปิดได้จากเมนู ✨) · ปุ่ม ＋ หลบเมื่อเลื่อนลง โผล่เมื่อเลื่อนขึ้น/หยุด
// (3) คลังอัตโนมัติ: ค่าเริ่มต้น 60 วัน · บันทึกการประชุมไม่เข้าคลังเอง (ปิดได้) · แจ้งล่วงหน้า 3 วัน + ปุ่ม “เก็บไว้ใช้ต่อทั้งหมด”
// ---------- (1) ปุ่ม ＋ หลบตอนเลื่อน ----------
(function(){ let y0=scrollY, tm=0; const set=h=>document.body.classList.toggle("fab-away",h);
 addEventListener("scroll",()=>{ const y=scrollY, dy=y-y0; if(Math.abs(dy)<6)return; if(innerWidth<=820&&dy>0&&y>120)set(true); else if(dy<0)set(false); y0=y; clearTimeout(tm); tm=setTimeout(()=>set(false),1400); },{passive:true}); })();
// ---------- (3) คลังอัตโนมัติ ----------
let NT_KEEPMTG=true;
sub("meta/notearch",d=>{ if(d&&typeof d.mtg==="boolean")NT_KEEPMTG=d.mtg; });
const ntAutoOk=n=>!(NT_KEEPMTG&&n.kind==="บันทึกการประชุม");
{ const _a=ntArch; ntArch=function(n){ if(!n)return false; if(n.arch===true)return true; if(!ntAutoOk(n))return false; return _a.apply(this,arguments); }; }
// ใกล้เข้าคลัง: เหลือ ≤3 วัน
const ntSoon=()=>NT_DAYS>0?notes.filter(n=>n.arch!==true&&!n.pin&&ntAutoOk(n)&&!ntArch(n)&&ntLast(n)&&ntIdle(n)>NT_DAYS-3):[];
async function ntKeepAll(L){ for(const n of L){ await ntSet(n._id,{opened:ntToday()}); await new Promise(r=>setTimeout(r,80)); } setFoot("เก็บไว้ใช้ต่อแล้ว "+L.length+" รายการ — นับวันใหม่จากวันนี้"); }
{ const _n=noteView; noteView=function(){ let h=_n.apply(this,arguments); try{ if(R.noteArch||LOADING)return h; const L=ntSoon(); if(!L.length)return h;
  const rows=L.sort((a,b)=>ntIdle(b)-ntIdle(a)).map(n=>Object.assign(dlNt(n),{t2:(n.kind||"โน้ต")+" · อีก "+Math.max(0,NT_DAYS-ntIdle(n)+1)+" วันเข้าคลัง"}));
  const bar=`<div class="ntsoon" role="status">⏳ <b>${L.length} รายการ</b> จะเข้าคลังอัตโนมัติภายใน 3 วัน (ไม่ได้เปิดเกือบ ${NT_DAYS} วัน) — ไม่ได้ลบ ยังอยู่ในโฟลเดอร์เดิม<span style="flex:1"></span><button type="button" class="btn ghost" ${regList("ntSoon","ใกล้เข้าคลังอัตโนมัติ (ภายใน 3 วัน)",rows)}>ดูรายการ</button><button type="button" class="btn" id="nt-keepall">เก็บไว้ใช้ต่อทั้งหมด</button></div>`;
  const i=h.indexOf('<div class="fbar fbar-main"'); h=i>=0?h.slice(0,i)+bar+h.slice(i):h; }catch(e){ console.error(e); } return h; }; }
{ const _v=ntVaultBar; ntVaultBar=function(){ let h=_v.apply(this,arguments); try{ h=h.replace(/<\/div>\s*$/,`<label class="ntva chk"><input type="checkbox" id="nt-keepmtg"${NT_KEEPMTG?" checked":""}> บันทึกการประชุมไม่เข้าคลังเอง (เก็บเองได้)</label></div>`); }catch(e){} return h; }; }
{ const _w=wire; wire=function(){ _w.apply(this,arguments); if(view!=="note")return;
  const k=el("nt-keepall"); if(k)k.onclick=async()=>{ k.disabled=true; await ntKeepAll(ntSoon()); };
  const m=el("nt-keepmtg"); if(m)m.onchange=async()=>{ NT_KEEPMTG=m.checked; try{ await DB.doc("meta/notearch").set({days:NT_DAYS,mtg:NT_KEEPMTG}); }catch(x){ const y=explainErr(x); tell("<b>"+esc(y.title)+"</b>"); } render(); setFoot(NT_KEEPMTG?"บันทึกการประชุมจะไม่เข้าคลังเอง":"บันทึกการประชุมเข้าคลังอัตโนมัติได้เหมือนบันทึกอื่น"); }; }; }

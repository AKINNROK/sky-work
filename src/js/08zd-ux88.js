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
{ const _a=ntArch; ntArch=function(n){ if(!n)return false; if(n.pin)return false;   // v14.14.100: ปักหมุด = ไม่อยู่ในคลังเด็ดขาด (ทั้งอัตโนมัติและค้างจากเดิม)
 if(n.arch===true)return true; if(!ntAutoOk(n))return false; return _a.apply(this,arguments); }; }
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
// v14.14.100: ดึงบันทึกที่ปักหมุดแต่ค้าง arch:true กลับรายการใช้งาน (ทำครั้งเดียวหลังโหลด · ซ้ำได้ปลอดภัย) · ปักหมุดตอนอยู่ในคลัง = ออกจากคลังทันที
let ntPinFixDone=false;
async function ntPinFix(){ if(ntPinFixDone||LOADING||!DB||!notes.length)return; ntPinFixDone=true; const L=notes.filter(n=>n.pin&&n.arch===true); for(const n of L){ await ntSet(n._id,{arch:false,opened:ntToday()}); await new Promise(r=>setTimeout(r,80)); } if(L.length)setFoot("ดึงบันทึกที่ปักหมุดกลับจากคลังแล้ว "+L.length+" รายการ"); }
{ const _w=wire; wire=function(){ _w.apply(this,arguments); try{ ntPinFix(); }catch(e){} }; }
// ===== v14.14.101: คลังเข้าใจง่ายขึ้น — ปุ่ม ⓘ อธิบาย + ตั้งค่าในที่เดียว · ป้าย “⏳ เข้าคลังใน X วัน” บนการ์ด (≤7 วัน) =====
function ntArchHelp(){ const days=NT_DAYS, opt=[[0,"ปิด (เก็บเองเท่านั้น)"],[30,"30 วัน"],[60,"60 วัน"],[90,"90 วัน"],[180,"180 วัน"]];
 tell(`<b>🏯 คลัง ทำงานยังไง</b>
<div style="font-size:13.5px;line-height:1.85;margin-top:8px">
<b>1. คลัง = ที่พักบันทึกที่ไม่ค่อยได้ใช้</b> — ไม่ได้ลบ · ยังอยู่ในโฟลเดอร์เดิม · ค้นหาเจอเสมอ<br>
<b>2. เข้าคลังได้ 2 ทาง</b><br>&nbsp;&nbsp;• กดปุ่ม 🏯 บนการ์ด (เก็บเอง)<br>&nbsp;&nbsp;• ไม่ได้เปิดเกิน <b>${days?days+" วัน":"— (ปิดอยู่)"}</b> → เข้าคลังเอง · มีแถบเตือนก่อน 3 วัน + ป้าย ⏳ บนการ์ด<br>
<b>3. ไม่เข้าคลังอัตโนมัติ</b>: 📌 บันทึกที่ปักหมุด${NT_KEEPMTG?" · บันทึกการประชุม":""}<br>
<b>4. เอากลับ</b>: กด ↩ บนการ์ดในคลัง · หรือเปิดแก้ไขแล้วบันทึก · หรือปักหมุด<br>
<b>5. ดูคลังเฉพาะโฟลเดอร์</b>: เข้าโฟลเดอร์ › ปุ่ม “🏯 คลังของโฟลเดอร์นี้” · ตัวเลข 🏯 บนชิปโฟลเดอร์ = จำนวนในคลังของโฟลเดอร์นั้น</div>
<div style="margin-top:12px;padding:10px 12px;background:var(--paper);border-radius:12px;font-size:13px;display:grid;gap:8px">
<label>เข้าคลังอัตโนมัติเมื่อไม่ได้เปิดเกิน <select id="nah-days">${opt.map(([v,l])=>`<option value="${v}"${days===v?" selected":""}>${l}</option>`).join("")}${opt.some(o=>o[0]===days)?"":`<option value="${days}" selected>${days} วัน</option>`}</select></label>
<label style="display:flex;align-items:center;gap:8px;cursor:pointer"><input type="checkbox" id="nah-mtg"${NT_KEEPMTG?" checked":""} style="width:18px;height:18px;flex:none;margin:0"> บันทึกการประชุมไม่เข้าคลังเอง</label></div>`);
 { const h=document.querySelector("#cdlg .dlg-h"); if(h){ const old=h.textContent; h.textContent="คลังบันทึก"; el("cdlg").addEventListener("close",()=>{ h.textContent=old; },{once:true}); } }
 setTimeout(()=>{ const save=async()=>{ const d=el("nah-days"), m=el("nah-mtg"); if(!d||!m)return; NT_DAYS=+d.value; NT_KEEPMTG=m.checked; try{ await DB.doc("meta/notearch").set({days:NT_DAYS,mtg:NT_KEEPMTG}); }catch(x){ const y=explainErr(x); tell("<b>"+esc(y.title)+"</b>"); return; } render(); setFoot(NT_DAYS?"เข้าคลังอัตโนมัติเมื่อไม่ได้เปิดเกิน "+NT_DAYS+" วัน":"ปิดเข้าคลังอัตโนมัติแล้ว — คลังมีเฉพาะที่เก็บเอง"); };
  ["nah-days","nah-mtg"].forEach(id=>{ const x=el(id); if(x)x.onchange=save; }); },50); }
{ const _b=noteFolderBar; noteFolderBar=function(){ const h=_b.apply(this,arguments); const lab=NT_DAYS?"อัตโนมัติ "+NT_DAYS+" วัน":"เก็บเองเท่านั้น"; return h.replace(/(<button type="button" class="fchip fchip-arch[^>]*>[\s\S]*?<\/button>)/,m=>m+'<button type="button" class="fchip fchip-info" id="nt-arch-info" title="คลังทำงานยังไง / ตั้งค่า" aria-label="คลังทำงานยังไง">ⓘ '+lab+'</button>'); }; }
document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("#nt-arch-info"); if(!b)return; e.preventDefault(); e.stopPropagation(); ntArchHelp(); },true);
{ const _w=wire; wire=function(){ _w.apply(this,arguments); if(view!=="note"||R.noteArch||!NT_DAYS)return; try{ document.querySelectorAll("#view .notecard[data-nt]").forEach(c=>{ const n=notes.find(x=>x._id===c.dataset.nt); if(!n||n.pin||n.arch===true||!ntAutoOk(n)||!ntLast(n))return; const left=NT_DAYS-ntIdle(n)+1; if(left>7||left<1||c.querySelector(".nt-soonb"))return;
  const t=c.querySelector(".nt1"); const s=document.createElement("span"); s.className="nt-soonb"; s.title="ไม่ได้เปิดนาน — เปิดดูหรือแก้ไขเพื่อนับใหม่ · ปักหมุดเพื่อไม่ให้เข้าคลัง"; s.textContent="⏳ เข้าคลังใน "+left+" วัน"; if(t)t.insertAdjacentElement("beforebegin",s); }); }catch(er){} }; }

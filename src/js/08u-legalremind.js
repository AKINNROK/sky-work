// ===== กฎหมาย & ใบรับรอง: แจ้งเตือนล่วงหน้าต่อรายการ (v14.14.70) =====
// ฟอร์ม: "แจ้งเตือนล่วงหน้า" (7–180 วัน / ไม่เตือนล่วงหน้า · ค่าเดิม 90) → สถานะ “ใกล้ครบ” ใช้ตามค่านี้
// เตือนซ้ำเป็นจังหวะ: วันเริ่มเตือน · 30 · 14 · 7 · 3 · 1 วันก่อน · วันครบ (เฉพาะที่ไม่เกินค่าที่ตั้ง)
// ในแอป: แถบเตือน + แจ้งเตือนเครื่อง (ครั้งเดียวต่อจังหวะ) · ปิดแอป: สรุปเช้า (Web Push) · ปฏิทิน .ics: เตือนตามจำนวนวันที่ตั้ง
const LG_RMD_OPT=[[7,"7 วัน"],[15,"15 วัน"],[30,"30 วัน (1 เดือน)"],[45,"45 วัน"],[60,"60 วัน (2 เดือน)"],[90,"90 วัน (3 เดือน)"],[120,"120 วัน (4 เดือน)"],[180,"180 วัน (6 เดือน)"],[0,"ไม่ต้องเตือนล่วงหน้า"]];
const lgYr=d=>fmtDate(isoOf(d))+" "+(d.getFullYear()+543);
function lgRmdHint(){ const h=el("l-rmdh"); if(!h)return; const ex=el("l-expires").value, is=el("l-issued").value, cy=+el("l-cycle").value||0, life=el("l-life").checked;
 const due=ex?new Date(ex):(is&&cy?addMonths(is,cy):null), r=+el("l-rmd").value;
 if(life||!due){ h.textContent=life?"ไม่มีวันหมดอายุ — ไม่ต้องเตือน":"ใส่วันหมดอายุ หรือวันที่ออก + รอบต่ออายุ เพื่อให้ระบบคำนวณวันเตือน"; return; }
 const st=new Date(due.getTime()-r*864e5), ms=lgMiles({rmd:r}).filter(m=>m>0&&m<r);
 h.innerHTML=r?`ครบกำหนด <b>${lgYr(due)}</b> · เริ่มเตือน <b>${lgYr(st)}</b>${ms.length?" แล้วเตือนซ้ำ "+ms.join(" · ")+" วันก่อน":""} และวันครบกำหนด`:`ครบกำหนด <b>${lgYr(due)}</b> · เตือนเฉพาะวันครบกำหนด/เกินกำหนด`; }
(function(){ const ex=el("l-expires"); if(!ex)return; const f=ex.closest(".f");
 const w=document.createElement("div"); w.className="f wide"; w.innerHTML=`<label for="l-rmd">🔔 แจ้งเตือนล่วงหน้า</label><select id="l-rmd">${LG_RMD_OPT.map(([v,t])=>`<option value="${v}">${t}</option>`).join("")}</select><div class="hint" id="l-rmdh" style="margin:6px 0 0"></div>`;
 const life=el("l-life"), lf=life&&life.closest(".f"); (lf||f).parentNode.insertBefore(w,(lf||f).nextSibling);
 ["l-rmd","l-expires","l-issued","l-cycle","l-life"].forEach(id=>{ const x=el(id); if(x){ x.addEventListener("change",lgRmdHint); x.addEventListener("input",lgRmdHint); } }); })();
{ const _o=openLegal; openLegal=function(L){ const r=_o.apply(this,arguments); try{ const s=el("l-rmd"), v=lgRmd(L); if(s){ if(![...s.options].some(o=>+o.value===v)){ const o=document.createElement("option"); o.value=v; o.textContent=v+" วัน"; s.insertBefore(o,s.lastElementChild); } s.value=String(v); } lgRmdHint(); }catch(e){ console.error(e); } return r; }; }
{ const _c=openLegalCard; openLegalCard=function(L){ const r=_c.apply(this,arguments); try{ const d=legalDue(L), b=el("vc-body"); if(!b||!d||L.lifetime)return r; const v=lgRmd(L);
  const x=document.createElement("div"); x.className="lg-rmcard"; x.innerHTML=`🔔 <b>แจ้งเตือนล่วงหน้า ${v?v+" วัน":"— ไม่เตือนล่วงหน้า"}</b>${v?` · เริ่มเตือน ${lgYr(new Date(d.getTime()-v*864e5))}`:""}`;
  b.insertBefore(x,b.firstChild); }catch(e){} return r; }; }
// ---------- เตือนในแอป ----------
const LGRM_K="sw-lgrm";
function lgDueAlerts(){ let seen={}; try{ seen=JSON.parse(localStorage.getItem(LGRM_K)||"{}"); }catch(e){}
 const out=[], wk=Math.floor(Date.now()/(7*864e5));
 legal.forEach(L=>{ if(L.lifetime)return; const d=legalDue(L); if(!d)return; const n=daysTo(d); let key=null;
  if(n<0)key=L._id+"|late|"+wk+"|"+isoOf(d);                         // เกินกำหนด: เตือนสัปดาห์ละครั้ง
  else{ const ms=lgMiles(L), m=ms.filter(x=>n<=x).pop(); if(m!==undefined)key=L._id+"|"+m+"|"+isoOf(d); }
  if(key&&!seen[key])out.push({L,n,key}); });
 return {out,seen}; }
function lgAlertTick(){ if(LOADING||!DB||document.hidden||!legal.length)return; const {out,seen}=lgDueAlerts(); if(!out.length)return;
 out.forEach(x=>seen[x.key]=Date.now()); const keep={}; Object.keys(seen).forEach(k=>{ if(Date.now()-seen[k]<400*864e5)keep[k]=seen[k]; }); try{ localStorage.setItem(LGRM_K,JSON.stringify(keep)); }catch(e){}
 const late=out.filter(x=>x.n<0), soon=out.filter(x=>x.n>=0).sort((a,b)=>a.n-b.n);
 const nm=a=>a.slice(0,2).map(x=>x.L.title+(x.n<0?" (เกิน "+(-x.n)+" วัน)":x.n===0?" (ครบวันนี้)":" (อีก "+x.n+" วัน)")).join(" · ")+(a.length>2?" +"+(a.length-2):"");
 const it={ic:"⚖️",title:(soon.length?"ใบรับรองใกล้ครบ "+soon.length+" รายการ":"")+(late.length?(soon.length?" · ":"")+"เกินกำหนด "+late.length:""),body:nm([...late,...soon]),go:"ดูรายการ",tag:"skywork-lg",
  act:()=>{ view="legal"; renderNav(); render(); }};
 if(typeof rmBanner==="function")rmBanner(it); if(typeof rmSys==="function")rmSys(it); }
setTimeout(lgAlertTick,7000); setInterval(lgAlertTick,30*60000); document.addEventListener("visibilitychange",()=>{ if(!document.hidden)setTimeout(lgAlertTick,1500); });
// ไฟล์แนบที่เพิ่งแนบ/ลบในฟอร์ม = มีการเปลี่ยนแปลง (กันปิดแล้วไฟล์หายเงียบ ๆ)
{ const _d=drDirty; drDirty=function(){ try{ const c=DR.cur; if(c&&el(c.id).open){ const S=c.id==="ndlg"?NF:c.id==="ldlg"?LF:null; if(S&&((S.added||[]).length||(S.removed||[]).length))return true; } }catch(e){} return _d.apply(this,arguments); }; }

// ===== สมุด/กระดาน: ล็อกส่วนหัวไม่ให้เลื่อน — เลื่อนได้เฉพาะพื้นที่เขียน (v14.14.89) =====
// จากวิดีโอ iPad: ปัดนิ้วบนแถบเครื่องมือ → ทั้งหน้าต่างเลื่อนขึ้น/ซ้าย-ขวา (หัวหาย ด้านล่างว่าง)
// วิดีโอที่ 2: แตะชื่อสมุดเพื่อแก้ → แถบคีย์บอร์ดขึ้น → ภาพบนกระดานกระโดดลง/ขึ้นเอง
// แก้: ความสูงหน้าต่างสมุดคงที่ระหว่างพิมพ์ (ไม่ยุบตามคีย์บอร์ด) + จำมุมมองกระดานตอนแตะชื่อ แล้วคืนให้ตรงเดิมเมื่อพิมพ์เสร็จ
// แก้: ล็อกการเลื่อนของหน้าเว็บด้านหลัง + หน้าต่างสมุด · ปัดบนส่วนที่ไม่ได้เลื่อนได้จริง = ไม่ทำอะไร · ถ้าเลื่อนไปแล้วดึงกลับ 0 ทันที
(function(){ const d=el("inkdlg"); if(!d)return; let sy=0;
 const on=()=>document.body.classList.contains("ink-on")&&d.open;
 const lock=()=>{ sy=scrollY||0; document.documentElement.classList.add("ink-lock"); document.body.style.top=(-sy)+"px"; };
 const unlock=()=>{ if(!document.documentElement.classList.contains("ink-lock"))return; document.documentElement.classList.remove("ink-lock"); document.body.style.top=""; try{ scrollTo(0,sy); }catch(e){} };
 let lockOn=false; new MutationObserver(()=>{ const o=document.body.classList.contains("ink-on"); if(o===lockOn)return; lockOn=o; if(o)lock(); else unlock(); }).observe(document.body,{attributes:true,attributeFilter:["class"]});
 d.addEventListener("close",unlock);
 // หน้าต่างสมุดต้องอยู่ที่ 0,0 เสมอ (กันเลื่อนจากโฟกัส/ปัดนิ้ว)
 const snap=()=>{ if(d.scrollTop||d.scrollLeft){ d.scrollTop=0; d.scrollLeft=0; } }; d.addEventListener("scroll",snap,{passive:true});
 const top=d.querySelector(".ink-top"); if(top)top.addEventListener("scroll",()=>{ if(getComputedStyle(top).overflowX==="visible"&&top.scrollLeft)top.scrollLeft=0; },{passive:true});
 // ปัดนิ้ว: อนุญาตเฉพาะในกล่องที่เลื่อนได้จริง (เมนู/รายการ/แผงข้าง) และพื้นที่เขียน (จัดการเอง)
 const canScroll=(t,dx,dy)=>{ for(let n=t;n&&n!==d;n=n.parentElement){ if(n.id==="ink-stage")return true; if(n.tagName==="INPUT"||n.tagName==="TEXTAREA"||n.tagName==="SELECT"||n.isContentEditable)return true;
   const cs=getComputedStyle(n); if(Math.abs(dy)>=Math.abs(dx)&&/(auto|scroll)/.test(cs.overflowY)&&n.scrollHeight>n.clientHeight+1)return true; if(Math.abs(dx)>Math.abs(dy)&&/(auto|scroll)/.test(cs.overflowX)&&n.scrollWidth>n.clientWidth+1)return true; } return false; };
 let p0=null; d.addEventListener("touchstart",e=>{ const t=e.touches[0]; p0=t?[t.clientX,t.clientY]:null; },{passive:true,capture:true});
 d.addEventListener("touchmove",e=>{ if(!on()||e.touches.length>1||!p0)return; const t=e.touches[0]; if(t&&t.touchType==="stylus")return;   // v14.14.93: ไม่ยุ่งกับ Apple Pencil
 const dx=t.clientX-p0[0], dy=t.clientY-p0[1]; if(!canScroll(e.target,dx,dy)&&e.cancelable)e.preventDefault(); },{passive:false,capture:false});
 addEventListener("scroll",()=>{ if(on()&&document.documentElement.classList.contains("ink-lock")&&scrollY)scrollTo(0,0); },{passive:true});
 if(window.visualViewport)visualViewport.addEventListener("scroll",()=>{ if(on())snap(); });
 // ---- ความสูงคงที่ (อัปเดตเฉพาะตอนเปิด/หมุนจอ/ปรับขนาดจริง ไม่ใช่ตอนคีย์บอร์ดขึ้น) ----
 const typing=()=>{ const a=document.activeElement; return !!(a&&d.contains(a)&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.isContentEditable)); };
 const setH=force=>{ if(!on())return; if(!force&&typing())return; const h=Math.round(window.innerHeight); if(h>200)d.style.height=h+"px"; };
 let wasOn=false; new MutationObserver(()=>{ const o=document.body.classList.contains("ink-on"); if(o===wasOn)return; wasOn=o; if(o)requestAnimationFrame(()=>setH(true)); else d.style.height=""; }).observe(document.body,{attributes:true,attributeFilter:["class"]});
 let rt=0; addEventListener("resize",()=>{ clearTimeout(rt); rt=setTimeout(()=>{ setH(false); if(on()&&typeof inkApply==="function")inkApply(); },120); });
 addEventListener("orientationchange",()=>setTimeout(()=>{ setH(true); if(on())inkApply(); },350));
 // ---- จำมุมมองกระดานระหว่างแก้ชื่อ ----
 const tt=el("ink-title"); let keep=null, moved=false;
 if(tt){ tt.addEventListener("focus",()=>{ if(!ink.note)return; keep={vx:ink.vx,vy:ink.vy,z:ink.z,tx:ink.tx,ty:ink.ty}; moved=false; });
  tt.addEventListener("blur",()=>{ const k=keep; keep=null; if(!k||!ink.note)return; setTimeout(()=>{ if(moved||!ink.note||typing())return; setH(true); const ch=ink.board?(ink.vx!==k.vx||ink.vy!==k.vy||ink.z!==k.z):(ink.tx!==k.tx||ink.ty!==k.ty||ink.z!==k.z); if(ch){ Object.assign(ink,k); } try{ inkApply(); }catch(e){} },380); }); }
 const st=el("ink-stage"); if(st)st.addEventListener("pointerdown",()=>{ if(keep)moved=true; },true);
 // ระหว่างพิมพ์ชื่อ: ถ้ากระดานถูกเลื่อนเองโดยไม่ได้แตะพื้นที่เขียน → คืนตำแหน่งทันที
 { const _a=inkApply; inkApply=function(){ if(keep&&!moved&&ink.note){ if(ink.board){ ink.vx=keep.vx; ink.vy=keep.vy; ink.z=keep.z; } else ink.z=keep.z; } return _a.apply(this,arguments); }; }
})();
// v14.14.93: ผลวัด (⋯ › วัดความลื่น) แนบสถานะเพิ่ม ใช้ไล่ปัญหาปากกาบนอุปกรณ์จริง
{ const _r=inkDiagReport; inkDiagReport=function(){ const r=_r.apply(this,arguments); const a=document.activeElement;
 const x="สถานะ: tool="+ink.tool+" · นิ้ว="+ink.fingerMode+" · penSeen="+!!ink.penSeen+" · penDown="+!!ink.penDown+" · ptrs="+(ink.ptrs?ink.ptrs.size:0)+" · drag="+(ink.drag?ink.drag.mode:"-")+" · โฟกัส="+((a&&(a.id||a.tagName))||"-")+" · lock="+document.documentElement.classList.contains("ink-lock")+" · สูง="+(el("inkdlg").style.height||"auto")+" · "+navigator.userAgent.replace(/^.*?\(([^)]*)\).*$/,"$1");
 return Array.isArray(r)?[...r,x]:String(r)+"\n"+x; }; }

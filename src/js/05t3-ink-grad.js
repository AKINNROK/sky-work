// ===== ไล่สี (Gradient) สำหรับปากกา / ไฮไลต์ / ถังสี / เปลี่ยนสีที่เลือก (v14.14.97) =====
// เปิดที่ ＋ (พาเลตสี) › 🌈 ไล่สี → เลือกสีที่ 2 หรือชุดสำเร็จรูป · ลายเส้นไล่สีจากจุดเริ่ม→จุดจบ · ถังสีไล่ตามทิศที่เลือก
// เก็บในเส้นเป็น s.g = [สี…] (เส้นเก่า/เครื่องเก่าที่ไม่รู้จัก g จะเห็นเป็นสีแรก s.c ตามเดิม)
const GRAD_PRESETS=[["พระอาทิตย์ตก",["#ff5f6d","#ffc371"]],["ทะเล",["#2193b0","#6dd5ed"]],["ลาเวนเดอร์",["#a18cd1","#fbc2eb"]],["ป่า",["#11998e","#38ef7d"]],["ทอง",["#f7971e","#ffd200"]],["ไฟ",["#c31432","#f37335","#fdc830"]],["สายรุ้ง",["#e53935","#fb8c00","#fdd835","#43a047","#1e88e5","#8e24aa"]],["ค่ำคืน",["#141e30","#243b55","#4b6cb7"]]];
const GRAD_K="sw-ink-grad";
const inkGrad=(()=>{ try{ const g=JSON.parse(localStorage.getItem(GRAD_K)||"null"); if(g&&typeof g==="object")return Object.assign({on:false,c2:"#fdd835",pre:-1,dir:"v"},g); }catch(e){} return {on:false,c2:"#fdd835",pre:-1,dir:"v"}; })();
const inkGradSave=()=>{ try{ localStorage.setItem(GRAD_K,JSON.stringify(inkGrad)); }catch(e){} };
// สีไล่ของเครื่องมือปัจจุบัน (null = ไม่ไล่)
// v14.14.98: ไล่สีเอง — pre=-2 กำลังสร้างเอง (inkGrad.cust) · pre=100+i ชุดของฉันที่บันทึกไว้ (meta/inkgrad ซิงก์ทุกเครื่อง)
let GRAD_MY=[]; sub("meta/inkgrad",d=>{ if(d&&Array.isArray(d.list))GRAD_MY=d.list.filter(x=>x&&Array.isArray(x.c)&&x.c.length>=2); });
const gradOk=a=>Array.isArray(a)&&a.length>=2&&a.every(c=>/^#[0-9a-f]{6}$/i.test(c));
function inkGradStops(){ if(!inkGrad.on)return null; if(inkGrad.pre>=0&&inkGrad.pre<100&&GRAD_PRESETS[inkGrad.pre])return GRAD_PRESETS[inkGrad.pre][1].slice();
 if(inkGrad.pre===-2&&gradOk(inkGrad.cust))return inkGrad.cust.slice(); if(inkGrad.pre>=100&&GRAD_MY[inkGrad.pre-100])return GRAD_MY[inkGrad.pre-100].c.slice(); const key=inkColKey()==="hl"?"hl":"pen"; const a=ink.color[key]||"#000000"; return [a,inkGrad.c2||"#ffffff"]; }
const inkGradCss=st=>`linear-gradient(90deg,${st.join(",")})`;
// ---- วาดเส้นไล่สี: วาดเส้นทึบลงผืนชั่วคราว แล้วระบายไล่สีทับเฉพาะเนื้อเส้น (รองรับทุกหัวปากกา) ----
{ const _s=inkStroke; inkStroke=function(ctx,s,k,dx,dy){ if(!s||!Array.isArray(s.g)||s.g.length<2||!(s.t==="p"||s.t==="h"))return _s.apply(this,arguments);
  dx=dx||0; dy=dy||0; let bb; try{ bb=inkBB(s); }catch(e){ return _s.apply(this,arguments); } const pad=6+s.w*k;
  const X0=Math.max(0,Math.floor((bb[0]+dx)*k-pad)), Y0=Math.max(0,Math.floor((bb[1]+dy)*k-pad)), X1=Math.min(ctx.canvas.width,Math.ceil((bb[2]+dx)*k+pad)), Y1=Math.min(ctx.canvas.height,Math.ceil((bb[3]+dy)*k+pad)); if(X1<=X0||Y1<=Y0)return;
  const t=document.createElement("canvas"); t.width=X1-X0; t.height=Y1-Y0; const tc=t.getContext("2d");
  const s2=Object.assign({},s,{c:s.g[0]}); delete s2.g; _s.call(this,tc,s2,k,dx-X0/k,dy-Y0/k);
  const p=s.p, n=Math.floor(p.length/3); let ax=(p[0]+dx)*k-X0, ay=(p[1]+dy)*k-Y0, bx=(p[(n-1)*3]+dx)*k-X0, by=(p[(n-1)*3+1]+dy)*k-Y0;
  if(Math.hypot(bx-ax,by-ay)<8){ ax=0; ay=0; bx=t.width; by=t.height; }
  const g=tc.createLinearGradient(ax,ay,bx,by); s.g.forEach((c,i)=>g.addColorStop(i/(s.g.length-1),c));
  tc.globalCompositeOperation="source-in"; tc.fillStyle=g; tc.fillRect(0,0,t.width,t.height); ctx.drawImage(t,X0,Y0); }; }
// ---- เส้นใหม่: ติดค่าไล่สีตอนยกปากกา ----
{ const _c=inkCommitAppend; inkCommitAppend=function(s){ try{ if(s&&(s.t==="p"||s.t==="h")){ const st=inkGradStops(); if(st){ s.g=st; s.c=st[0]; } } }catch(e){} return _c.apply(this,arguments); }; }
// ---- เปลี่ยนสีที่เลือก (บ่วงบาศ) → ถ้าเปิดไล่สี ใส่ไล่สีให้เส้นที่เลือก ----
document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-selcol]"); if(!b||!inkGrad.on||!ink.sel)return; const c=b.dataset.selcol; setTimeout(()=>{ try{ const st=inkGrad.pre===-1?[c,inkGrad.c2]:(inkGradStops()||[c,inkGrad.c2]); inkSelApply(s=>(s&&(s.t==="p"||s.t==="h"))?{...s,c:st[0],g:st}:s); }catch(er){ console.error(er); } },0); },true);
// ---- แถบเครื่องมือ: ชิป 🌈 แสดง/สลับ ไล่สี ----
{ const _t=inkToolbar; inkToolbar=function(){ const r=_t.apply(this,arguments); try{ const box=el("ink-colors"); if(box&&box.innerHTML&&["pen","hl","fill","lasso","move"].includes(ink.tool)){ const st=inkGradStops();
  const sep=box.querySelector(".ink-csep"); (sep?sep:box).insertAdjacentHTML(sep?"afterend":"afterbegin",`<button type="button" class="ink-c ink-gchip${inkGrad.on?" on":""}" data-igrad="tg" title="${inkGrad.on?"กำลังไล่สี — แตะเพื่อปิด":"ไล่สี (Gradient) — แตะเพื่อเปิด"}" aria-label="ไล่สี" style="background:${st?inkGradCss(st):"conic-gradient(#e53935,#fdd835,#43a047,#1e88e5,#8e24aa,#e53935)"}"></button>`); }
 }catch(e){ console.error(e); } return r; }; }
// ---- พาเลตเต็ม: ส่วน 🌈 ไล่สี ----
{ const _m=inkColorMenu; inkColorMenu=function(a){ const r=_m.apply(this,arguments); try{ const p=el("ink-pop"); const key=inkColKey()==="hl"?"hl":"pen", fav=(typeof inkFavList==="function"?inkFavList(key):INK_PEN), st=inkGradStops();
  const box=document.createElement("div"); box.className="ink-gbox";
  box.innerHTML=`<div class="ink-ph" style="display:flex;align-items:center;gap:8px">🌈 ไล่สี (Gradient)<span style="flex:1"></span><button type="button" class="ink-opt${inkGrad.on?" on":""}" data-igrad="tg">${inkGrad.on?"✓ เปิดอยู่":"ปิด"}</button></div>
${inkGrad.on?`<div class="ink-gprev" style="background:${inkGradCss(st)}"></div>
<div class="ink-gl">สีที่ 2 (สีแรก = สีที่เลือกอยู่)</div><div class="ink-row ink-cgrid">${fav.map(c=>`<button type="button" class="ink-c${inkGrad.pre<0&&String(inkGrad.c2).toLowerCase()===c.toLowerCase()?" on":""}" data-igrad="c2" data-gc="${c}" style="background:${c}" aria-label="สีที่ 2 ${c}"></button>`).join("")}</div>
<div class="ink-gl">ชุดสำเร็จรูป</div><div class="ink-gpre">${GRAD_PRESETS.map(([n,cs],i)=>`<button type="button" class="ink-gp${inkGrad.pre===i?" on":""}" data-igrad="pre" data-gi="${i}" title="${n}"><i style="background:${inkGradCss(cs)}"></i>${n}</button>`).join("")}</div>
<div class="ink-gl">ชุดของฉัน${GRAD_MY.length?"":" — ยังไม่มี"}</div><div class="ink-gpre">${GRAD_MY.map((g,i)=>`<span class="ink-gmy"><button type="button" class="ink-gp${inkGrad.pre===100+i?" on":""}" data-igrad="my" data-gi="${i}" title="${esc(g.n||"")}"><i style="background:${inkGradCss(g.c)}"></i>${esc(g.n||("ชุดที่ "+(i+1)))}</button><button type="button" class="ink-gx" data-igrad="mydel" data-gi="${i}" aria-label="ลบชุดนี้">×</button></span>`).join("")}<button type="button" class="ink-gp ink-gnew${inkGrad.pre===-2?" on":""}" data-igrad="cust"><i style="background:${gradOk(inkGrad.cust)?inkGradCss(inkGrad.cust):"repeating-linear-gradient(45deg,#ddd 0 4px,#fff 4px 8px)"}"></i>✎ สร้างเอง</button></div>
${inkGrad.pre===-2?`<div class="ink-gedit"><div class="ink-gl">แตะวงสีเพื่อเปลี่ยน · ซ้าย = จุดเริ่ม · ขวา = จุดจบ</div><div class="ink-gstops">${inkGrad.cust.map((c,i)=>`<span class="ink-gst"><label class="ink-gsw" style="background:${c}"><input type="color" data-gstop="${i}" value="${c}" aria-label="สีจุดที่ ${i+1}"></label>${inkGrad.cust.length>2?`<button type="button" class="ink-gx" data-igrad="sdel" data-si="${i}" aria-label="เอาจุดสีนี้ออก">×</button>`:""}</span>`).join(`<span class="ink-garr">→</span>`)}${inkGrad.cust.length<6?`<button type="button" class="ink-opt" data-igrad="sadd">＋ จุดสี</button>`:""}</div>
<div class="ink-row" style="margin-top:6px"><button type="button" class="ink-opt" data-igrad="srev">⇄ กลับด้าน</button><button type="button" class="ink-opt" data-igrad="ssave">💾 บันทึกเป็นชุดของฉัน</button></div></div>`:""}
<div class="ink-gl">ทิศถังสี</div><div class="ink-row">${[["v","↓ บน→ล่าง"],["h","→ ซ้าย→ขวา"],["d","↘ เฉียง"],["r","◎ วงกลม"]].map(([v,l])=>`<button type="button" class="ink-opt${inkGrad.dir===v?" on":""}" data-igrad="dir" data-gd="${v}">${l}</button>`).join("")}</div>
<div class="hint" style="margin-top:6px">ปากกา/ไฮไลต์: ไล่จากจุดเริ่มไปจุดจบของเส้น · บ่วงบาศ: แตะสีใน “เปลี่ยนสีที่เลือก” = ไล่สีให้เส้นที่เลือก</div>`:`<div class="hint">เปิดเพื่อให้เส้น/ถังสีไล่จากสีหนึ่งไปอีกสี</div>`}`;
  p.insertBefore(box,p.firstChild); }catch(e){ console.error(e); } return r; }; }
window.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-igrad]"); if(!b||!el("inkdlg")||!el("inkdlg").contains(b))return; e.preventDefault(); e.stopImmediatePropagation();
 const k=b.dataset.igrad; if(k==="tg"){ inkGrad.on=!inkGrad.on; } else if(k==="c2"){ inkGrad.c2=b.dataset.gc; inkGrad.pre=-1; } else if(k==="pre"){ const i=+b.dataset.gi; inkGrad.pre=inkGrad.pre===i?-1:i; } else if(k==="dir"){ inkGrad.dir=b.dataset.gd; }
 else if(k==="cust"){ if(!gradOk(inkGrad.cust)){ const cur=inkGradStops(); inkGrad.cust=gradOk(cur)?cur:[ink.color.pen||"#e53935",inkGrad.c2||"#1e88e5"]; } inkGrad.pre=-2; inkGrad.on=true; }
 else if(k==="sadd"){ const L=inkGrad.cust; L.push(L[L.length-1]||"#ffffff"); }
 else if(k==="sdel"){ if(inkGrad.cust.length>2)inkGrad.cust.splice(+b.dataset.si,1); }
 else if(k==="srev"){ inkGrad.cust.reverse(); }
 else if(k==="my"){ const i=100+(+b.dataset.gi); inkGrad.pre=inkGrad.pre===i?-1:i; }
 else if(k==="mydel"){ const i=+b.dataset.gi, g=GRAD_MY[i]; if(g){ ask("ลบชุดไล่สี “"+esc(g.n||"")+"”?","ลบ").then(async ok=>{ if(!ok)return; GRAD_MY=GRAD_MY.filter((_,j)=>j!==i); if(inkGrad.pre===100+i)inkGrad.pre=-1; else if(inkGrad.pre>100+i)inkGrad.pre--; inkGradSave(); try{ await DB.doc("meta/inkgrad").set({list:GRAD_MY}); }catch(er){} inkToolbar(); const an=document.querySelector("#ink-colors [data-icmore]"); if(an)inkColorMenu(an); }); } return; }
 else if(k==="ssave"){ const c=inkGrad.cust.slice(); if(!gradOk(c))return; askText("ตั้งชื่อชุดไล่สี",("ชุดของฉัน "+(GRAD_MY.length+1)),"บันทึก").then(async n=>{ if(n==null)return; GRAD_MY=[...GRAD_MY,{n:String(n).trim().slice(0,24)||("ชุดของฉัน "+(GRAD_MY.length+1)),c}].slice(-16); inkGrad.pre=100+GRAD_MY.length-1; inkGradSave(); try{ await DB.doc("meta/inkgrad").set({list:GRAD_MY}); }catch(er){ const x=explainErr(er); tell("<b>"+esc(x.title)+"</b>"); } inkToolbar(); const an=document.querySelector("#ink-colors [data-icmore]"); if(an)inkColorMenu(an); setFoot("บันทึกชุดไล่สีแล้ว — ใช้ได้ทุกเครื่อง"); }); return; }
 inkGradSave(); inkToolbar(); const pop=el("ink-pop"); if(pop&&!pop.hidden&&pop.querySelector(".ink-gbox")){ const an=document.querySelector("#ink-colors [data-icmore]")||document.querySelector("#ink-artbar [data-icmore]"); if(an)inkColorMenu(an); }
 inkStatus(inkGrad.on?"เปิดไล่สีแล้ว 🌈":"ปิดไล่สีแล้ว","ok"); },true);
// ---- ถังสี: สีของจุดในช่อง (t = 0..1 ตามทิศ) ----
function inkGradAt(st,t){ t=Math.max(0,Math.min(1,t)); const n=st.length-1, f=t*n, i=Math.min(n-1,Math.floor(f)), u=f-i, a=inkHex(st[i]), b=inkHex(st[i+1]); return [Math.round(a[0]+(b[0]-a[0])*u),Math.round(a[1]+(b[1]-a[1])*u),Math.round(a[2]+(b[2]-a[2])*u)]; }
// ---- ปรับสีจุดไล่สี: เปลี่ยนสด (input) ไม่ต้องปิดวงล้อสี · ผูกกับช่องโดยตรง (iPad ปิดเมนูก่อนได้) ----
function inkGradLive(){ const st=inkGradStops(); const pv=document.querySelector("#ink-pop .ink-gprev"); if(pv&&st)pv.style.background=inkGradCss(st); document.querySelectorAll(".ink-gchip").forEach(c=>{ if(st)c.style.background=inkGradCss(st); }); const nw=document.querySelector("#ink-pop .ink-gnew i"); if(nw&&gradOk(inkGrad.cust))nw.style.background=inkGradCss(inkGrad.cust); }
new MutationObserver(()=>{ document.querySelectorAll('#ink-pop input[data-gstop]').forEach(inp=>{ if(inp._g)return; inp._g=1; const upd=()=>{ const i=+inp.dataset.gstop; if(!inkGrad.cust||!/^#[0-9a-f]{6}$/i.test(inp.value))return; inkGrad.cust[i]=inp.value; const sw=inp.closest(".ink-gsw"); if(sw)sw.style.background=inp.value; inkGradSave(); inkGradLive(); };
  inp.addEventListener("input",upd); inp.addEventListener("change",upd); ["click","pointerdown"].forEach(t=>inp.addEventListener(t,ev=>ev.stopPropagation())); }); }).observe(el("ink-pop")||document.body,{childList:true,subtree:true});

// ===== สมุด/กระดาน: ถังสี (เติมสีในช่องปิด) สำหรับระบายสี/วาดภาพ (v14.14.81) =====
// แตะในช่อง → เติมสีปากกาปัจจุบันเต็มช่อง (หยุดที่เส้น) · ผลลัพธ์เป็น “รูปสี” แยกชิ้น ลบด้วยยางลบ/ย้อนกลับได้
// วาดสีแบบ multiply → เส้นดำของภาพ/ลายเส้นยังคมชัดแม้สีทับขอบ · “ปิดช่องว่างเส้น” ช่วยเติมภาพที่เส้นต่อไม่สนิท
INK_TOOLS.push(["fill","ถังสี (เติมสีในช่อง)",'<path d="M5 11l7-7 7 7-7 7z"/><path d="M5 11h14"/><path d="M20 15s2 2.4 2 3.6a2 2 0 0 1-4 0c0-1.2 2-3.6 2-3.6z"/>']);
const INKF_K="sw-ink-fillgap";
let inkFillGap=(()=>{ try{ const g=localStorage.getItem(INKF_K); if(g==null)return 0; const v=+g; return v>=0&&v<=4?v:0; }catch(e){ return 1; } })();
let inkFillBusy=false;
{ const _d=inkImgDraw; inkImgDraw=function(ctx,s){ if(s&&s.mul){ ctx.save(); ctx.globalCompositeOperation="multiply"; try{ return _d.apply(this,arguments); }finally{ ctx.restore(); } } return _d.apply(this,arguments); }; }
function inkFillHit(s,wx,wy){ const p=s.p, x0=Math.min(p[0],p[3]), y0=Math.min(p[1],p[4]), x1=Math.max(p[0],p[3]), y1=Math.max(p[1],p[4]); if(wx<x0||wx>x1||wy<y0||wy>y1)return false;
 const r=INK_IMGS.get(s.id); if(!r||!r.el)return true; try{ const c=document.createElement("canvas"); c.width=c.height=1; const x=c.getContext("2d"); const iw=r.el.naturalWidth||r.el.width, ih=r.el.naturalHeight||r.el.height;
  x.drawImage(r.el,Math.floor((wx-x0)/(x1-x0)*iw),Math.floor((wy-y0)/(y1-y0)*ih),1,1,0,0,1,1); return x.getImageData(0,0,1,1).data[3]>0; }catch(e){ return true; } }
const inkHex=c=>{ const m=String(c||"").match(/^#?([0-9a-f]{6})$/i); const h=m?m[1]:"2563eb"; return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]; };
async function inkFillAt(wx,wy){ if(inkFillBusy||!ink.note)return; inkFillBusy=true;
 try{ inkRedraw(); const c=el("ink-base"), W=c.width, H=c.height; if(!W||!H)return;
  const _o=inkO(), bx=Math.round((wx+_o[0])*ink.k), by=Math.round((wy+_o[1])*ink.k); if(bx<0||by<0||bx>=W||by>=H)return;
  const img=c.getContext("2d").getImageData(0,0,W,H).data, N=W*H, si=(by*W+bx)*4, sr=img[si], sg=img[si+1], sb=img[si+2];
  const sl=.299*sr+.587*sg+.114*sb;
  if(sl<90){ inkStatus("แตะบนเส้น — แตะในช่องว่างแทน","bad"); return; }
  // เส้นกั้น = จุดที่สีต่างจากจุดที่แตะมาก หรือเข้มกว่ามาก
  const wall=new Uint8Array(N);
  for(let i=0,j=0;i<N;i++,j+=4){ const r=img[j],g=img[j+1],b=img[j+2],l=.299*r+.587*g+.114*b; if(Math.abs(r-sr)+Math.abs(g-sg)+Math.abs(b-sb)>120||l<sl-70)wall[i]=1; }
  const gap=Math.round(inkFillGap*Math.max(1,ink.k*.9));
  const dil=(m,n)=>{ if(n<=0)return m; let a=m; for(let t=0;t<n;t++){ const o=new Uint8Array(N); for(let y=0;y<H;y++){ const row=y*W; for(let x=0;x<W;x++){ const i=row+x; if(a[i]||(x>0&&a[i-1])||(x<W-1&&a[i+1])||(y>0&&a[i-W])||(y<H-1&&a[i+W]))o[i]=1; } } a=o; } return a; };
  const wl=dil(wall,gap); if(wl[by*W+bx]){ inkStatus("ช่องแคบเกินไป — ลดระดับ “ปิดช่องว่างเส้น” หรือซูมเข้า","bad"); return; }
  const fill=new Uint8Array(N), st=[by*W+bx]; fill[by*W+bx]=1; let cnt=0, x0=W,y0=H,x1=0,y1=0, edge=false;
  while(st.length){ const i=st.pop(); cnt++; const x=i%W, y=(i-x)/W; if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; if(x===0||y===0||x===W-1||y===H-1)edge=true;
   if(x>0&&!fill[i-1]&&!wl[i-1]){ fill[i-1]=1; st.push(i-1); } if(x<W-1&&!fill[i+1]&&!wl[i+1]){ fill[i+1]=1; st.push(i+1); }
   if(y>0&&!fill[i-W]&&!wl[i-W]){ fill[i-W]=1; st.push(i-W); } if(y<H-1&&!fill[i+W]&&!wl[i+W]){ fill[i+W]=1; st.push(i+W); } }
  if(cnt<4)return;
  if(edge&&cnt>N*.6&&!await ask("พื้นที่นี้ไม่มีเส้นปิดรอบ (สีจะเต็มทั้ง"+(ink.board?"จอที่เห็น":"หน้า")+")<div class=\"hint\">ลองเพิ่ม “ปิดช่องว่างเส้น” หรือวาดเส้นปิดก่อน</div>","เติมต่อ"))return;
  // ขยายสีลอดใต้เส้นเล็กน้อย (เส้นยังดำเพราะวาดแบบ multiply)
  const grow=gap+Math.max(1,Math.round(ink.k*.8)); x0=Math.max(0,x0-grow); y0=Math.max(0,y0-grow); x1=Math.min(W-1,x1+grow); y1=Math.min(H-1,y1+grow);
  const bw=x1-x0+1, bh=y1-y0+1; let m=new Uint8Array(bw*bh); for(let y=0;y<bh;y++)for(let x=0;x<bw;x++)m[y*bw+x]=fill[(y+y0)*W+x+x0];
  for(let t=0;t<grow;t++){ const o=new Uint8Array(bw*bh); for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){ const i=y*bw+x; if(m[i]||(x>0&&m[i-1])||(x<bw-1&&m[i+1])||(y>0&&m[i-bw])||(y<bh-1&&m[i+bw]))o[i]=1; } m=o; }
  const [cr,cg,cb]=inkHex(ink.color.pen), cv=document.createElement("canvas"); cv.width=bw; cv.height=bh; const cx=cv.getContext("2d"), id_=cx.createImageData(bw,bh);
  const GS=typeof inkGradStops==="function"?inkGradStops():null;
  if(GS){ const dir=(typeof inkGrad!=="undefined"&&inkGrad.dir)||"v", LUT=[]; for(let q=0;q<=255;q++)LUT.push(inkGradAt(GS,q/255)); const cxm=bw/2, cym=bh/2, rm=Math.hypot(cxm,cym)||1;   // v14.14.97: ถังสีไล่สี
   for(let y=0,i=0;y<bh;y++)for(let x=0;x<bw;x++,i++){ if(!m[i])continue; const t=dir==="h"?x/Math.max(1,bw-1):dir==="d"?(x/Math.max(1,bw-1)+y/Math.max(1,bh-1))/2:dir==="r"?Math.hypot(x-cxm,y-cym)/rm:y/Math.max(1,bh-1); const c=LUT[Math.round(t*255)], j=i*4; id_.data[j]=c[0]; id_.data[j+1]=c[1]; id_.data[j+2]=c[2]; id_.data[j+3]=255; } }
  else for(let i=0,j=0;i<bw*bh;i++,j+=4)if(m[i]){ id_.data[j]=cr; id_.data[j+1]=cg; id_.data[j+2]=cb; id_.data[j+3]=255; }
  cx.putImageData(id_,0,0); let src=cv.toDataURL("image/png");
  let sc=1; while(src.length>740000&&sc>.2){ sc*=.6; const c2=document.createElement("canvas"); c2.width=Math.max(1,Math.round(bw*sc)); c2.height=Math.max(1,Math.round(bh*sc)); const x2=c2.getContext("2d"); x2.imageSmoothingEnabled=false; x2.drawImage(cv,0,0,c2.width,c2.height); src=c2.toDataURL("image/png"); }
  const toW=(px,py)=>[px/ink.k-_o[0],py/ink.k-_o[1]];
  const [X0,Y0]=toW(x0,y0), [X1,Y1]=toW(x1+1,y1+1), id="f"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  await inkImgSet(id,src); inkImgDirty.add(id);
  const pg=inkPage(); ink.undo.push({p:ink.cur,s:pg.strokes}); if(ink.undo.length>80)ink.undo.shift(); ink.redo=[];
  // แตะในช่องที่เคยเติมแล้ว → แทนที่สีเดิม (ไม่ซ้อนสีจนเข้ม)
  const old=new Set(pg.strokes.filter(s=>s.fill&&s.t==="i"&&inkFillHit(s,wx,wy)));
  pg.strokes=[...pg.strokes.filter(s=>!old.has(s)),{t:"i",id,c:"#000",w:0,mul:1,fill:1,p:[+X0.toFixed(2),+Y0.toFixed(2),0,+X1.toFixed(2),+Y1.toFixed(2),0]}]; pg.dirty=true;
  try{ inkUndoState(); }catch(e){} inkRedraw(); inkDirty(); if(edge&&ink.board)inkStatus("เติมเฉพาะส่วนที่เห็นบนจอ — ซูมออกเพื่อเติมทั้งช่อง","ok"); }
 catch(e){ console.error(e); inkStatus("เติมสีไม่สำเร็จ","bad"); } finally{ inkFillBusy=false; } }
// v14.14.99: ปากกา/เมาส์ = เติมทันที · นิ้ว = รอดูก่อน: ถ้าเป็นแตะสั้นๆ จุดเดียว (ไม่ลาก ไม่มีนิ้วที่สอง) ค่อยเติมตอนยกนิ้ว
//            ลาก = เลื่อน · สองนิ้ว = ซูม/หมุน (ไม่เติมสีโดยไม่ตั้งใจ)
(function(){ const st=el("ink-stage"); if(!st)return; let tap=null, touches=0;
 const skip=e=>e.target.closest("#ink-selbar,.ink-rulh,.ink-rulv,.ink-rulc,button,input,textarea");
 st.addEventListener("pointerdown",e=>{ if(ink.tool!=="fill"||!ink.note||ink.pres)return; if(skip(e))return;
  const pt=(typeof inkPT==="function"?inkPT(e):e.pointerType);
  if(pt==="touch"){ touches++; if(touches>1||(ink.ptrs&&[...ink.ptrs.values()].some(v=>v.type==="touch"))){ tap=null; return; }
   ink.rc=null; tap={id:e.pointerId,x:e.clientX,y:e.clientY,t:Date.now(),p:inkToPage(e)}; return; }   // ให้ inkDown จัดการเลื่อน/ซูมตามปกติ
  tap=null; e.preventDefault(); e.stopImmediatePropagation(); ink.rc=null; const [x,y]=inkToPage(e); inkFillAt(x,y); },true);
 st.addEventListener("pointermove",e=>{ if(tap&&e.pointerId===tap.id&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>10)tap=null; },true);
 const end=e=>{ if(e.pointerType==="touch"||(typeof inkPT==="function"&&inkPT(e)==="touch"))touches=Math.max(0,touches-1);
  const t=tap; if(!t||e.pointerId!==t.id)return; tap=null; if(e.type!=="pointerup"||ink.tool!=="fill"||touches>0)return;
  if(Date.now()-t.t>650||Math.hypot(e.clientX-t.x,e.clientY-t.y)>10)return; setTimeout(()=>inkFillAt(t.p[0],t.p[1]),0); };
 st.addEventListener("pointerup",end,true); st.addEventListener("pointercancel",end,true);
 el("inkdlg")&&el("inkdlg").addEventListener("close",()=>{ tap=null; touches=0; }); })();
// ตัวเลือกของถังสี: ระดับปิดช่องว่างเส้น
{ const _t=inkToolbar; inkToolbar=function(){ const r=_t.apply(this,arguments); try{ const sz=el("ink-sizes"); if(sz&&ink.tool==="fill"){
  sz.innerHTML=`<span class="ink-fillopt">🪣 ปิดช่องว่างเส้น <select id="ink-fillgap" aria-label="ปิดช่องว่างเส้น">${[[0,"ไม่ปิด"],[1,"เล็ก"],[2,"กลาง"],[3,"มาก"],[4,"มากสุด"]].map(([v,l])=>`<option value="${v}"${inkFillGap===v?" selected":""}>${l}</option>`).join("")}</select> · แตะ = เติมสี · ลากนิ้ว = เลื่อน · สองนิ้ว = ซูม</span>`;
  const s=el("ink-fillgap"); s.onchange=()=>{ inkFillGap=+s.value; try{ localStorage.setItem(INKF_K,String(inkFillGap)); }catch(er){} }; ["pointerdown","click"].forEach(t=>s.addEventListener(t,ev=>ev.stopPropagation())); } }catch(e){} return r; }; }

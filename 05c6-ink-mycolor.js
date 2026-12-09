// ===== ระบายสี: “ภาพของฉัน” — อัปโหลดภาพระบายสีของตัวเอง (v14.14.86) =====
// เลือกภาพ (หลายไฟล์ได้) → แปลงเป็นลายเส้นขาว-ดำคมชัด (เหมาะกับถังสี 🪣) → เก็บในบัญชีของผู้ใช้เท่านั้น (ไม่อยู่ในโค้ดแอป/ไม่สาธารณะ)
// ใช้ได้ทั้งหน้าระบายสี (สร้างสมุด 1 หน้า ภาพล็อกเต็มหน้า) และกระดานกว้าง (วางเป็นแผ่น)
const MYC={list:null};
const mycList=()=>{ if(MYC.list)return MYC.list; try{ const d=cache.meta.get("mycolor"); return Array.isArray(d&&d.list)?d.list:[]; }catch(e){ return []; } };
async function mycSave(L){ MYC.list=L; await saveMeta("mycolor",L); }
const mycLoadImg=src=>new Promise((res,rej)=>{ const im=new Image(); im.onload=()=>res(im); im.onerror=()=>rej(new Error("เปิดภาพไม่ได้")); im.src=src; });
const mycReadFile=f=>new Promise((res,rej)=>{ const r=new FileReader(); r.onload=()=>res(r.result); r.onerror=()=>rej(r.error); r.readAsDataURL(f); });
// แปลงเป็นลายเส้นขาว-ดำ: เกรย์สเกล → หาเกณฑ์อัตโนมัติ (Otsu) → ดำ/ขาวล้วน · ปรับความเข้มเส้นได้ (lv -2..2)
function mycLineArt(im,maxSide,lv){ const w0=im.naturalWidth||im.width, h0=im.naturalHeight||im.height, sc=Math.min(1,maxSide/Math.max(w0,h0)), w=Math.max(1,Math.round(w0*sc)), h=Math.max(1,Math.round(h0*sc));
 const c=document.createElement("canvas"); c.width=w; c.height=h; const x=c.getContext("2d"); x.fillStyle="#fff"; x.fillRect(0,0,w,h); x.drawImage(im,0,0,w,h);
 const d=x.getImageData(0,0,w,h), p=d.data, N=w*h, g=new Uint8Array(N), hist=new Array(256).fill(0);
 for(let i=0,j=0;i<N;i++,j+=4){ const a=p[j+3]/255, l=Math.round((.299*p[j]+.587*p[j+1]+.114*p[j+2])*a+255*(1-a)); g[i]=l; hist[l]++; }
 let sum=0; for(let i=0;i<256;i++)sum+=i*hist[i]; let sB=0,wB=0,best=0,th=150; for(let t=0;t<256;t++){ wB+=hist[t]; if(!wB)continue; const wF=N-wB; if(!wF)break; sB+=t*hist[t]; const mB=sB/wB, mF=(sum-sB)/wF, v=wB*wF*(mB-mF)*(mB-mF); if(v>best){ best=v; th=t; } }
 th=Math.max(95,Math.min(205,th))+(lv||0)*18;
 for(let i=0,j=0;i<N;i++,j+=4){ const v=g[i]<th?0:255; p[j]=p[j+1]=p[j+2]=v; p[j+3]=255; } x.putImageData(d,0,0);
 return c; }
const mycThumb=(c,w)=>{ const t=document.createElement("canvas"), s=w/c.width; t.width=w; t.height=Math.max(1,Math.round(c.height*s)); const x=t.getContext("2d"); x.fillStyle="#fff"; x.fillRect(0,0,t.width,t.height); x.drawImage(c,0,0,t.width,t.height); return t.toDataURL("image/jpeg",.72); };
async function mycUploadOne(file){ if(!SB||!uid)throw new Error("ยังไม่ได้เชื่อมต่อฐานข้อมูล"); if(!/^image\//.test(file.type||"")||/svg/.test(file.type))throw new Error("“"+(file.name||"ไฟล์")+"” ไม่ใช่ไฟล์ภาพ");
 const im=await mycLoadImg(await mycReadFile(file)); let side=2000, c=mycLineArt(im,side,0), data=c.toDataURL("image/png");
 while(data.length>1400000&&side>900){ side=Math.round(side*.8); c=mycLineArt(im,side,0); data=c.toDataURL("image/png"); }
 const id=Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-4), lid="c_"+id, n=Math.ceil(data.length/LF_CH), now=new Date().toISOString();
 for(let i=0;i<n;i++){ const {error}=await SB.from("rows").upsert({id:"lf-"+lid+"-"+i,uid,kind:"nimg",data:{d:data.slice(i*LF_CH,(i+1)*LF_CH),lf:lid,i,n},updated_at:now}); if(error)throw error; }
 LF_CACHE.set(lid,data);
 return {id,n,w:c.width,h:c.height,name:String(file.name||"ภาพของฉัน").replace(/\.[a-z0-9]+$/i,"").slice(0,60),th:mycThumb(c,150),at:now.slice(0,10)}; }
function mycPick(){ const inp=document.createElement("input"); inp.type="file"; inp.accept="image/*"; inp.multiple=true; inp.style.display="none"; document.body.appendChild(inp);
 inp.onchange=async()=>{ const fs=[...inp.files||[]]; inp.remove(); if(!fs.length)return; const L=mycList().slice(); let ok=0, bad=[];
  for(let i=0;i<fs.length;i++){ setFoot("กำลังแปลงภาพเป็นลายเส้น "+(i+1)+"/"+fs.length+"…"); try{ const r=await mycUploadOne(fs[i]); L.unshift(r); ok++; }catch(e){ console.error(e); bad.push(fs[i].name||"ไฟล์"); } }
  if(ok){ await mycSave(L); inkG.sel="my:"+L[0].id; } setFoot(ok?"เพิ่มภาพระบายสีแล้ว "+ok+" ภาพ":"เพิ่มภาพไม่สำเร็จ"); if(bad.length)tell("<b>เพิ่มไม่สำเร็จ "+bad.length+" ไฟล์</b><div style=\"font-size:13px;margin-top:8px\">"+bad.map(esc).join("<br>")+"</div>");
  if(el("inktpl").open)inkGalleryPaint(); };
 inp.click(); }
const mycGet=f=>lfGet({id:"c_"+f.id,n:f.n});
async function mycDel(f){ if(!await ask("ลบภาพ “"+esc(f.name)+"” ออกจากภาพของฉัน?<div class=\"hint\">หน้าที่ระบายไปแล้วยังอยู่ ไม่หาย</div>","ลบ"))return; await lfDel({id:"c_"+f.id,n:f.n}); await mycSave(mycList().filter(x=>x.id!==f.id)); inkG.sel="col1"; setFoot("ลบภาพแล้ว"); if(el("inktpl").open)inkGalleryPaint(); }
// วางภาพลงหน้า/กระดาน (ล็อกไว้ ระบายทับได้)
async function mycPlace(f){ const src=await mycGet(f), id="i"+Date.now().toString(36)+Math.random().toString(36).slice(2,6); await inkImgSet(id,src); inkImgDirty.add(id);
 const ar=(f.h||1414)/(f.w||1000); let w,h,x0,y0;
 if(ink.board){ const st=el("ink-stage"); w=900; h=w*ar; const cx=ink.vx+st.clientWidth/ink.z/2, cy=ink.vy+st.clientHeight/ink.z/2; x0=cx-w/2; y0=cy-h/2;
  const fz=Math.min(st.clientWidth/(w+80),st.clientHeight/(h+80)); if(fz<ink.z){ ink.z=Math.max(.05,fz); ink.vx=cx-st.clientWidth/ink.z/2; ink.vy=cy-st.clientHeight/ink.z/2; } }
 else { const m=30, bw=INK_W-m*2, bh=INK_H-m*2; if(bh/bw>ar){ w=bw; h=bw*ar; } else { h=bh; w=bh/ar; } x0=(INK_W-w)/2; y0=(INK_H-h)/2; }
 const s={t:"i",id,c:"#000",w:0,lk:1,pdf:String(f.name||"ภาพของฉัน").slice(0,60),p:[+x0.toFixed(1),+y0.toFixed(1),0,+(x0+w).toFixed(1),+(y0+h).toFixed(1),0]};
 const pg=inkPage(); ink.undo.push({p:ink.cur,s:pg.strokes}); if(ink.undo.length>80)ink.undo.shift(); ink.redo=[]; pg.strokes=[...pg.strokes,s]; pg.dirty=true; try{ inkUndoState(); }catch(e){}
 inkApply(); inkRedraw(); inkDirty(); inkStatus("วางภาพแล้ว — ใช้ 🪣 ถังสี แตะในช่องเพื่อระบาย","ok"); }
async function mycUse(f){ try{ if(inkG.mode==="board"){ if(!ink.note||!ink.board)return; inkStatus("กำลังวางภาพ…","busy"); await mycPlace(f); return; }
  setFoot("กำลังเปิดภาพ…"); await mycGet(f); await inkNew({mode:"page",tpl:"blank",art:1,title:"ระบายสี: "+f.name});
  for(let t=0;t<40&&!(ink.note&&ink.pages&&ink.pages.length&&el("ink-load").hidden);t++)await new Promise(r=>setTimeout(r,50));
  if(ink.note){ await mycPlace(f); try{ ink.tool="fill"; inkToolbar(); }catch(e){} } }
 catch(e){ console.error(e); tell("<b>เปิดภาพไม่สำเร็จ</b><div style=\"font-size:13px;margin-top:8px\">"+esc(e.message||String(e))+"</div>"); } }
// แกลเลอรี: กลุ่ม “ภาพของฉัน” ก่อนแบบสำเร็จรูป (โหมดระบายสี + กระดานกว้าง)
{ const _p=inkGalleryPaint; inkGalleryPaint=function(){ const r=_p.apply(this,arguments); try{ if(inkG.mode!=="color"&&inkG.mode!=="board")return r;
  const body=el("tg-body"), sel=inkG.sel, L=mycList(); const first=[...body.querySelectorAll(".tg-sec")].find(s=>/ระบายสี/.test(s.textContent)); if(!first)return r;
  const box=document.createElement("div");
  box.innerHTML=`<div class="tg-sec">🖼 ภาพของฉัน · ${L.length} ภาพ — อัปโหลดภาพระบายสีของคุณเอง แอปแปลงเป็นลายเส้นให้ (เก็บในบัญชีคุณเท่านั้น)</div><div class="tg-grid"><button type="button" class="tg-c myc-add" data-myadd="1"><span class="tg-board">＋</span><b>เพิ่มภาพของฉัน</b><small>เลือกได้หลายภาพ · JPG/PNG</small></button>${L.map(f=>`<button type="button" class="tg-c${sel==="my:"+f.id?" on":""}" data-tg="my:${esc(f.id)}"><img src="${esc(f.th||"")}" alt="" loading="lazy"><b>${esc(f.name)}</b><small>ภาพของฉัน · ${esc(f.at||"")}</small></button>`).join("")}</div>`;
  if(/^my:/.test(sel)){ const f=L.find(x=>"my:"+x.id===sel); if(f){ const o=document.createElement("div"); o.className="tg-opt"; o.innerHTML=`<label>เลือก: <b>${esc(f.name)}</b></label><button type="button" class="btn ghost" data-mydel="${esc(f.id)}">🗑 ลบภาพนี้</button>`; box.appendChild(o); } }
  [...box.childNodes].forEach(n=>body.insertBefore(n,first));
  const ok=el("tg-ok"); if(/^my:/.test(sel))ok.textContent=inkG.mode==="board"?"วางลงกระดาน":"เริ่มระบายสี"; }catch(e){ console.error(e); } return r; }; }
(function(){ const d=el("inktpl"); if(!d)return;
 d.addEventListener("click",e=>{ const a=e.target.closest("[data-myadd]"); if(a){ e.stopImmediatePropagation(); e.preventDefault(); mycPick(); return; }
  const x=e.target.closest("[data-mydel]"); if(x){ e.stopImmediatePropagation(); e.preventDefault(); const f=mycList().find(v=>v.id===x.dataset.mydel); if(f)mycDel(f); return; }
  if(e.target.closest("#tg-ok")&&/^my:/.test(inkG.sel||"")&&(inkG.mode==="color"||inkG.mode==="board")){ e.stopImmediatePropagation(); e.preventDefault(); const f=mycList().find(v=>"my:"+v.id===inkG.sel); d.close(); if(f)mycUse(f); } },true); })();

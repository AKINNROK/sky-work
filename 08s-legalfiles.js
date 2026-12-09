// ===== กฎหมาย & ใบรับรอง: แนบรูป / PDF / ไฟล์ใบรับรอง แล้วเปิดดูในแอป (v14.14.69) =====
// เก็บไฟล์ใน rows (kind "nimg" — ไม่โหลดตอนเปิดแอป · อยู่ในไฟล์สำรองครบ) id "lf-<id>-<ลำดับ>" แบ่งชิ้นละ ~700KB
// รูป: ย่อให้คมพออ่าน (ด้านยาว ≤2000px) · PDF/ไฟล์อื่น: เก็บไฟล์จริง สูงสุด 10 MB/ไฟล์
// รายการกฎหมาย: data.files=[{id,name,type,size,n,at}] · แสดง 📎 ในตาราง + การ์ด + ฟอร์ม · ดู: รูป / PDF ทุกหน้า (pdf.js) / ไฟล์อื่น → ดาวน์โหลด
const LF_CH=700000, LF_MAX=10*1024*1024, LF_CACHE=new Map();
const lfIsImg=f=>/^image\//.test(f.type||""), lfIsPdf=f=>/pdf/i.test(f.type||"")||/\.pdf$/i.test(f.name||"");
const lfIcon=f=>lfIsImg(f)?"🖼":lfIsPdf(f)?"📄":/\.(cer|crt|pem|der|p7b|pfx)$/i.test(f.name||"")?"🔐":"📎";
const lfSize=b=>b>=1048576?(b/1048576).toFixed(1)+" MB":Math.max(1,Math.round(b/1024))+" KB";
function lfChip(L){ const n=(L&&L.files||[]).length; return n?`<button type="button" class="lf-chip" data-lfopen="${L._id}" title="ดูไฟล์แนบ / ใบรับรอง">📎 ${n}</button>`:""; }
function lfRead(file){ return new Promise((res,rej)=>{ const r=new FileReader(); r.onload=()=>res(r.result); r.onerror=()=>rej(new Error("อ่านไฟล์ไม่ได้")); r.readAsDataURL(file); }); }
async function lfUpload(file){
 if(!SB||!uid)throw new Error("ยังไม่ได้เชื่อมต่อฐานข้อมูล");
 let data, type=file.type||"application/octet-stream", name=file.name||"ไฟล์";
 if(/^image\/(jpeg|png|webp|gif|heic|heif)/i.test(type)||(/^image\//.test(type)&&!/svg/.test(type))){ try{ data=await neImgScale(file,2000,.86); type="image/jpeg"; name=name.replace(/\.(png|webp|gif|heic|heif)$/i,".jpg"); }catch(e){ data=null; } }
 if(!data){ if(file.size>LF_MAX)throw new Error("ไฟล์ “"+name+"” ใหญ่เกิน 10 MB — ย่อ/บีบอัดก่อนแนบ"); data=await lfRead(file); }
 const id=Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-5), n=Math.ceil(data.length/LF_CH), now=new Date().toISOString();
 for(let i=0;i<n;i++){ setFoot("กำลังอัปโหลด "+name+(n>1?" ("+(i+1)+"/"+n+")":"")+"…");
  const {error}=await SB.from("rows").upsert({id:"lf-"+id+"-"+i,uid,kind:"nimg",data:{d:data.slice(i*LF_CH,(i+1)*LF_CH),lf:id,i,n},updated_at:now}); if(error)throw error; }
 LF_CACHE.set(id,data); setFoot("แนบไฟล์แล้ว");
 return {id,name:name.slice(0,120),type,size:Math.round(data.length*.75),n,at:now.slice(0,10)}; }
async function lfGet(f){ if(LF_CACHE.has(f.id))return LF_CACHE.get(f.id); if(!SB)throw new Error("ยังไม่ได้เชื่อมต่อฐานข้อมูล");
 const ids=[...Array(f.n||1)].map((_,i)=>"lf-"+f.id+"-"+i); const {data,error}=await SB.from("rows").select("id,data").eq("uid",uid).in("id",ids); if(error)throw error;
 const m=new Map((data||[]).map(r=>[r.id,(r.data&&r.data.d)||""])); if(ids.some(i=>!m.has(i)))throw new Error("ไฟล์ไม่ครบ (อาจยังอัปโหลดไม่เสร็จ)");
 const s=ids.map(i=>m.get(i)).join(""); LF_CACHE.set(f.id,s); return s; }
async function lfDel(f){ if(!SB||!f)return; for(let i=0;i<(f.n||1);i++){ try{ await SB.from("rows").delete().eq("uid",uid).eq("id","lf-"+f.id+"-"+i); }catch(e){} } LF_CACHE.delete(f.id); }
function lfBlob(data){ const m=data.match(/^data:([^;,]*)(;base64)?,(.*)$/s); if(!m)return null; const bin=m[2]?atob(m[3]):decodeURIComponent(m[3]); const u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i); return new Blob([u],{type:m[1]||"application/octet-stream"}); }
async function lfDownload(f){ try{ const b=lfBlob(await lfGet(f)); const u=URL.createObjectURL(b), a=document.createElement("a"); a.href=u; a.download=f.name||"file"; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(u); a.remove(); },4000); }
 catch(e){ tell("<b>ดาวน์โหลดไม่สำเร็จ</b><div style=\"font-size:13px;margin-top:8px\">"+esc(e.message||e)+"</div>"); } }
// ---------- ตัวดูไฟล์ ----------
const LFV={list:[],i:0,title:"",tok:0};
function lfvEl(){ let d=el("lfv"); if(d)return d; d=document.createElement("dialog"); d.id="lfv"; d.className="lfv";
 d.innerHTML=`<div class="lfv-h"><div class="lfv-t"><small id="lfv-sub"></small><b id="lfv-name"></b></div><span id="lfv-pos"></span>
 <button type="button" class="btn ghost sm" id="lfv-prev" aria-label="ไฟล์ก่อนหน้า">‹</button><button type="button" class="btn ghost sm" id="lfv-next" aria-label="ไฟล์ถัดไป">›</button>
 <button type="button" class="btn ghost sm" id="lfv-dl">⬇ ดาวน์โหลด</button><button type="button" class="btn sm" id="lfv-x">ปิด</button></div><div class="lfv-b" id="lfv-b"></div>`;
 document.body.appendChild(d);
 el("lfv-x").onclick=()=>d.close(); el("lfv-prev").onclick=()=>lfvShow(LFV.i-1); el("lfv-next").onclick=()=>lfvShow(LFV.i+1); el("lfv-dl").onclick=()=>lfDownload(LFV.list[LFV.i]);
 d.addEventListener("close",()=>{ LFV.tok++; el("lfv-b").innerHTML=""; });
 d.addEventListener("click",e=>{ const im=e.target.closest(".lfv-img"); if(im)im.classList.toggle("full"); }); return d; }
function lfView(list,i,title){ if(!list||!list.length)return; LFV.list=list; LFV.title=title||""; const d=lfvEl(); if(!d.open)d.showModal(); lfvShow(i||0); }
async function lfvShow(i){ const L=LFV.list; if(i<0||i>=L.length)return; LFV.i=i; const f=L[i], tok=++LFV.tok, b=el("lfv-b");
 el("lfv-name").textContent=lfIcon(f)+" "+f.name; el("lfv-sub").textContent=LFV.title; el("lfv-pos").textContent=L.length>1?(i+1)+"/"+L.length:"";
 el("lfv-prev").hidden=el("lfv-next").hidden=L.length<2; el("lfv-prev").disabled=i===0; el("lfv-next").disabled=i===L.length-1;
 b.innerHTML=`<div class="lfv-msg">กำลังโหลด…</div>`;
 let data; try{ data=await lfGet(f); }catch(e){ if(tok===LFV.tok)b.innerHTML=`<div class="lfv-msg">โหลดไฟล์ไม่สำเร็จ — ${esc(e.message||e)}</div>`; return; } if(tok!==LFV.tok)return;
 if(lfIsImg(f)){ b.innerHTML=`<img class="lfv-img" alt="${esc(f.name)}" title="แตะเพื่อขยาย/ย่อ">`; b.querySelector("img").src=data; return; }
 if(lfIsPdf(f)){ try{ const lib=await pdfjsLoad(), blob=lfBlob(data), pdf=await lib.getDocument({data:new Uint8Array(await blob.arrayBuffer()),isEvalSupported:false}).promise; if(tok!==LFV.tok)return;
   b.innerHTML=`<div class="lfv-msg">${pdf.numPages} หน้า</div>`; const W=Math.min(1400,(b.clientWidth||800)-24), dpr=Math.min(2,devicePixelRatio||1), N=Math.min(pdf.numPages,40);
   for(let p=1;p<=N;p++){ if(tok!==LFV.tok)return; const pg=await pdf.getPage(p), v=pg.getViewport({scale:1}), sc=W/v.width, vp=pg.getViewport({scale:sc*dpr});
    const c=document.createElement("canvas"); c.className="lfv-pg"; c.width=Math.round(vp.width); c.height=Math.round(vp.height); c.style.width=Math.round(vp.width/dpr)+"px";
    b.appendChild(c); await pg.render({canvasContext:c.getContext("2d"),viewport:vp}).promise; try{ pg.cleanup(); }catch(e){} }
   if(pdf.numPages>N){ const m=document.createElement("div"); m.className="lfv-msg"; m.textContent="แสดง "+N+" หน้าแรก — กดดาวน์โหลดเพื่อดูทั้งไฟล์"; b.appendChild(m); } }
  catch(e){ if(tok===LFV.tok)b.innerHTML=`<div class="lfv-msg">แสดง PDF ในแอปไม่ได้ (${esc(e.message||e)}) — กด ⬇ ดาวน์โหลด เพื่อเปิดดู</div>`; } return; }
 b.innerHTML=`<div class="lfv-msg"><div style="font-size:42px">${lfIcon(f)}</div><b>${esc(f.name)}</b> · ${lfSize(f.size||0)}<br>ไฟล์ชนิดนี้แสดงในแอปไม่ได้ — กด <b>⬇ ดาวน์โหลด</b> เพื่อเปิดด้วยแอปในเครื่อง</div>`; }
document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-lfopen]"); if(!b)return; e.preventDefault(); e.stopPropagation();
 const L=legal.find(x=>x._id===b.dataset.lfopen); if(L)lfView(L.files||[],+(b.dataset.lfi||0),L.title); },true);
// ---------- ฟอร์ม: แนบ / ลบ (ใช้ร่วม: กฎหมาย + เขียนบันทึก) ----------
function lfForm(cfg){ const S={cur:[],added:[],removed:[],saved:false,cfg};
 const dlg=el(cfg.dlg), anchor=cfg.anchor(); if(!dlg||!anchor)return S; const P=cfg.p;
 const w=document.createElement("div"); w.className="f wide lf-wrap"; w.innerHTML=`<label>${cfg.label} <small style="font-weight:400">รูปถ่าย · PDF · .cer · Word/Excel · สูงสุด 10 MB ต่อไฟล์</small></label><div id="${P}-flist" class="lf-list"></div>
 <div class="lf-drop"><button type="button" class="btn ghost sm" id="${P}-fadd">📎 แนบรูป / ไฟล์</button><span class="lf-dh">หรือลากไฟล์มาวางตรงนี้</span><input type="file" id="${P}-file" multiple hidden accept="image/*,application/pdf,.pdf,.cer,.crt,.pem,.der,.p7b,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv"></div>`;
 anchor.parentNode.insertBefore(w,anchor.nextSibling);
 S.paint=()=>{ const box=el(P+"-flist"); if(!box)return;
  box.innerHTML=S.cur.map((f,i)=>`<div class="lf-row"><span class="lf-ic" data-lfth="${i}">${lfIcon(f)}</span><button type="button" class="lf-nm" data-lfv="${i}">${esc(f.name)}<small>${lfSize(f.size||0)}${f.at?" · แนบ "+fmtDate(f.at):""} · แตะเพื่อดู</small></button><button type="button" class="btn ghost sm" data-lfrm="${i}" aria-label="ลบไฟล์" title="ลบไฟล์นี้">✕</button></div>`).join("")||`<div class="hint" style="margin:0">${cfg.empty}</div>`;
  box.querySelectorAll("[data-lfth]").forEach(async s=>{ const f=S.cur[+s.dataset.lfth]; if(!lfIsImg(f))return; try{ const d=await lfGet(f); if(s.isConnected)s.innerHTML=`<img src="${d}" alt="">`; }catch(e){} }); };
 S.files=()=>S.cur.map(f=>({id:f.id,name:f.name,type:f.type,size:f.size,n:f.n,at:f.at}));
 S.reset=list=>{ S.cur=[...(list||[])]; S.added=[]; S.removed=[]; S.saved=false; S.paint(); };
 el(P+"-fadd").onclick=()=>el(P+"-file").click();
 el(P+"-file").addEventListener("change",async e=>{ const fs=[...e.target.files]; e.target.value="";
  await S.add(fs); });
 S.add=async fs=>{ const bt=el(P+"-fadd"); bt.disabled=true; w.classList.add("lf-busy");
  for(const file of fs){ try{ const m=await lfUpload(file); S.cur.push(m); S.added.push(m); S.paint(); }catch(er){ tell("<b>แนบไฟล์ไม่สำเร็จ</b><div style=\"font-size:13px;margin-top:8px\">"+esc(er.message||er)+"</div>"); } }
  bt.disabled=false; w.classList.remove("lf-busy"); };
 // ลากไฟล์มาวางได้ (คอมพิวเตอร์ / iPad: ลากจากแอปไฟล์ รูปภาพ อีเมล)
 const hasF=e=>!!(e.dataTransfer&&[...(e.dataTransfer.types||[])].includes("Files"));
 let dc=0; w.addEventListener("dragenter",e=>{ if(!hasF(e))return; e.preventDefault(); dc++; w.classList.add("lf-over"); });
 w.addEventListener("dragover",e=>{ if(!hasF(e))return; e.preventDefault(); e.stopPropagation(); e.dataTransfer.dropEffect="copy"; });
 w.addEventListener("dragleave",()=>{ dc=Math.max(0,dc-1); if(!dc)w.classList.remove("lf-over"); });
 w.addEventListener("drop",e=>{ if(!hasF(e))return; e.preventDefault(); e.stopPropagation(); dc=0; w.classList.remove("lf-over"); const fs=[...e.dataTransfer.files]; if(fs.length)S.add(fs); });
 w.addEventListener("click",async e=>{ const v=e.target.closest("[data-lfv]"), r=e.target.closest("[data-lfrm]");
  if(v){ lfView(S.cur,+v.dataset.lfv,cfg.title()); return; }
  if(r){ const fl=S.cur[+r.dataset.lfrm]; if(!fl||!await ask("ลบไฟล์ “"+esc(fl.name)+"” ใช่ไหมคะ?<div style=\"font-size:13px;margin-top:6px;color:var(--ink-3)\">ไฟล์จะถูกลบจริงเมื่อกด บันทึก</div>","ลบไฟล์"))return;
   S.cur=S.cur.filter(x=>x!==fl); if(S.added.includes(fl)){ S.added=S.added.filter(x=>x!==fl); lfDel(fl); } else S.removed.push(fl); S.paint(); } });
 el(cfg.save).addEventListener("click",()=>{ if(cfg.valid())S.saved=true; },true);
 dlg.addEventListener("close",()=>{ if(S.saved)S.removed.forEach(lfDel); else S.added.forEach(lfDel); S.added=[]; S.removed=[]; S.saved=false; });
 return S; }
const LF=lfForm({dlg:"ldlg",p:"l",label:"ไฟล์แนบ / ใบรับรอง",empty:"ยังไม่มีไฟล์ — แนบรูปถ่ายใบรับรอง ไฟล์ PDF หรือไฟล์ใบรับรอง (.cer) ได้",save:"lsave",
 anchor:()=>{ const n=el("l-note"); return n&&n.closest(".f"); }, title:()=>el("l-title").value, valid:()=>!!el("l-title").value.trim()});
function lfFormFiles(){ return LF.files?LF.files():[]; }
{ const _o=openLegal; openLegal=function(L){ const r=_o.apply(this,arguments); if(LF.reset)LF.reset(L&&L.files); return r; }; }
// ---------- การ์ด ----------
{ const _c=openLegalCard; openLegalCard=function(L){ const r=_c.apply(this,arguments); try{ const fs=(L&&L.files)||[], body=el("vc-body"); if(!body)return r;
  const s=document.createElement("div"); s.className="lf-card"; s.innerHTML=`<div class="lf-ch">ไฟล์แนบ / ใบรับรอง <small>${fs.length?fs.length+" ไฟล์":"ยังไม่มี"}</small></div>`+
   (fs.length?`<div class="lf-grid">${fs.map((f,i)=>`<button type="button" class="lf-tile" data-lfopen="${L._id}" data-lfi="${i}"><span class="lf-th" data-lft="${i}">${lfIcon(f)}</span><span class="lf-tn">${esc(f.name)}</span></button>`).join("")}</div>`
    :`<div class="hint" style="margin:0">กด แก้ไข → “📎 แนบรูป / ไฟล์” เพื่อเก็บรูป/PDF ใบรับรองไว้ดูได้ทุกเครื่อง</div>`);
  body.appendChild(s); s.querySelectorAll("[data-lft]").forEach(async t=>{ const f=fs[+t.dataset.lft]; if(!lfIsImg(f))return; try{ const d=await lfGet(f); if(t.isConnected)t.innerHTML=`<img src="${d}" alt="">`; }catch(e){} }); }catch(e){ console.error(e); } return r; }; }

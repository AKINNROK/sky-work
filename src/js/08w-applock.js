// ===== ล็อกแอปด้วยรหัส PIN (+ Face ID / Touch ID) (v14.14.73) =====
// ตั้งต่อเครื่อง (localStorage "sw-lock": {on,salt,hash,it,idle,bio}) — ไม่ส่งรหัสขึ้นเซิร์ฟเวอร์ · เก็บเฉพาะค่าแฮช (PBKDF2-SHA256)
// ล็อกเมื่อ: เปิดแอป · กลับเข้าแอปหลังออกไปนานกว่า idle นาที · กด “ล็อกตอนนี้”
// ใส่ผิด 5 ครั้ง → รอ 30 วิ (เพิ่มเท่าตัวทุกครั้ง) · ลืมรหัส → ออกจากระบบ แล้วเข้าใหม่ด้วยอีเมล+รหัสผ่าน (ล้าง PIN ของเครื่องนี้)
// หมายเหตุ: เป็นการล็อกหน้าจอกันคนหยิบเครื่องไปเปิด — ข้อมูลจริงยังป้องกันด้วยการล็อกอิน Supabase เหมือนเดิม
const ALK="sw-lock", ALK_T="sw-lock-hid";
const alGet=()=>{ try{ return JSON.parse(localStorage.getItem(ALK)||"null")||{}; }catch(e){ return {}; } };
const alSet=v=>{ try{ if(v)localStorage.setItem(ALK,JSON.stringify(v)); else localStorage.removeItem(ALK); }catch(e){} };
const alB64=u=>btoa(String.fromCharCode(...new Uint8Array(u))), alUnB64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function alHash(pin,salt,it){ const k=await crypto.subtle.importKey("raw",new TextEncoder().encode(String(pin)),"PBKDF2",false,["deriveBits"]);
 return alB64(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:new TextEncoder().encode(salt),iterations:it||120000},k,256)); }
const AL={locked:false,buf:"",fails:0,until:0,wait:30};
function alDlg(){ let d=el("applock"); if(d)return d; d=document.createElement("dialog"); d.id="applock"; d.className="applock"; d.setAttribute("aria-label","แอปล็อกอยู่");
 d.innerHTML=`<div class="al-box" tabindex="-1" autofocus><img src="logo.png" alt="" class="al-logo"><div class="al-t">Sky Plan ล็อกอยู่</div><div class="al-s" id="al-s">ใส่รหัส PIN เพื่อเปิดแอป</div>
 <div class="al-dots" id="al-dots"></div>
 <div class="al-pad">${[1,2,3,4,5,6,7,8,9,"bio",0,"del"].map(k=>k==="bio"?`<button type="button" class="al-k al-bio" data-ak="bio" id="al-bio" aria-label="Face ID / Touch ID">🙂</button>`:k==="del"?`<button type="button" class="al-k al-fn" data-ak="del" aria-label="ลบ">⌫</button>`:`<button type="button" class="al-k" data-ak="${k}">${k}</button>`).join("")}</div>
 <button type="button" class="al-ok btn" id="al-ok">ปลดล็อก</button><button type="button" class="al-forgot" id="al-forgot">ลืมรหัส PIN?</button></div>`;
 document.body.appendChild(d);
 d.addEventListener("cancel",e=>e.preventDefault());
 d.addEventListener("click",e=>{ const b=e.target.closest("[data-ak]"); if(!b)return; const k=b.dataset.ak;
  if(k==="bio"){ alBioUnlock(); return; } if(k==="del")AL.buf=AL.buf.slice(0,-1); else if(AL.buf.length<8)AL.buf+=k; alPaint(); if(AL.buf.length>=(alGet().len||4)&&AL.buf.length===(alGet().len||0))alTry(); });
 el("al-ok").onclick=()=>alTry();
 el("al-forgot").onclick=async()=>{ d.close(); const ok=await ask("<b>ลืมรหัส PIN?</b><div style=\"font-size:13px;margin-top:8px;line-height:1.7\">ระบบจะ <b>ออกจากระบบ</b> บนเครื่องนี้ และล้าง PIN ของเครื่องนี้ — จากนั้นเข้าสู่ระบบใหม่ด้วยอีเมลและรหัสผ่านของบัญชี แล้วตั้ง PIN ใหม่ได้ที่ ตั้งค่า › การเชื่อมต่อ<br>ข้อมูลทั้งหมดไม่หาย</div>","ออกจากระบบ");
  if(ok){ alSet(null); try{ sessionStorage.clear(); }catch(e){} if(typeof signOut==="function")signOut(); else location.reload(); } else alShow(); };
 return d; }
function alPaint(){ const c=alGet(), n=c.len||Math.max(4,AL.buf.length), dots=el("al-dots"); if(dots)dots.innerHTML=[...Array(n)].map((_,i)=>`<i class="${i<AL.buf.length?"on":""}"></i>`).join("");
 }
function alShow(){ const c=alGet(); if(!c.on||!c.hash)return; AL.locked=true; AL.buf=""; const d=alDlg(); document.documentElement.classList.add("al-on");
 const bio=el("al-bio"); if(bio)bio.style.visibility=c.bio?"visible":"hidden";
 if(!d.open){ try{ d.showModal(); }catch(e){ d.setAttribute("open",""); } } alPaint(); alMsg(); }
function alMsg(t,bad){ const s=el("al-s"); if(!s)return; const w=Math.ceil((AL.until-Date.now())/1000);
 s.textContent=w>0?"ใส่ผิดหลายครั้ง — รออีก "+w+" วินาที":(t||"ใส่รหัส PIN เพื่อเปิดแอป"); s.classList.toggle("bad",!!bad||w>0);
 if(w>0)setTimeout(()=>{ if(AL.locked)alMsg(); },1000); }
async function alTry(){ const c=alGet(); if(!c.hash){ alUnlock(); return; } if(Date.now()<AL.until){ alMsg(); return; } if(AL.buf.length<4){ alMsg("รหัสมี 4–8 หลัก",true); return; }
 const h=await alHash(AL.buf,c.salt,c.it); if(h===c.hash){ AL.fails=0; AL.wait=30; alUnlock(); return; }
 AL.fails++; AL.buf=""; alPaint(); const box=document.querySelector("#applock .al-box"); if(box){ box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake"); }
 if(AL.fails>=5){ AL.until=Date.now()+AL.wait*1000; AL.wait=Math.min(AL.wait*2,600); AL.fails=0; alMsg(); } else alMsg("รหัสไม่ถูกต้อง (เหลืออีก "+(5-AL.fails)+" ครั้ง)",true); }
function alUnlock(){ AL.locked=false; AL.buf=""; const d=el("applock"); if(d&&d.open)d.close(); document.documentElement.classList.remove("al-on"); try{ sessionStorage.removeItem(ALK_T); }catch(e){} }
// Face ID / Touch ID (WebAuthn ของเครื่อง — ใช้เป็นตัวยืนยันว่าเจ้าของเครื่องอยู่ ไม่ส่งข้อมูลไบโอเมตริกซ์ออกจากเครื่อง)
async function alBioOk(){ try{ return !!(window.PublicKeyCredential&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()); }catch(e){ return false; } }
async function alBioSetup(){ const c=alGet(); const cr=await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:"Sky Plan"},
  user:{id:crypto.getRandomValues(new Uint8Array(16)),name:"skyplan-lock",displayName:"Sky Plan"},pubKeyCredParams:[{type:"public-key",alg:-7},{type:"public-key",alg:-257}],
  authenticatorSelection:{authenticatorAttachment:"platform",userVerification:"required",residentKey:"discouraged"},timeout:60000,attestation:"none"}});
 c.bio=alB64(cr.rawId); alSet(c); }
async function alBioUnlock(){ const c=alGet(); if(!c.bio)return; try{ await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:"public-key",id:alUnB64(c.bio)}],userVerification:"required",timeout:60000}}); alUnlock(); }
 catch(e){ alMsg("ยืนยันด้วย Face ID / Touch ID ไม่สำเร็จ — ใช้รหัส PIN แทน",true); } }
// พิมพ์ตัวเลขจากคีย์บอร์ดได้ (คอมพิวเตอร์ / คีย์บอร์ดต่อ iPad)
document.addEventListener("keydown",e=>{ if(!AL.locked)return; const d=el("applock"); if(!d||!d.open)return; if(document.querySelector("#cdlg[open]"))return;
 if(/^\d$/.test(e.key)){ e.preventDefault(); if(AL.buf.length<8)AL.buf+=e.key; alPaint(); if(alGet().len&&AL.buf.length===alGet().len)alTry(); }
 else if(e.key==="Backspace"){ e.preventDefault(); AL.buf=AL.buf.slice(0,-1); alPaint(); } else if(e.key==="Enter"){ e.preventDefault(); alTry(); } },true);
// ล็อกเมื่อเปิดแอป / กลับเข้าแอปหลังออกไปเกินเวลาที่ตั้ง
if(alGet().on)alShow();
document.addEventListener("visibilitychange",()=>{ const c=alGet(); if(!c.on)return;
 if(document.hidden){ try{ sessionStorage.setItem(ALK_T,String(Date.now())); }catch(e){} if(+c.idle===0)alShow(); return; }
 let t=0; try{ t=+sessionStorage.getItem(ALK_T)||0; }catch(e){} if(!AL.locked&&t&&Date.now()-t>=(+c.idle||0)*60000)alShow(); });
// ---------- ตั้งค่า › การเชื่อมต่อ ----------
function alCard(){ const c=alGet(), on=!!(c.on&&c.hash);
 return `<div class="card al-card" style="margin-bottom:16px"><h2>🔒 ล็อกแอปด้วยรหัส PIN <small>${on?"เปิดอยู่ · เครื่องนี้":"ปิดอยู่"}</small></h2>
 <div class="hint" style="margin-top:0">ทุกครั้งที่เปิดแอป (หรือกลับเข้าแอปหลังออกไปนาน) ต้องใส่ PIN ก่อนจึงจะเห็นข้อมูล · ตั้งแยกแต่ละเครื่อง · รหัสไม่ถูกส่งขึ้นอินเทอร์เน็ต</div>
 ${on?`<div class="al-row"><span>ล็อกอีกครั้งเมื่อออกจากแอปนานเกิน</span><select id="al-idle">${[[0,"ทันที"],[1,"1 นาที"],[5,"5 นาที"],[15,"15 นาที"],[30,"30 นาที"],[60,"1 ชั่วโมง"]].map(([v,t])=>`<option value="${v}"${+c.idle===v?" selected":""}>${t}</option>`).join("")}</select></div>
 <div class="al-row" id="al-biorow" hidden><span>ปลดล็อกด้วย Face ID / Touch ID</span><button type="button" class="btn ghost sm" id="al-biob">${c.bio?"✓ เปิดอยู่ · ปิด":"เปิดใช้"}</button></div>
 <div class="addg"><button type="button" class="btn" id="al-now">🔒 ล็อกตอนนี้</button><button type="button" class="btn ghost" id="al-chg">เปลี่ยน PIN</button><button type="button" class="btn ghost" id="al-off" style="color:var(--over)">ปิดการล็อก</button></div>`
 :`<div class="addg"><button type="button" class="btn" id="al-set">ตั้งรหัส PIN</button></div>`}</div>`; }
const alAsk=(m,y)=>{ const p=askText(m,"",y); const i=el("ctext"); if(i){ i.type="password"; i.inputMode="numeric"; i.maxLength=8; i.autocomplete="off"; } return p; };
async function alAskPin(title){ const a=await alAsk(title+"<div class=\"hint\">ตัวเลข 4–8 หลัก</div>","ถัดไป"); if(a===null)return null;
 if(!/^\d{4,8}$/.test(a)){ tell("<b>PIN ต้องเป็นตัวเลข 4–8 หลัก</b>"); return null; }
 const b=await alAsk("ใส่ PIN เดิมอีกครั้งเพื่อยืนยัน","ยืนยัน"); if(b===null)return null; if(a!==b){ tell("<b>PIN สองครั้งไม่ตรงกัน</b> — ลองใหม่อีกครั้งค่ะ"); return null; } return a; }
async function alVerify(){ const c=alGet(); const p=await alAsk("ใส่ PIN ปัจจุบัน","ยืนยัน"); if(p===null)return false; if(await alHash(p,c.salt,c.it)===c.hash)return true; tell("<b>PIN ไม่ถูกต้อง</b>"); return false; }
async function alSetPin(pin,keep){ const salt=alB64(crypto.getRandomValues(new Uint8Array(12))), it=120000, c=keep?alGet():{idle:5}; Object.assign(c,{on:1,salt,it,len:pin.length,hash:await alHash(pin,salt,it)}); alSet(c); }
{ const _s=setConnect; setConnect=function(){ return alCard()+_s.apply(this,arguments); }; }
{ const _w=wire; wire=function(){ _w.apply(this,arguments); if(view!=="set")return;
  const ifInp=()=>{};
  const s=el("al-set"); if(s)s.onclick=async()=>{ ifInp(1); const p=await alAskPin("ตั้งรหัส PIN สำหรับล็อกแอปบนเครื่องนี้"); if(!p)return; await alSetPin(p); setFoot("เปิดล็อกแอปแล้ว — ครั้งหน้าที่เปิดแอปต้องใส่ PIN"); render(); };
  const ch=el("al-chg"); if(ch)ch.onclick=async()=>{ ifInp(1); if(!await alVerify())return; ifInp(1); const p=await alAskPin("ตั้งรหัส PIN ใหม่"); if(!p)return; await alSetPin(p,true); setFoot("เปลี่ยน PIN แล้ว"); render(); };
  const of=el("al-off"); if(of)of.onclick=async()=>{ ifInp(1); if(!await alVerify())return; alSet(null); setFoot("ปิดการล็อกแอปแล้ว"); render(); };
  const nw=el("al-now"); if(nw)nw.onclick=()=>alShow();
  const id=el("al-idle"); if(id)id.onchange=()=>{ const c=alGet(); c.idle=+id.value; alSet(c); setFoot("บันทึกแล้ว"); };
  const br=el("al-biorow"); if(br)alBioOk().then(ok=>{ if(!ok&&!alGet().bio)return; br.hidden=false; const b=el("al-biob"); b.onclick=async()=>{ const c=alGet();
   if(c.bio){ delete c.bio; alSet(c); render(); return; } try{ await alBioSetup(); setFoot("เปิดปลดล็อกด้วย Face ID / Touch ID แล้ว"); }catch(e){ tell("<b>ตั้ง Face ID / Touch ID ไม่สำเร็จ</b><div style=\"font-size:13px;margin-top:8px\">"+esc((e&&e.message)||e)+"</div>"); } render(); }; }); }; }
// หน้าต่างอื่นที่เด้งขึ้นระหว่างล็อก ต้องไม่ทับหน้าล็อก
{ const _sm=HTMLDialogElement.prototype.showModal; HTMLDialogElement.prototype.showModal=function(){ const r=_sm.apply(this,arguments); if(AL.locked&&this.id!=="applock"&&this.id!=="gate"&&this.id!=="cdlg"){ const d=el("applock"); if(d&&d.open){ d.close(); _sm.call(d); } } return r; }; }

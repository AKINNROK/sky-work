// ===== สีประจำ: ปักหมุดสีที่ใช้บ่อยไว้บนแถบเครื่องมือ (v14.14.94) =====
// ⋯ ＋ (พาเลตสี) › 📌 สีประจำบนแถบ › แก้ไข → แตะสีเพื่อเพิ่ม/เอาออก · แยกชุดปากกา / ไฮไลต์ · ซิงก์ทุกเครื่อง (meta/inkfav)
const INKFAV={pen:null,hl:null,edit:false,anchor:null};
sub("meta/inkfav",d=>{ if(!d)return; ["pen","hl"].forEach(k=>{ if(Array.isArray(d[k]))INKFAV[k]=d[k].filter(c=>INK_HEX.test(c)).slice(0,16); }); try{ if(ink.note)inkToolbar(); }catch(e){} });
const inkFavList=key=>(INKFAV[key]&&INKFAV[key].length?INKFAV[key]:(key==="hl"?INK_HL:INK_PEN)).slice();
async function inkFavSave(key,list){ INKFAV[key]=list; try{ await DB.doc("meta/inkfav").set({pen:INKFAV.pen||INK_PEN.slice(),hl:INKFAV.hl||INK_HL.slice()}); }catch(e){ const x=explainErr(e); tell("<b>"+esc(x.title)+"</b>"); } }
// แถบเครื่องมือ: ใช้สีประจำแทนชุดคงที่
// v14.14.95: วงแรกซ้ายสุด = สีที่ใช้ก่อนหน้า (สลับกลับได้แตะเดียว) · จำแยกปากกา/ไฮไลต์
const INKLAST_K="sw-ink-last"; const inkLastGet=()=>{ try{ return JSON.parse(localStorage.getItem(INKLAST_K)||"{}")||{}; }catch(e){ return {}; } };
function inkLastTrack(key){ const c=(ink.color[key]||"").toLowerCase(); if(!INK_HEX.test(c))return; const m=inkLastGet(); const o=m[key]||{}; if(o.cur&&o.cur!==c){ o.prev=o.cur; } o.cur=c; m[key]=o; try{ localStorage.setItem(INKLAST_K,JSON.stringify(m)); }catch(e){} }
const inkLastPrev=key=>{ const o=inkLastGet()[key]||{}; return INK_HEX.test(o.prev||"")&&o.prev!==(ink.color[key]||"").toLowerCase()?o.prev:""; };
{ const _t=inkToolbar; inkToolbar=function(){ const r=_t.apply(this,arguments); try{ const box=el("ink-colors"); if(!box||!box.innerHTML||["laser","tape","sticky"].includes(ink.tool)||box.querySelector("[data-selcol]"))return r;
  const key=inkColKey()==="hl"?"hl":"pen"; inkLastTrack(key); const list=inkFavList(key), cur=(ink.color[key]||"").toLowerCase(), pv=inkLastPrev(key);
  const sw=(c,on)=>`<button type="button" class="ink-c${on?" on":""}" data-icolor="${c}" style="background:${c}" aria-label="สี ${c}"></button>`;
  box.innerHTML=`<button type="button" class="ink-c ink-recent${pv?"":" empty"}" ${pv?`data-icolor="${pv}" style="background:${pv}"`:"disabled"} title="${pv?"สีที่ใช้ก่อนหน้า — แตะเพื่อสลับกลับ":"สีที่ใช้ก่อนหน้าจะแสดงตรงนี้"}" aria-label="สีที่ใช้ล่าสุด"></button><span class="ink-csep"></span>`+list.map(c=>sw(c,c.toLowerCase()===cur)).join("")+(cur&&!list.some(c=>c.toLowerCase()===cur)?sw(ink.color[key],true):"")+`<button type="button" class="ink-c ink-cmore" data-icmore="1" title="สีเพิ่มเติม / ปักหมุดสีประจำ" aria-label="สีเพิ่มเติม">＋</button>`; }catch(e){ console.error(e); } return r; }; }
// พาเลตเต็ม: ส่วน “สีประจำบนแถบ”
{ const _m=inkColorMenu; inkColorMenu=function(a){ INKFAV.anchor=a; const r=_m.apply(this,arguments); try{ const p=el("ink-pop"); const key=inkColKey()==="hl"?"hl":"pen", list=inkFavList(key), ed=INKFAV.edit, has=c=>list.some(x=>x.toLowerCase()===c.toLowerCase());
  const head=document.createElement("div"); head.className="ink-fav";
  head.innerHTML=`<div class="ink-ph" style="display:flex;align-items:center;gap:8px">📌 สีประจำบนแถบ <span style="flex:1"></span>${ed?`<button type="button" class="ink-opt" data-icfavreset="1">คืนค่าเดิม</button>`:""}<button type="button" class="ink-opt${ed?" on":""}" data-icfavmode="1">${ed?"✓ เสร็จ":"✎ แก้ไข"}</button></div>
<div class="ink-row ink-cgrid">${list.map(c=>`<button type="button" class="ink-c${ed?" fav-x":""}" ${ed?`data-icfavdel="${c}"`:`data-icolor="${c}" data-icpick="1"`} style="background:${c}" aria-label="${ed?"เอาออก":"สี"} ${c}">${ed?"×":""}</button>`).join("")}</div>
${ed?`<div class="hint" style="margin:4px 0 8px">แตะสีด้านล่างเพื่อ <b>เพิ่ม</b> · แตะ × ด้านบนเพื่อ <b>เอาออก</b> (สูงสุด 16 สี)</div>`:""}`;
  p.insertBefore(head,p.firstChild);
  if(ed)p.querySelectorAll(".ink-cgrid:not(.ink-fav .ink-cgrid) [data-icolor]").forEach(b=>{ b.classList.toggle("fav-on",has(b.dataset.icolor)); b.dataset.icfavadd=b.dataset.icolor; b.removeAttribute("data-icolor"); b.removeAttribute("data-icpick"); });
  p.classList.toggle("fav-edit",ed); }catch(e){ console.error(e); } return r; }; }
window.addEventListener("click",async e=>{ const b=e.target.closest&&e.target.closest("#ink-pop button"); if(!b)return; const d=b.dataset; if(!(d.icfavmode||d.icfavdel||d.icfavadd||d.icfavreset))return;
 e.preventDefault(); e.stopImmediatePropagation(); const key=inkColKey()==="hl"?"hl":"pen"; let list=inkFavList(key);
 if(d.icfavmode){ INKFAV.edit=!INKFAV.edit; }
 else if(d.icfavreset){ list=(key==="hl"?INK_HL:INK_PEN).slice(); await inkFavSave(key,list); }
 else if(d.icfavdel){ list=list.filter(c=>c.toLowerCase()!==d.icfavdel.toLowerCase()); if(!list.length){ inkStatus("ต้องมีอย่างน้อย 1 สี","bad"); return; } await inkFavSave(key,list); }
 else if(d.icfavadd){ const c=d.icfavadd; if(list.some(x=>x.toLowerCase()===c.toLowerCase()))list=list.filter(x=>x.toLowerCase()!==c.toLowerCase()); else{ if(list.length>=16){ inkStatus("สีประจำได้สูงสุด 16 สี — เอาออกก่อน","bad"); return; } list.push(c); } if(!list.length)return; await inkFavSave(key,list); }
 inkToolbar(); const a=document.querySelector("#ink-colors [data-icmore]")||INKFAV.anchor; if(a)inkColorMenu(a); },true);
el("inkdlg")&&el("inkdlg").addEventListener("close",()=>{ INKFAV.edit=false; });
// สีที่เลือกเองจากวงล้อ: ปักหมุดได้ทันที (ปุ่มเล็กข้างช่องเลือกสีเอง)
{ const _m2=inkColorMenu; inkColorMenu=function(a){ const r=_m2.apply(this,arguments); try{ const c=el("ink-ccust"); if(c&&INKFAV.edit){ const lab=c.closest(".ink-row"); if(lab&&!lab.querySelector("[data-icfavcust]")){ const b=document.createElement("button"); b.type="button"; b.className="ink-opt"; b.dataset.icfavcust="1"; b.textContent="📌 ปักสีนี้"; lab.appendChild(b);
  b.addEventListener("click",async ev=>{ ev.preventDefault(); ev.stopPropagation(); const key=inkColKey()==="hl"?"hl":"pen", v=c.value, list=inkFavList(key); if(!list.some(x=>x.toLowerCase()===v.toLowerCase())){ if(list.length>=16){ inkStatus("สีประจำได้สูงสุด 16 สี","bad"); return; } list.push(v); await inkFavSave(key,list); } inkToolbar(); inkColorMenu(document.querySelector("#ink-colors [data-icmore]")||a); }); } } }catch(e){} return r; }; }

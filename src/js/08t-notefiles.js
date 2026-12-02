// ===== เขียนบันทึก: ไฟล์แนบ + พรีวิว (แบบเดียวกับ กฎหมาย & ใบรับรอง) (v14.14.70) =====
const NF=lfForm({dlg:"ndlg",p:"n",label:"ไฟล์แนบ",empty:"ยังไม่มีไฟล์ — แนบรูป PDF เอกสาร หรือไฟล์ประกอบบันทึกได้ (แตะชื่อไฟล์เพื่อพรีวิว)",save:"nsave",
 anchor:()=>{ const b=el("n-body"); return b&&b.closest(".f"); }, title:()=>el("n-title").value,
 valid:()=>!!(el("n-title").value.trim()||(NE().textContent||"").trim())});
function nfFiles(){ return NF.files?NF.files():[]; }
{ const _o=openNote; openNote=function(n){ const r=_o.apply(this,arguments); try{ if(NF.reset)NF.reset(n&&n.files); }catch(e){ console.error(e); } return r; }; }
// หน้าดูบันทึก: แถบไฟล์แนบใต้เนื้อหา
{ const _v=viewNote; viewNote=function(n){ const r=_v.apply(this,arguments); try{ let s=el("nv-files"); if(s)s.remove(); const fs=(n&&n.files)||[]; if(!fs.length)return r;
  const b=el("nvb"); s=document.createElement("div"); s.id="nv-files"; s.className="lf-card";
  s.innerHTML=`<div class="lf-ch">📎 ไฟล์แนบ <small>${fs.length} ไฟล์ · แตะเพื่อดู</small></div><div class="lf-grid">${fs.map((f,i)=>`<button type="button" class="lf-tile" data-nfopen="${i}"><span class="lf-th" data-nft="${i}">${lfIcon(f)}</span><span class="lf-tn">${esc(f.name)}</span></button>`).join("")}</div>`;
  b.parentNode.insertBefore(s,el("nvtag")||b.nextSibling);
  s.addEventListener("click",e=>{ const t=e.target.closest("[data-nfopen]"); if(t)lfView(fs,+t.dataset.nfopen,n.title||"บันทึก"); });
  s.querySelectorAll("[data-nft]").forEach(async t=>{ const f=fs[+t.dataset.nft]; if(!lfIsImg(f))return; try{ const d=await lfGet(f); if(t.isConnected)t.innerHTML=`<img src="${d}" alt="">`; }catch(e){} }); }catch(e){ console.error(e); } return r; }; }

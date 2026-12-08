// ===== หน้าระบายสี 40 แบบ (วาดลายเส้นด้วยโค้ด — ออกแบบเอง ไม่ใช้รูปลิขสิทธิ์) (v14.14.80) =====
// ใช้ได้ 2 ทาง: (1) สมุดแบบหน้า → แกลเลอรี “ระบายสี” เป็นเทมเพลทหน้า  (2) กระดานกว้าง → กระดาษ › เพิ่มหน้าระบายสี/หน้าเปล่า (วางเป็นรูปล็อก)
// พิกัดหน้า 1000×1414 · สุ่มแบบกำหนดค่า (seed) → ได้ภาพเดิมทุกครั้งทุกเครื่อง
const COL_DEFS=[
 ...[1,2,3,4,5,6,7,8,9,10,11,12].map(i=>["m"+i,"แมนดาลา "+i,"ลายดอกไม้วงกลมซ้อนชั้น"]),
 ...[1,2,3,4].map(i=>["z"+i,"เซนแทงเกิล "+i,"ช่องลวดลายหลากแบบ"]),
 ...[1,2].map(i=>["o"+i,"วงกลมซ้อนลาย "+i,"วงกลมใหญ่บนพื้นลวดลาย"]),
 ...[1,2,3,4].map(i=>["s"+i,"ชั้นคลื่น "+i,"แถบคลื่นแต่ละชั้นคนละลาย"]),
 ...[1,2,3].map(i=>["h"+i,"ภูเขา & เนินลาย "+i,"ภูเขา เนิน เมฆ ดวงอาทิตย์"]),
 ...[1,2,3,4,5].map(i=>["f"+i,"สวนดอกไม้ "+i,"ดอกไม้ ใบไม้ หลายขนาด"]),
 ...[1,2].map(i=>["b"+i,"ผีเสื้อ "+i,"ปีกลวดลายสมมาตร"]),
 ...[1,2].map(i=>["p"+i,"ปลาลวดลาย "+i,"ปลา เกล็ด คลื่น ฟองน้ำ"]),
 ...[1,2].map(i=>["l"+i,"หัวใจลวดลาย "+i,"หัวใจใหญ่ + ลายด้านใน"]),
 ...[1,2].map(i=>["g"+i,"เรขาคณิต "+i,"ดาว/หลายเหลี่ยมหมุนซ้อน"]),
 ...[1,2].map(i=>["e"+i,"ขนนก "+i,"ขนนกลายเส้น"])];
INK_TPLS.push(...COL_DEFS.map((d,i)=>({k:"col"+(i+1),n:d[1],g:"ระบายสี",d:d[2],need:""})));
const colRng=s=>{ let a=s>>>0; return ()=>{ a=(a+0x6D2B79F5)|0; let t=Math.imul(a^(a>>>15),1|a); t=(t+Math.imul(t^(t>>>7),61|t))^t; return ((t^(t>>>14))>>>0)/4294967296; }; };
function inkColDraw(ctx,key,k){
 const isNew=/^cn\d+$/.test(String(key)); const idx=isNew?+String(key).slice(2):+String(key).slice(3); const def=isNew?["cn"+idx]:COL_DEFS[idx-1]; if(!def)return; const kind=isNew?"N":def[0][0], v=isNew?idx:+def[0].slice(1);
 const rnd=colRng(isNew?idx*104729+977:idx*7919+31), R=(a,b)=>a+(b-a)*rnd(), RI=(a,b)=>Math.floor(R(a,b+1)), PICK=a=>a[Math.floor(rnd()*a.length)];
 const TAU=Math.PI*2, INK="#1f2328";
 ctx.save(); ctx.lineJoin="round"; ctx.lineCap="round"; ctx.strokeStyle=INK;
 const W=w=>{ ctx.lineWidth=Math.max(.5,w*k); };
 const B=()=>ctx.beginPath(), M=(x,y)=>ctx.moveTo(x*k,y*k), L=(x,y)=>ctx.lineTo(x*k,y*k), Q=(a,b,x,y)=>ctx.quadraticCurveTo(a*k,b*k,x*k,y*k);
 const C=(a,b,c,d,x,y)=>ctx.bezierCurveTo(a*k,b*k,c*k,d*k,x*k,y*k), A=(x,y,r,a0,a1,ccw)=>ctx.arc(x*k,y*k,Math.max(.05,r*k),a0==null?0:a0,a1==null?TAU:a1,!!ccw);
 const FS=f=>{ if(f!==false){ ctx.fillStyle=f||"#fff"; ctx.fill(); } ctx.stroke(); };
 const circ=(x,y,r,f)=>{ B(); A(x,y,r); FS(f); };
 const dot=(x,y,r)=>{ B(); A(x,y,r); ctx.fillStyle=INK; ctx.fill(); };
 const clip=(path,fn)=>{ ctx.save(); B(); path(); ctx.clip(); fn(); ctx.restore(); };
 // ---------- ลายเติมในพื้นที่ (ตัดตามขอบ) ----------
 function pat(t,x0,y0,x1,y1,s){ s=s||R(14,26); const w=x1-x0, h=y1-y0; W(1.3);
  switch(t){
  case "lines": B(); for(let i=-h;i<w+h;i+=s){ M(x0+i,y0); L(x0+i+h,y1); } ctx.stroke(); break;
  case "hlines": B(); for(let y=y0+s/2;y<y1;y+=s*.7){ M(x0,y); L(x1,y); } ctx.stroke(); break;
  case "cross": B(); for(let i=-h;i<w+h;i+=s){ M(x0+i,y0); L(x0+i+h,y1); M(x0+i,y1); L(x0+i+h,y0); } ctx.stroke(); break;
  case "dots": for(let y=y0+s/2,r=0;y<y1;y+=s,r++)for(let x=x0+(r%2?s/2:0);x<x1;x+=s)dot(x,y,s*.12); break;
  case "circles": for(let y=y0+s,r=0;y<y1+s;y+=s*1.8,r++)for(let x=x0+(r%2?s*.9:0);x<x1+s;x+=s*1.8){ circ(x,y,s*.75,false); circ(x,y,s*.38,false); } break;
  case "spiral": for(let y=y0+s*1.4,r=0;y<y1+s;y+=s*2.6,r++)for(let x=x0+(r%2?s*1.3:0);x<x1+s;x+=s*2.6){ B(); for(let a=0;a<TAU*2.6;a+=.25){ const rr=a/(TAU*2.6)*s*1.15; const px=x+Math.cos(a)*rr, py=y+Math.sin(a)*rr; a?L(px,py):M(px,py); } ctx.stroke(); } break;
  case "checker": ctx.fillStyle=INK; for(let y=y0,r=0;y<y1;y+=s,r++)for(let x=x0+(r%2?s:0);x<x1;x+=s*2)ctx.fillRect(x*k,y*k,s*k,s*k); break;
  case "scales": for(let y=y0,r=0;y<y1+s;y+=s*.6,r++){ B(); for(let x=x0-(r%2?s/2:0);x<x1+s;x+=s){ M(x+s/2,y); A(x,y,s/2,0,Math.PI); } ctx.stroke(); } break;
  case "zig": B(); for(let y=y0+s/2;y<y1+s;y+=s){ M(x0,y); for(let x=x0,j=0;x<=x1+s;x+=s/2,j++)L(x,y+(j%2?-s*.35:s*.35)); } ctx.stroke(); break;
  case "wave": B(); for(let y=y0+s/2;y<y1+s;y+=s*.8){ M(x0,y); for(let x=x0;x<=x1+s;x+=s){ Q(x+s/4,y-s*.4,x+s/2,y); Q(x+s*.75,y+s*.4,x+s,y); } } ctx.stroke(); break;
  case "bricks": B(); for(let y=y0,r=0;y<y1;y+=s,r++){ M(x0,y); L(x1,y); for(let x=x0+(r%2?s:0);x<x1;x+=s*2){ M(x,y); L(x,y+s); } } ctx.stroke(); break;
  case "flowers": for(let y=y0+s,r=0;y<y1+s;y+=s*2.2,r++)for(let x=x0+(r%2?s*1.1:0);x<x1+s;x+=s*2.2){ for(let j=0;j<5;j++){ const a=j/5*TAU; circ(x+Math.cos(a)*s*.45,y+Math.sin(a)*s*.45,s*.38,"#fff"); } circ(x,y,s*.25,"#fff"); dot(x,y,s*.08); } break;
  case "bubbles": for(let i=0;i<w*h/(s*s*2.5);i++){ const rr=R(s*.2,s*.8); circ(R(x0,x1),R(y0,y1),rr,"#fff"); } break;
  case "tri": B(); for(let y=y0,r=0;y<y1+s;y+=s*.87,r++)for(let x=x0-(r%2?s/2:0);x<x1+s;x+=s){ M(x,y+s*.87); L(x+s/2,y); L(x+s,y+s*.87); } ctx.stroke(); break;
  case "rays": { const cx=(x0+x1)/2, cy=y1+20; B(); for(let a=Math.PI;a<=TAU;a+=.09){ M(cx,cy); L(cx+Math.cos(a)*2000,cy+Math.sin(a)*2000); } ctx.stroke(); break; }
  case "stipple": for(let i=0;i<w*h/(s*s)*2.2;i++)dot(R(x0,x1),R(y0,y1),R(.8,1.8)); break;
  case "hatch2": { B(); for(let i=-h;i<w+h;i+=s*.55){ M(x0+i,y0); L(x0+i+h*.4,y1); } ctx.stroke(); break; }
  default: break; } }
 const PATS=["lines","cross","dots","circles","spiral","checker","scales","zig","wave","bricks","flowers","bubbles","tri","stipple","hlines","hatch2"];
 // ---------- กลีบ / ดอก ----------
 function petal(cx,cy,a,r0,r1,w,type,f){ const ca=Math.cos(a), sa=Math.sin(a), at=(t,s)=>[cx+ca*(r0+t*(r1-r0))-sa*s, cy+sa*(r0+t*(r1-r0))+ca*s];
  const P=(t,s)=>at(t,s); B(); const b=P(0,0); M(...b);
  if(type==="point"){ Q(...P(.5,w),...P(1,0)); Q(...P(.5,-w),...b); }
  else if(type==="lobe"){ C(...P(.3,w),...P(1.08,w*1.05),...P(.9,0)); C(...P(1.08,-w*1.05),...P(.3,-w),...b); }
  else if(type==="leaf"){ C(...P(.25,w*1.1),...P(.75,w*.9),...P(1,0)); C(...P(.75,-w*.9),...P(.25,-w*1.1),...b); }
  else { C(...P(.15,w*1.05),...P(1.12,w*1.1),...P(1,0)); C(...P(1.12,-w*1.1),...P(.15,-w*1.05),...b); }
  FS(f); return P; }
 function flower(cx,cy,r,st){ st=st||{}; const n=st.n||RI(5,12), ty=st.t||PICK(["round","point","lobe","leaf"]), r0=r*.28;
  const w=Math.min(r*.55,Math.PI*r/n*.75);
  if(st.layers!==1){ for(let j=0;j<n;j++){ const a=(j+.5)/n*TAU+(st.rot||0); petal(cx,cy,a,r0*.9,r*.82,w*.85,ty); } }
  for(let j=0;j<n;j++){ const a=j/n*TAU+(st.rot||0); const P=petal(cx,cy,a,r0,r,w,ty); if(st.vein!==false&&r>30){ B(); M(...P(.15,0)); L(...P(.7,0)); ctx.stroke(); } }
  circ(cx,cy,r0*1.05,"#fff"); if(r>40){ circ(cx,cy,r0*.6,"#fff"); for(let j=0;j<10;j++){ const a=j/10*TAU; dot(cx+Math.cos(a)*r0*.82,cy+Math.sin(a)*r0*.82,Math.max(1.2,r0*.07)); } } else dot(cx,cy,r0*.3); }
 function leaf(x,y,a,len,w){ const P=petal(x,y,a,0,len,w,"leaf"); W(1.2); B(); M(...P(.05,0)); L(...P(.95,0)); for(let t=.2;t<.9;t+=.15){ M(...P(t,0)); L(...P(t+.12,w*.55)); M(...P(t,0)); L(...P(t+.12,-w*.55)); } ctx.stroke(); }
 // ---------- แมนดาลา ----------
 function mandala(cx,cy,maxR,seedSh){ const layers=[]; let r=R(22,34); layers.push({t:"core",r0:0,r1:r});
  const types=["petal","petal","petal","beads","teeth","band","lotus","dots","scallop","leafring"];
  while(r<maxR-14){ const th=Math.min(maxR-r,R(26,70)), t=layers.length===1?"petal":PICK(types); let n=Math.round(TAU*(r+th/2)/(th*R(.8,1.4))); n=Math.max(6,Math.round(n/4)*4); layers.push({t,r0:r,r1:r+th,n,pt:PICK(["round","point","lobe","leaf"]),rot:rnd()<.5?0:.5}); r+=th; }
  W(2.2);
  for(let i=layers.length-1;i>=0;i--){ const Lr=layers[i], n=Lr.n, ro=Lr.rot/n*TAU;
   switch(Lr.t){
   case "core": circ(cx,cy,Lr.r1,"#fff"); circ(cx,cy,Lr.r1*.55,"#fff"); dot(cx,cy,Lr.r1*.18); break;
   case "petal": case "lotus": { const w=Math.PI*Lr.r1/n*.95; if(Lr.t==="lotus")for(let j=0;j<n;j++)petal(cx,cy,(j+.5)/n*TAU+ro,Lr.r0,Lr.r1*.92,w*.8,Lr.pt);
     for(let j=0;j<n;j++){ const P=petal(cx,cy,j/n*TAU+ro,Lr.r0,Lr.r1,w,Lr.pt); W(1.3); if(Lr.r1-Lr.r0>34){ B(); const P2=(t,s)=>P(t,s); M(...P2(.12,0)); Q(...P2(.45,w*.55),...P2(.78,0)); Q(...P2(.45,-w*.55),...P2(.12,0)); ctx.stroke(); } else { B(); M(...P(.2,0)); L(...P(.75,0)); ctx.stroke(); } W(2.2); }
     break; }
   case "beads": { circ(cx,cy,Lr.r1,"#fff"); const rr=(Lr.r1-Lr.r0)/2, cr=Lr.r0+rr, m=Math.max(8,Math.floor(TAU*cr/(rr*2.1))); for(let j=0;j<m;j++){ const a=j/m*TAU; circ(cx+Math.cos(a)*cr,cy+Math.sin(a)*cr,rr*.82,"#fff"); if(rr>9)circ(cx+Math.cos(a)*cr,cy+Math.sin(a)*cr,rr*.35,false); } circ(cx,cy,Lr.r0,"#fff"); break; }
   case "teeth": { circ(cx,cy,Lr.r1,"#fff"); B(); for(let j=0;j<=n;j++){ const a=j/n*TAU+ro, a2=(j+.5)/n*TAU+ro; const x1=cx+Math.cos(a)*Lr.r0, y1=cy+Math.sin(a)*Lr.r0; j?L(x1,y1):M(x1,y1); L(cx+Math.cos(a2)*Lr.r1,cy+Math.sin(a2)*Lr.r1); } ctx.stroke(); circ(cx,cy,Lr.r0,"#fff"); break; }
   case "band": { circ(cx,cy,Lr.r1,"#fff"); circ(cx,cy,Lr.r1-6,false); W(1.2); B(); for(let j=0;j<n*2;j++){ const a=j/(n*2)*TAU; M(cx+Math.cos(a)*Lr.r0,cy+Math.sin(a)*Lr.r0); L(cx+Math.cos(a)*(Lr.r1-6),cy+Math.sin(a)*(Lr.r1-6)); } ctx.stroke(); W(2.2); circ(cx,cy,Lr.r0,"#fff"); break; }
   case "dots": { circ(cx,cy,Lr.r1,"#fff"); const cr=(Lr.r0+Lr.r1)/2, m=Math.max(12,Math.floor(TAU*cr/12)); for(let j=0;j<m;j++){ const a=j/m*TAU; dot(cx+Math.cos(a)*cr,cy+Math.sin(a)*cr,Math.min(4,(Lr.r1-Lr.r0)*.18)); } circ(cx,cy,Lr.r0,"#fff"); break; }
   case "scallop": { B(); for(let j=0;j<n;j++){ const a0=j/n*TAU+ro, a1=(j+1)/n*TAU+ro, am=(a0+a1)/2; const x0=cx+Math.cos(a0)*Lr.r0, y0=cy+Math.sin(a0)*Lr.r0; j?L(x0,y0):M(x0,y0); Q(cx+Math.cos(am)*Lr.r1*1.06,cy+Math.sin(am)*Lr.r1*1.06,cx+Math.cos(a1)*Lr.r0,cy+Math.sin(a1)*Lr.r0); } ctx.closePath(); FS("#fff");
     W(1.2); for(let j=0;j<n;j++){ const am=(j+.5)/n*TAU+ro; dot(cx+Math.cos(am)*(Lr.r0+(Lr.r1-Lr.r0)*.5),cy+Math.sin(am)*(Lr.r0+(Lr.r1-Lr.r0)*.5),2.4); } W(2.2); break; }
   case "leafring": { const w=Math.PI*Lr.r1/n*.7; for(let j=0;j<n;j++){ const a=j/n*TAU+ro; const P=petal(cx,cy,a,Lr.r0,Lr.r1,w,"leaf"); W(1.1); B(); M(...P(.1,0)); L(...P(.9,0)); for(let t=.3;t<.85;t+=.2){ M(...P(t,0)); L(...P(t+.1,w*.5)); M(...P(t,0)); L(...P(t+.1,-w*.5)); } ctx.stroke(); W(2.2); } break; }
   } } }
 function frame(m,r){ W(3); B(); ctx.roundRect?ctx.roundRect(m*k,m*k,(1000-2*m)*k,(1414-2*m)*k,(r||0)*k):ctx.rect(m*k,m*k,(1000-2*m)*k,(1414-2*m)*k); ctx.stroke(); }
 // ---------- รูปทรงทั่วไป ----------
 const heartPath=(cx,cy,s)=>{ M(cx,cy+s*.95); C(cx-s*1.25,cy+s*.2,cx-s*1.05,cy-s*.85,cx,cy-s*.35); C(cx+s*1.05,cy-s*.85,cx+s*1.25,cy+s*.2,cx,cy+s*.95); ctx.closePath(); };
 function cloud(x,y,w){ const cs=[[0,0,.32],[.3,-.12,.36],[.62,0,.3],[.86,.05,.22],[.15,.12,.25],[.48,.12,.28]]; W(5); cs.forEach(([a,b,c])=>circ(x+a*w,y+b*w,c*w*.55,false)); ctx.fillStyle="#fff"; cs.forEach(([a,b,c])=>{ B(); A(x+a*w,y+b*w,c*w*.55); ctx.fill(); }); W(1.2); for(let i=0;i<3;i++){ B(); const sx=x+R(.1,.6)*w, sy=y+R(-.05,.08)*w; for(let a=0;a<TAU*1.8;a+=.3){ const rr=a/(TAU*1.8)*w*.08; const px=sx+Math.cos(a)*rr, py=sy+Math.sin(a)*rr; a?L(px,py):M(px,py); } ctx.stroke(); } }
 // ---------- ชุดใหม่ (cn*) → 05c5-ink-color2.js ----------
 if(kind==="N"){ ctx.fillStyle="#fff"; try{ inkCol2Draw({ctx,k,R,RI,PICK,rnd,TAU,INK,W,B,M,L,Q,C,A,FS,circ,dot,clip,pat,PATS,petal,flower,leaf,mandala,frame,heartPath,cloud},v); }catch(e){ console.error(e); } ctx.restore(); return; }
 // ---------- วาดตามแบบ ----------
 ctx.fillStyle="#fff";
 if(kind==="m"){ const fr=v%3===0, bgDots=v%4===1; if(fr){ frame(40,0); W(1.4); for(const [x,y] of [[90,90],[910,90],[90,1324],[910,1324]]){ circ(x,y,22,"#fff"); dot(x,y,5); } }
  if(bgDots){ for(let i=0;i<40;i++){ const a=rnd()*TAU, rr=R(470,650); const x=500+Math.cos(a)*rr, y=707+Math.sin(a)*rr*1.3; if(x>50&&x<950&&y>50&&y<1364)circ(x,y,R(5,12),false); } }
  if(v%3===2){ W(1.6); for(const [x,y] of [[0,0],[1000,0],[0,1414],[1000,1414]]){ ctx.save(); B(); A(x,y,300); ctx.clip(); mandalaMini(x,y); ctx.restore(); } }
  mandala(500,707,v%3===0?420:450); }
 function mandalaMini(x,y){ for(let r=280;r>40;r-=60){ const n=Math.round(r/14)*2; for(let j=0;j<n;j++)petal(x,y,j/n*TAU,r-60,r,Math.PI*r/n*.9,"round"); } circ(x,y,40,"#fff"); }
 if(kind==="z"){ frame(36,18); const cols=[], rows=[]; let x=36; while(x<964){ const ww=Math.min(964-x,R(150,300)); cols.push([x,x+ww]); x+=ww; if(964-x<90&&cols.length){ cols[cols.length-1][1]=964; break; } }
  let y=36; while(y<1378){ const hh=Math.min(1378-y,R(170,330)); rows.push([y,y+hh]); y+=hh; if(1378-y<100&&rows.length){ rows[rows.length-1][1]=1378; break; } }
  rows.forEach(([ya,yb],ri)=>{ const off=ri%2&&v%2?R(-40,40):0; cols.forEach(([xa,xb],ci)=>{ const t=PATS[(ri*cols.length+ci+v*3)%PATS.length]; clip(()=>{ ctx.rect(xa*k,ya*k,(xb-xa)*k,(yb-ya)*k); },()=>pat(t,xa,ya,xb,yb)); }); });
  W(3.2); B(); rows.forEach(([ya])=>{ M(36,ya); L(964,ya); }); cols.forEach(([xa])=>{ M(xa,36); L(xa,1378); }); ctx.stroke();
  for(let i=0;i<(v>2?3:2);i++){ const cx=R(200,800), cy=R(250,1150), rr=R(90,150); circ(cx,cy,rr,"#fff"); flower(cx,cy,rr*.92,{n:RI(6,10)}); } frame(36,18); }
 if(kind==="o"){ frame(36,18); clip(()=>{ ctx.rect(36*k,36*k,928*k,1342*k); },()=>pat(v===1?"scales":"wave",36,36,964,1378,30));
  const cs=[]; for(let i=0;i<7;i++){ cs.push([R(170,830),R(200,1210),R(110,220)]); }
  cs.forEach(([x,y,r])=>{ W(3); circ(x,y,r,"#fff"); clip(()=>A(x,y,r-4),()=>{ const t=PICK(PATS); pat(t,x-r,y-r,x+r,y+r); }); W(3); circ(x,y,r,false); circ(x,y,r*.35,"#fff"); flower(x,y,r*.33,{n:8,t:"round"}); }); frame(36,18); }
 if(kind==="s"){ const n=RI(8,11), ys=[]; for(let i=0;i<=n;i++)ys.push(30+i*(1354/n)); const amp=R(25,55), ph=R(0,TAU), fq=R(1.2,2.4);
  const yy=(i,x)=>i===0?0:i===n?1414:ys[i]+Math.sin(x/1000*TAU*fq+ph+i*.9)*amp*(v%2?1:.6)+Math.sin(x/1000*TAU*fq*2.3+i)*amp*.3;
  for(let i=0;i<n;i++){ const t=PATS[(i*3+v)%PATS.length]; clip(()=>{ M(0,yy(i,0)); for(let x=0;x<=1000;x+=20)L(x,yy(i,x)); for(let x=1000;x>=0;x-=20)L(x,yy(i+1,x)); ctx.closePath(); },()=>pat(t,0,ys[i]-amp*2,1000,ys[i+1]+amp*2)); }
  W(3); for(let i=1;i<n;i++){ B(); M(0,yy(i,0)); for(let x=0;x<=1000;x+=10)L(x,yy(i,x)); ctx.stroke(); } if(v>2)frame(24,0); }
 if(kind==="h"){ frame(30,0); clip(()=>ctx.rect(30*k,30*k,940*k,1354*k),()=>{ if(v!==2)pat("hatch2",30,30,970,560,18);
   const sx=R(650,820), sy=R(150,230); circ(sx,sy,70,"#fff"); if(v===2){ W(1.4); B(); for(let a=0;a<TAU;a+=TAU/24){ M(sx+Math.cos(a)*85,sy+Math.sin(a)*85); L(sx+Math.cos(a)*120,sy+Math.sin(a)*120); } ctx.stroke(); } W(2.4);
   cloud(R(90,250),R(140,220),R(240,300)); cloud(R(560,700),R(330,380),R(220,280));
   const peaks=[]; for(let i=0;i<RI(4,6);i++)peaks.push([R(-50,1050),R(430,620)]); peaks.sort((a,b)=>a[1]-b[1]);
   peaks.forEach(([px,py],i)=>{ const wl=R(220,340), wr=R(220,340), base=820; W(3); B(); M(px-wl,base); L(px-wl*.45,py+(base-py)*.35); L(px,py); L(px+wr*.4,py+(base-py)*.3); L(px+wr,base); ctx.closePath(); FS("#fff");
    clip(()=>{ M(px,py); L(px+wr*.4,py+(base-py)*.3); L(px+wr,base); L(px,base); ctx.closePath(); },()=>pat(i%2?"hlines":"lines",px,py,px+wr,base,11)); clip(()=>{ M(px-wl,base); L(px-wl*.45,py+(base-py)*.35); L(px,py); L(px,base); ctx.closePath(); },()=>pat("stipple",px-wl,py,px,base,16)); W(3); B(); M(px-wl,base); L(px-wl*.45,py+(base-py)*.35); L(px,py); L(px+wr*.4,py+(base-py)*.3); L(px+wr,base); ctx.stroke(); });
   const hills=[]; for(let i=0;i<RI(5,7);i++)hills.push([R(-100,1100),R(760,1180),R(260,480)]); hills.sort((a,b)=>a[1]-b[1]);
   hills.forEach(([hx,hy,hr],i)=>{ W(3.2); B(); A(hx,hy+hr*.9,hr,Math.PI,TAU); ctx.closePath(); FS("#fff"); clip(()=>A(hx,hy+hr*.9,hr-3,Math.PI,TAU),()=>pat(PATS[(i*5+v)%PATS.length],hx-hr,hy-hr*.2,hx+hr,hy+hr*.9)); W(3.2); B(); A(hx,hy+hr*.9,hr,Math.PI,TAU); ctx.stroke(); });
   for(let i=0;i<3;i++){ const tx=R(120,880), ty=R(1180,1300); W(3); B(); M(tx,ty+120); L(tx,ty); ctx.stroke(); circ(tx,ty-40,R(40,60),"#fff"); W(1.6); B(); for(let a=0;a<TAU*3;a+=.25){ const rr=a/(TAU*3)*48; const px=tx+Math.cos(a)*rr, py=ty-40+Math.sin(a)*rr; a?L(px,py):M(px,py); } ctx.stroke(); } }); frame(30,0); }
 if(kind==="f"){ if(v%2)frame(36,24); const fl=[]; let tries=0; while(fl.length<RI(10,16)&&tries<400){ tries++; const r=R(55,v%2?150:190), x=R(60,940), y=R(80,1340); if(fl.every(f=>Math.hypot(f[0]-x,f[1]-y)>(f[2]+r)*.72))fl.push([x,y,r]); }
  W(2); for(let i=0;i<fl.length*3;i++){ const f=PICK(fl); leaf(f[0]+R(-f[2],f[2]),f[1]+R(-f[2],f[2]),R(0,TAU),R(80,180),R(22,40)); }
  for(let i=0;i<40;i++){ const x=R(50,950), y=R(60,1360); if(fl.every(f=>Math.hypot(f[0]-x,f[1]-y)>f[2]+20)){ W(1.4); circ(x,y,R(5,11),"#fff"); } }
  fl.sort((a,b)=>a[2]-b[2]).forEach(([x,y,r])=>{ W(2.2); flower(x,y,r,{n:RI(5,12),rot:R(0,1)}); if(r>110&&rnd()<.6){ W(1.4); flower(x,y,r*.42,{n:8,t:"round",layers:1}); } }); if(v%2)frame(36,24); }
 if(kind==="b"){ const cx=500, cy=v===1?640:700, S=v===1?1:.9;
  const wing=(sx,up)=>{ B(); if(up){ M(cx,cy-20*S); C(cx+sx*120*S,cy-380*S,cx+sx*470*S,cy-420*S,cx+sx*440*S,cy-170*S); C(cx+sx*420*S,cy-40*S,cx+sx*160*S,cy+10*S,cx,cy); } else { M(cx,cy+10*S); C(cx+sx*360*S,cy+20*S,cx+sx*420*S,cy+330*S,cx+sx*230*S,cy+420*S); C(cx+sx*120*S,cy+460*S,cx+sx*40*S,cy+250*S,cx,cy+60*S); } ctx.closePath(); };
  [1,-1].forEach(sx=>{ [false,true].forEach(up=>{ W(3.2); wing(sx,up); FS("#fff"); ctx.save(); wing(sx,up); ctx.clip();
   const t=up?(v===1?"scales":"wave"):(v===1?"dots":"zig"); pat(t,cx-480,cy-460,cx+480,cy+480,v===1?26:22); ctx.restore();
   const ox=cx+sx*(up?260:170)*S, oy=cy+(up?-200:220)*S; W(2.4); circ(ox,oy,(up?95:70)*S,"#fff"); flower(ox,oy,(up?88:62)*S,{n:up?10:8,t:"round"}); W(3.2); wing(sx,up); ctx.stroke();
   for(let j=0;j<7;j++){ const a=(up?-.9:.5)+j*.15; dot(cx+sx*Math.cos(a)*(up?420:350)*S*.9, cy+Math.sin(a)*(up?380:330)*S*.85, 5); } }); });
  W(3); B(); ctx.ellipse(cx*k,(cy+60*S)*k,22*S*k,190*S*k,0,0,TAU); FS("#fff"); for(let i=0;i<7;i++){ B(); M(cx-22*S,cy-90*S+i*40*S); Q(cx,cy-80*S+i*40*S,cx+22*S,cy-90*S+i*40*S); ctx.stroke(); } circ(cx,cy-150*S,30*S,"#fff");
  W(2.4); B(); M(cx-10,cy-175*S); C(cx-40,cy-260*S,cx-110,cy-320*S,cx-150,cy-330*S); M(cx+10,cy-175*S); C(cx+40,cy-260*S,cx+110,cy-320*S,cx+150,cy-330*S); ctx.stroke(); circ(cx-150,cy-330*S,12,"#fff"); circ(cx+150,cy-330*S,12,"#fff");
  for(let i=0;i<10;i++){ const x=PICK([R(60,250),R(750,940)]), y=PICK([R(70,200),R(1150,1350)]); W(1.8); flower(x,y,R(30,60),{n:RI(5,8)}); } }
 if(kind==="p"){ const fish=(x,y,s,dir)=>{ const d=dir||1, body=()=>{ M(x-200*s*d,y); C(x-120*s*d,y-150*s,x+150*s*d,y-150*s,x+220*s*d,y); C(x+150*s*d,y+150*s,x-120*s*d,y+150*s,x-200*s*d,y); ctx.closePath(); };
   W(3); B(); M(x-190*s*d,y); L(x-330*s*d,y-130*s); Q(x-290*s*d,y,x-330*s*d,y+130*s); ctx.closePath(); FS("#fff"); W(1.3); B(); for(let i=-4;i<=4;i++){ M(x-200*s*d,y); L(x-320*s*d,y+i*28*s); } ctx.stroke();
   W(3); B(); M(x-40*s*d,y-110*s); Q(x+20*s*d,y-210*s,x+110*s*d,y-115*s); ctx.closePath(); FS("#fff"); B(); M(x-30*s*d,y+110*s); Q(x+10*s*d,y+190*s,x+80*s*d,y+112*s); ctx.closePath(); FS("#fff");
   W(3.2); B(); body(); FS("#fff"); clip(()=>body(),()=>{ pat("scales",x-200*s,y-160*s,x+220*s,y+160*s,30*s); });
   W(3.2); B(); body(); ctx.stroke(); B(); M(x+110*s*d,y-110*s); Q(x+70*s*d,y,x+110*s*d,y+110*s); FS("#fff"); circ(x+150*s*d,y-25*s,22*s,"#fff"); dot(x+153*s*d,y-25*s,9*s); W(2); B(); M(x+190*s*d,y+30*s); Q(x+175*s*d,y+45*s,x+160*s*d,y+40*s); ctx.stroke(); };
  for(let i=0;i<26;i++){ W(1.6); const x=R(60,940), y=R(60,1100); circ(x,y,R(6,20),false); }
  if(v===1){ fish(520,600,1.45,1); } else { fish(330,380,.85,1); fish(640,720,1,-1); fish(360,1010,.8,1); }
  const wy=1150; for(let r=0;r<4;r++){ clip(()=>{ M(0,wy+r*60); for(let x=0;x<=1000;x+=10)L(x,wy+r*60+Math.sin(x/90+r)*25); L(1000,1414); L(0,1414); ctx.closePath(); },()=>pat(["wave","dots","scales","stipple","hlines","circles"][(r+v)%6],0,wy+r*60-30,1000,1414,18)); W(3); B(); M(0,wy+r*60); for(let x=0;x<=1000;x+=10)L(x,wy+r*60+Math.sin(x/90+r)*25); ctx.stroke(); }
  for(let i=0;i<5;i++){ const x=R(80,920); W(2.6); B(); M(x,1414); C(x-30,1300,x+40,1260,x,R(1080,1180)); ctx.stroke(); for(let j=0;j<5;j++)leaf(x,1380-j*50,(j%2?-.6:-2.5),R(40,70),12); } }
 if(kind==="l"){ const s=v===1?400:370, cx=500, cy=v===1?720:700; W(3.4); B(); heartPath(cx,cy,s); FS("#fff");
  clip(()=>heartPath(cx,cy,s),()=>{ const bands=8; for(let i=0;i<bands;i++){ const y0=cy-s*.9+i*s*2/bands; clip(()=>ctx.rect(0,(y0)*k,1000*k,(s*2/bands)*k),()=>pat(PATS[(i*3+v*5)%PATS.length],cx-s*1.3,y0,cx+s*1.3,y0+s*2/bands,20)); W(2.6); B(); M(cx-s*1.3,y0); L(cx+s*1.3,y0); ctx.stroke(); } });
  W(3.4); B(); heartPath(cx,cy,s); ctx.stroke(); B(); heartPath(cx,cy-s*.05,s*.42); FS("#fff"); flower(cx,cy+s*.05,s*.28,{n:8,t:"lobe"});
  for(let i=0;i<14;i++){ const x=R(70,930), y=PICK([R(60,190),R(1250,1350)]), hs=R(28,60); W(2.4); B(); heartPath(x,y,hs); FS("#fff"); W(1.3); B(); heartPath(x,y,hs*.55); ctx.stroke(); }
  for(let i=0;i<30;i++){ const x=R(40,960), y=R(40,1370); if(Math.abs(x-cx)>s*1.2||Math.abs(y-cy)>s*1.2)dot(x,y,3); } }
 if(kind==="g"){ const cx=500, cy=707, N=v===1?8:6; frame(40,0); let r=440; let lvl=0;
  while(r>40){ const n=N, rot=lvl%2?Math.PI/n:0; W(lvl%2?2:3); B(); for(let j=0;j<=n*2;j++){ const a=j/(n*2)*TAU+rot-Math.PI/2, rr=j%2?r*.62:r; const x=cx+Math.cos(a)*rr, y=cy+Math.sin(a)*rr; j?L(x,y):M(x,y); } ctx.closePath(); FS("#fff");
   W(1.2); B(); for(let j=0;j<n*2;j++){ const a=j/(n*2)*TAU+rot-Math.PI/2, rr=j%2?r*.62:r; M(cx,cy); L(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr); } ctx.stroke(); r*=.78; lvl++; }
  circ(cx,cy,32,"#fff"); dot(cx,cy,8);
  for(const [x,y] of [[160,170],[840,170],[160,1244],[840,1244]]){ W(2); B(); for(let j=0;j<=12;j++){ const a=j/12*TAU, rr=j%2?55:110; j?L(x+Math.cos(a)*rr,y+Math.sin(a)*rr):M(x+Math.cos(a)*rr,y+Math.sin(a)*rr); } ctx.closePath(); FS("#fff"); circ(x,y,30,"#fff"); } }
 if(kind==="e"){ const feather=(x0,y0,x1,y1,wd,pv)=>{ const dx=x1-x0, dy=y1-y0, len=Math.hypot(dx,dy), ux=dx/len, uy=dy/len, nx=-uy, ny=ux;
   const P=(t,s)=>[x0+dx*t+nx*s, y0+dy*t+ny*s];
   const shape=side=>{ M(...P(.12,0)); C(...P(.2,side*wd*1.1),...P(.75,side*wd*1.05),...P(1,0)); L(...P(.12,0)); };
   [1,-1].forEach(sd=>{ W(3); B(); shape(sd); FS("#fff"); ctx.save(); B(); shape(sd); ctx.clip();
    const segs=6; for(let i=0;i<segs;i++){ const t0=.12+i*.88/segs, t1=t0+.88/segs; W(2.2); B(); M(...P(t0,0)); C(...P(t0+.05,sd*wd*.6),...P(t1-.02,sd*wd*1.2),...P(t1+.05,sd*wd*1.5)); ctx.stroke();
     ctx.save(); B(); M(...P(t0,0)); C(...P(t0+.05,sd*wd*.6),...P(t1-.02,sd*wd*1.2),...P(t1+.05,sd*wd*1.5)); L(...P(t1+.2,sd*wd*1.5)); L(...P(t1,0)); ctx.closePath(); ctx.clip(); const pp=PATS[(i*3+pv)%PATS.length]; pat(pp,Math.min(x0,x1)-wd*1.6,Math.min(y0,y1)-wd*1.6,Math.max(x0,x1)+wd*1.6,Math.max(y0,y1)+wd*1.6,14); ctx.restore(); }
    ctx.restore(); W(3); B(); shape(sd); ctx.stroke(); });
   W(4); B(); M(...P(-.08,0)); L(...P(1,0)); ctx.stroke(); };
  if(v===1){ feather(250,1300,720,140,160,1); } else { feather(200,1280,620,170,130,2); feather(780,1300,520,260,110,5); }
  for(let i=0;i<24;i++){ const x=R(60,940), y=R(60,1360); W(1.4); circ(x,y,R(4,10),false); } }
 ctx.restore(); }
// สมุดแบบหน้า: เทมเพลท col* วาดผ่านลำดับ inkTplDraw → inkTplDraw2 → inkColDraw
// กระดานกว้าง: แปลงเป็นรูปแล้ววางเป็นรูปล็อกกลางจอ
function inkColImg(key,scale){ const s=scale||1.4, c=document.createElement("canvas"); c.width=Math.round(INK_W*s); c.height=Math.round(INK_H*s); const x=c.getContext("2d"); x.fillStyle="#fff"; x.fillRect(0,0,c.width,c.height);
 if(key==="a4blank"){ x.strokeStyle="#c9d1d8"; x.lineWidth=2*s; x.strokeRect(1,1,c.width-2,c.height-2); } else inkColDraw(x,key,s);
 let q=.9, u=c.toDataURL("image/jpeg",q); while(u.length>740000&&q>.5){ q-=.1; u=c.toDataURL("image/jpeg",q); } c.width=c.height=1; return u; }
async function inkBoardAddSheet(key,title){ if(!ink.note||!ink.board)return; inkStatus("กำลังวางหน้า…","busy");
 try{ const src=inkColImg(key), id="i"+Date.now().toString(36)+Math.random().toString(36).slice(2,6); await inkImgSet(id,src); inkImgDirty.add(id);
  const st=el("ink-stage"), w=900, h=w*INK_H/INK_W, cx=ink.vx+st.clientWidth/ink.z/2, cy=ink.vy+st.clientHeight/ink.z/2, x0=cx-w/2, y0=cy-h/2;
  const s={t:"i",id,c:"#000",w:0,lk:1,pdf:String(title||"หน้า").slice(0,60),p:[+x0.toFixed(1),+y0.toFixed(1),0,+(x0+w).toFixed(1),+(y0+h).toFixed(1),0]};
  const pg=inkPage(); ink.undo.push({p:ink.cur,s:pg.strokes}); if(ink.undo.length>80)ink.undo.shift(); ink.redo=[]; pg.strokes=[...pg.strokes,s]; pg.dirty=true; try{ inkUndoState(); }catch(e){}
  const fz=Math.min(st.clientWidth/(w+80),st.clientHeight/(h+80)); if(fz<ink.z){ ink.z=Math.max(.05,fz); ink.vx=cx-st.clientWidth/ink.z/2; ink.vy=cy-st.clientHeight/ink.z/2; }
  inkApply(); inkRedraw(); inkDirty(); inkStatus("วางแล้ว — ล็อกไว้ เขียน/ระบายทับได้เลย","ok"); }
 catch(e){ inkStatus("",""); tell("<b>วางหน้าไม่สำเร็จ</b><div style=\"font-size:13px;margin-top:8px\">"+esc(e.message||e)+"</div>"); } }
// แกลเลอรี: เพิ่มกลุ่ม “ระบายสี” · โหมดกระดาน = หน้าเปล่า A4 + ระบายสี
{ const _p=inkGalleryPaint; inkGalleryPaint=function(){ const r=_p.apply(this,arguments); try{ const body=el("tg-body"), sel=inkG.sel;
  const card=(k,n,d,img)=>`<button type="button" class="tg-c${sel===k?" on":""}" data-tg="${k}">${img?`<img src="${img}" alt="" loading="lazy">`:""}<b>${esc(n)}</b><small>${esc(d||"")}</small></button>`;
  const cols=colGal().map(t=>card(t.k,t.n,t.d,inkTplPreview(t.k))).join("");
  if(inkG.mode==="board"){ body.innerHTML=`<div class="tg-sec">หน้าเปล่า</div><div class="tg-grid">${card("a4blank","หน้าเปล่า A4","กรอบกระดาษขาว ขนาด A4",inkTplPreview("blank"))}</div><div class="tg-sec">ระบายสี · ${COL_N} แบบ</div><div class="tg-grid">${cols}</div>`;
   el("tg-ok").textContent="วางลงกระดาน"; el("tg-h").textContent="เพิ่มหน้าลงกระดานกว้าง"; return r; }
  const opt=body.querySelector(".tg-opt"), sec=document.createElement("div"); sec.innerHTML=`<div class="tg-sec">ระบายสี · ${COL_N} แบบ</div><div class="tg-grid">${cols}</div>`;
  [...sec.childNodes].forEach(n=>body.insertBefore(n,opt||null)); }catch(e){ console.error(e); } return r; }; }
(function(){ const ok=el("tg-ok"); if(!ok)return; ok.addEventListener("click",e=>{ if(inkG.mode!=="board")return; e.stopImmediatePropagation(); e.preventDefault(); const sel=inkG.sel; el("inktpl").close();
 if(sel==="a4blank")inkBoardAddSheet("a4blank","หน้าเปล่า A4"); else if(/^(col\d+|cn\d+)$/.test(sel))inkBoardAddSheet(sel,INK_TPLN(sel)); },true); })();
function inkBoardGallery(){ inkG.mode="board"; inkG.sel="col1"; inkGalleryPaint(); el("inktpl").showModal(); }
{ const _m=inkTplMenu; inkTplMenu=function(a){ const r=_m.apply(this,arguments); try{ if(!ink.board)return r; const p=el("ink-pop"); if(!p||p.hidden)return r;
  const box=document.createElement("div"); box.innerHTML=`<div class="ink-ph">เพิ่มหน้าลงกระดาน</div><div class="ink-row"><button type="button" class="ink-opt" data-icsheet="a4blank">📄 หน้าเปล่า A4</button><button type="button" class="ink-opt" data-icsheet="gal">🎨 หน้าระบายสี (${COL_N} แบบ)…</button></div>`;
  p.insertBefore(box,p.firstChild); box.addEventListener("click",e=>{ const b=e.target.closest("[data-icsheet]"); if(!b)return; e.stopPropagation(); inkClosePop();
   if(b.dataset.icsheet==="a4blank")inkBoardAddSheet("a4blank","หน้าเปล่า A4"); else inkBoardGallery(); }); }catch(e){ console.error(e); } return r; }; }

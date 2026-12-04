// ===== สอนวาดภาพ: 28 บท จากเริ่มต้นถึงมืออาชีพ (v14.14.81) =====
// แต่ละบท = 1 หน้าสมุด: ชื่อบท · ระดับ · ขั้นตอน/เคล็ดลับ · ตัวอย่าง · เส้นประให้วาดตาม (สีเทาอ่อน) · กรอบฝึกเอง
// วาดด้วยโค้ดบนหน้า 1000×1414 (ใช้เป็นพื้นหลังหน้า — เขียนทับ/ลบได้โดยไม่ลบบทเรียน)
const LES_LV=["","ระดับ 1 · เริ่มต้น","ระดับ 2 · รูปทรง & มิติ","ระดับ 3 · แสงเงา","ระดับ 4 · วาดสิ่งของ","ระดับ 5 · คน & สัตว์","ระดับ 6 · มืออาชีพ"];
const LES=[
 [1,"ลากเส้นตรงให้มั่นคง",["จับปากกาเบา ๆ ห่างปลาย 2–3 ซม. วางมือให้ผ่อนคลาย","ลากจาก “ไหล่/ศอก” ไม่ใช่ข้อมือ — เส้นจะตรงและยาวขึ้น","มองจุดปลายทางก่อนลาก แล้วลากครั้งเดียวด้วยความเร็วคงที่ ไม่ย้อนเส้น","วาดทับเส้นประ แล้วฝึกเองในกรอบด้านล่าง"]],
 [1,"เส้นโค้ง วงกลม ก้นหอย",["วงกลม: ลากวนในอากาศ 2–3 รอบก่อนแตะกระดาษ (ghosting)","ใช้แขนทั้งแขนหมุน ไม่บิดข้อมือ","ก้นหอย: เริ่มจากกลางหมุนออก ระยะห่างเท่า ๆ กัน","วาดทับเส้นประ แล้วฝึกวงกลมเองรอบจุดกลาง"]],
 [1,"รูปทรงพื้นฐาน",["ทุกภาพเริ่มจาก สี่เหลี่ยม สามเหลี่ยม วงกลม วงรี","วาดเบา ๆ ก่อน แล้วค่อยลงเส้นจริงทับ","ตรวจสัดส่วน: ความกว้าง : ความสูง","วาดตามเส้นประ แล้ววาดเองในช่องว่างข้างกัน"]],
 [1,"น้ำหนักเส้น หนา–บาง",["กดหนักตอนเริ่ม แล้วผ่อนแรงตอนท้าย → เส้นเรียวสวย","เส้นหนา = ใกล้/อยู่ในเงา · เส้นบาง = ไกล/ถูกแสง","ฝึกเส้นเรียวทั้ง 2 ด้าน (บาง–หนา–บาง)","ลากตามตัวอย่างให้เส้นเรียวต่อเนื่อง"]],
 [1,"ลายเส้นต่อเนื่อง",["คลื่น ซิกแซก ห่วง ก้นหอย = พื้นฐานของลวดลายทุกแบบ","รักษาระยะห่างและขนาดให้เท่ากันตลอดแถว","ลากช้าแต่ต่อเนื่อง ไม่ยกปากการะหว่างแถว","วาดตามเส้นประ แล้วต่อลายเองให้สุดบรรทัด"]],
 [2,"รูปทรง 3 มิติ",["กล่อง: สี่เหลี่ยมหน้า + เส้นลึกขนานกัน","ทรงกระบอก: วงรีบน–ล่างขนาดเท่ากัน","ทรงกลม/กรวย: เริ่มจากวงกลมหรือสามเหลี่ยม","วาดเส้นที่ซ่อนอยู่ (เส้นประ) ช่วยให้รูปทรงถูกต้อง"]],
 [2,"ทัศนียภาพ 1 จุด",["ลากเส้นขอบฟ้า (ระดับสายตา) แล้ววางจุดรวมสายตา 1 จุด","เส้นลึกทุกเส้นวิ่งเข้าหาจุดรวม","เส้นแนวนอน–แนวตั้งยังคงขนานกับกรอบ","ฝึก: วาดกล่อง 3 ใบในกรอบด้านล่าง"]],
 [2,"ทัศนียภาพ 2 จุด",["มีจุดรวมสายตา 2 จุดบนเส้นขอบฟ้า","เริ่มจากเส้นตั้งที่มุมใกล้ที่สุด","ด้านซ้ายวิ่งเข้าจุดซ้าย ด้านขวาวิ่งเข้าจุดขวา","ฝึก: วาดตึก/กล่องในกรอบด้านล่าง"]],
 [2,"สัดส่วนด้วยกรอบช่วย",["ครอบวัตถุด้วยกรอบสี่เหลี่ยมก่อน","แบ่งครึ่งกรอบ หาจุดกว้างสุด/แคบสุด","วาดเส้นกลางเพื่อให้สมมาตร","ฝึก: วาดแจกันในกรอบตาราง"]],
 [3,"ไล่น้ำหนัก 5 ระดับ",["ขาว → เทาอ่อน → เทากลาง → เทาเข้ม → ดำ","เพิ่มน้ำหนักด้วยการลงซ้ำหลายชั้น ไม่กดแรงครั้งเดียว","เทียบกับตัวอย่างทีละช่อง","ฝึกทั้งแบบช่องและแบบไล่ต่อเนื่อง"]],
 [3,"Hatching เส้นขนาน",["เส้นสั้นขนานกันไปทางเดียว","ชิดกัน = เข้ม · ห่างกัน = อ่อน","ลากเร็ว ปลายเส้นเรียว","ฝึกทำ 4 ระดับในกรอบว่าง"]],
 [3,"Cross-hatching เส้นไขว้",["ชั้นที่ 1 เส้นขนาน → ชั้น 2 ไขว้ 45° → ชั้น 3 แนวตั้ง","ยิ่งหลายชั้นยิ่งเข้ม","คุมทิศเส้นแต่ละชั้นให้สม่ำเสมอ","ฝึกไล่จากอ่อนไปเข้มในกรอบ"]],
 [3,"Stippling จุด",["ใช้จุดเล็ก ๆ แทนเส้น","จุดถี่ = เข้ม · จุดห่าง = อ่อน","จิ้มปากกาตรง ๆ ไม่ลากหาง","ฝึกทำทรงกลมด้วยจุด"]],
 [3,"Scribble & เกลี่ยน้ำหนัก",["วนเส้นเล็ก ๆ ต่อเนื่องคล้ายขดลวด","วนแน่น = เข้ม · วนหลวม = อ่อน","ใช้ทำพื้นผิวขน หญ้า พุ่มไม้","ฝึกไล่น้ำหนักในกรอบ"]],
 [3,"แสงเงาบนทรงกลม",["กำหนดทิศแสงก่อนเสมอ (ลูกศร)","โซน: แสงจัด → ฮาล์ฟโทน → เงาแกน → แสงสะท้อน","เงาตกกระทบ เข้มสุดตรงจุดสัมผัสพื้น","ลงเงาตามโซนเส้นประในวงกลมฝึก"]],
 [4,"แอปเปิล 4 ขั้น",["1 วงกลม  2 ปรับรูปทรง + ร่องบน","3 ก้าน ใบ ไฮไลต์","4 แรเงาตามทิศแสง + เงาตกกระทบ","วาดตามทีละขั้นในกรอบใหญ่"]],
 [4,"แก้วกาแฟ",["วงรีปากแก้ว + วงรีก้นแก้ว (กว้างเท่ากัน)","เชื่อมด้านข้างให้ตรง","หูแก้ว: วงรีครึ่งวงซ้อน 2 เส้น","แรเงาด้านไกลแสง"]],
 [4,"ใบไม้ & ดอกไม้",["ใบไม้: เส้นกลาง → ขอบใบ → เส้นใบแตกแขนง","ดอกไม้: วงกลมกลาง → กลีบรอบวง","กลีบซ้อน 2 ชั้นให้ดูพลิ้ว","วาดตามขั้นตอนแล้ววาดช่อเองในกรอบ"]],
 [4,"ต้นไม้ & ภูมิทัศน์",["เส้นขอบฟ้า → ฉากหลัง (ภูเขา) → กลาง → หน้า","ของไกลเล็ก/จาง ของใกล้ใหญ่/ชัด","ต้นไม้: ลำต้น → ก้อนพุ่มใบ → แรเงาใต้พุ่ม","วาดวิวของตัวเองในกรอบ"]],
 [5,"สัดส่วนใบหน้า",["วงรีหน้า → เส้นกลางตั้ง/นอน","ตาอยู่กึ่งกลางความสูงศีรษะ","จมูก ≈ กึ่งกลางระหว่างตากับคาง · ปาก ≈ 1/3 จากจมูกถึงคาง","ระยะระหว่างตา = ความกว้างตา 1 ข้าง"]],
 [5,"ตา จมูก ปาก",["ตา: รูปอัลมอนด์ → ม่านตา → รูม่านตา + จุดแสง","จมูก: วงกลมปลายจมูก + ปีกจมูก 2 ข้าง","ปาก: เส้นกลางปากก่อน แล้วริมฝีปากบน–ล่าง","ฝึกแต่ละส่วนในช่องว่าง"]],
 [5,"หุ่นท่าทาง (Gesture)",["คนสูง ≈ 7.5 หัว","เริ่มจากเส้นแกนการเคลื่อนไหว 1 เส้น","ต่อด้วยวงรีอก–สะโพก และข้อต่อ","ฝึกท่าเดิน ยืน วิ่ง ในกรอบ"]],
 [5,"แมวจากวงกลม",["วงกลมหัว + วงรีลำตัว","หู 2 สามเหลี่ยม · หาง 1 เส้นโค้ง","ใส่ตา จมูก หนวด","ลงขนด้วยเส้นสั้นตามทิศขน"]],
 [6,"องค์ประกอบภาพ กฎสามส่วน",["แบ่งภาพ 3×3 วางจุดสนใจบนจุดตัด","เส้นขอบฟ้าอยู่ 1/3 บนหรือล่าง ไม่ใช่กลางภาพ","เว้นพื้นที่ว่างให้หายใจ","ร่างองค์ประกอบเล็ก ๆ (thumbnail) ก่อนวาดจริง"]],
 [6,"พื้นผิว Texture",["ไม้: เส้นลายไม้โค้งเลี่ยงตาไม้","ผ้า: รอยพับเริ่มจากจุดยึด","โลหะ: ไฮไลต์คม ตัดกับเงาเข้ม","หิน: ทรงเหลี่ยม + จุดและรอยแตก"]],
 [6,"สเก็ตช์ด่วน 30 วินาที",["ตั้งเวลา 30 วินาทีต่อกรอบ","จับท่าทาง/รูปทรงใหญ่ ไม่ใส่รายละเอียด","ใช้เส้นต่อเนื่อง ไม่ลบ","ทำครบ 6 กรอบ แล้วเทียบพัฒนาการ"]],
 [6,"Contour & Blind contour",["มองวัตถุ (เช่นมือตัวเอง) แล้วลากตามขอบช้า ๆ","Blind contour: ห้ามมองกระดาษเลย","ฝึกสายตา–มือให้สัมพันธ์กัน","ผลจะเบี้ยว — ไม่เป็นไร เป้าหมายคือการสังเกต"]],
 [6,"ตารางลอกแบบ (Grid method)",["แบ่งภาพต้นแบบเป็นตาราง","วาดตารางขนาดใหญ่กว่าในอัตราส่วนเดียวกัน","ลอกทีละช่อง ดูว่าเส้นตัดขอบช่องตรงไหน","ใช้ขยายภาพได้แม่นยำแบบมืออาชีพ"]]];
INK_TPLS.push(...LES.map((l,i)=>({k:"les"+(i+1),n:"บทที่ "+(i+1)+" · "+l[1],g:"สอนวาดภาพ",lv:l[0],d:LES_LV[l[0]],need:""})));
function inkLessonDraw(ctx,key,k){ const i=+String(key).slice(3), L=LES[i-1]; if(!L)return; const TAU=Math.PI*2;
 ctx.save(); ctx.lineJoin="round"; ctx.lineCap="round";
 const B=()=>ctx.beginPath(), M=(x,y)=>ctx.moveTo(x*k,y*k), Ln=(x,y)=>ctx.lineTo(x*k,y*k), Q=(a,b,x,y)=>ctx.quadraticCurveTo(a*k,b*k,x*k,y*k), C=(a,b,c,d,x,y)=>ctx.bezierCurveTo(a*k,b*k,c*k,d*k,x*k,y*k), A=(x,y,r,a0,a1,ccw)=>ctx.arc(x*k,y*k,Math.max(.1,r*k),a0==null?0:a0,a1==null?TAU:a1,!!ccw);
 const E=(x,y,rx,ry,rot)=>ctx.ellipse(x*k,y*k,Math.max(.1,rx*k),Math.max(.1,ry*k),rot||0,0,TAU);
 // สไตล์: G = เส้นประให้วาดตาม · S = ตัวอย่างเส้นจริง · F = กรอบฝึก
 const G=()=>{ ctx.strokeStyle="#aab4bd"; ctx.lineWidth=Math.max(.6,2*k); ctx.setLineDash([9*k,7*k]); }, S=(w)=>{ ctx.strokeStyle="#3b4248"; ctx.lineWidth=Math.max(.6,(w||2.4)*k); ctx.setLineDash([]); };
 const ST=()=>ctx.stroke();
 const T=(s,x,y,sz,o)=>{ o=o||{}; ctx.font=`${o.w||400} ${sz*k}px ${o.f||"Sarabun"}, "Noto Sans Thai", sans-serif`; ctx.fillStyle=o.c||"#33414a"; ctx.textAlign=o.a||"left"; ctx.textBaseline="middle"; ctx.fillText(String(s),x*k,y*k); };
 const F=(x,y,w,h,lab)=>{ ctx.setLineDash([]); ctx.strokeStyle="#c9d2d9"; ctx.lineWidth=Math.max(.6,1.6*k); B(); ctx.roundRect?ctx.roundRect(x*k,y*k,w*k,h*k,12*k):ctx.rect(x*k,y*k,w*k,h*k); ctx.stroke(); if(lab)T(lab,x+14,y+20,15,{c:"#8a96a0",w:600}); };
 const fillG=(g)=>{ ctx.fillStyle=`rgb(${g},${g},${g})`; ctx.fill(); };
 const shadeCircle=(x,y,r,lx,ly)=>{ const gr=ctx.createRadialGradient((x+lx*r*.45)*k,(y+ly*r*.45)*k,r*.08*k,x*k,y*k,r*k); gr.addColorStop(0,"#fafafa"); gr.addColorStop(.55,"#bdbdbd"); gr.addColorStop(.85,"#6e6e6e"); gr.addColorStop(1,"#9a9a9a"); B(); A(x,y,r); ctx.fillStyle=gr; ctx.fill(); };
 // ---------- หัวหน้า ----------
 T("✏️ สอนวาดภาพ · บทที่ "+i,50,52,17,{c:"#2f7a8c",w:600}); T(LES_LV[L[0]],950,52,16,{a:"right",c:"#8a96a0"});
 T(L[1],50,98,34,{w:600,f:"Mitr",c:"#2f7a8c"}); ctx.fillStyle="#2f7a8c"; ctx.fillRect(50*k,124*k,90*k,4*k);
 ctx.fillStyle="#eef6f8"; B(); ctx.roundRect?ctx.roundRect(50*k,140*k,900*k,(L[2].length*30+26)*k,14*k):ctx.rect(50*k,140*k,900*k,(L[2].length*30+26)*k); ctx.fill();
 L[2].forEach((s,j)=>{ T((j+1)+".",72,166+j*30,17,{w:700,c:"#2f7a8c"}); T(s,98,166+j*30,17); });
 const Y0=140+L[2].length*30+48;   // เริ่มพื้นที่เนื้อหา (~308)
 const leg=()=>{ T("เส้นประสีเทา = วาดตาม  ·  เส้นเข้ม = ตัวอย่าง  ·  กรอบว่าง = ฝึกเอง",500,1392,14,{a:"center",c:"#8a96a0"}); };
 const rowLines=(y,n,gap,x0,x1,fn)=>{ for(let j=0;j<n;j++){ const yy=y+j*gap; fn?fn(yy):(G(),B(),M(x0,yy),Ln(x1,yy),ST()); } };
 switch(i){
 case 1:{ T("แนวนอน",60,Y0+10,15,{c:"#8a96a0"}); S(); B(); M(60,Y0+40); Ln(940,Y0+40); ST(); rowLines(Y0+80,5,40,60,940);
  T("แนวตั้ง",60,Y0+300,15,{c:"#8a96a0"}); S(); B(); M(80,Y0+320); Ln(80,Y0+520); ST(); for(let x=130;x<=940;x+=45){ G(); B(); M(x,Y0+320); Ln(x,Y0+520); ST(); }
  T("แนวทแยง",60,Y0+560,15,{c:"#8a96a0"}); for(let x=60;x<=780;x+=60){ G(); B(); M(x,Y0+780); Ln(x+160,Y0+580); ST(); }
  F(50,Y0+820,900,1340-(Y0+820),"ฝึกเอง: ลากเส้นขนาน 10 เส้น ระยะเท่ากัน"); break; }
 case 2:{ const cy=Y0+170; [60,90,120,150].forEach((r,j)=>{ const x=130+j*240; if(j===0){ S(); B(); A(x,cy,r); ST(); } else { G(); B(); A(x,cy,r); ST(); } });
  G(); B(); for(let a=0;a<TAU*4;a+=.1){ const r=a/(TAU*4)*150, x=250+Math.cos(a)*r, y=Y0+520+Math.sin(a)*r; a?Ln(x,y):M(x,y); } ST();
  for(let j=0;j<4;j++){ G(); B(); M(480,Y0+400+j*70); Q(640,Y0+330+j*70,800,Y0+400+j*70); Q(870,Y0+440+j*70,940,Y0+400+j*70); ST(); }
  F(50,Y0+720,900,1340-(Y0+720),"ฝึกเอง: วงกลมรอบจุด"); for(let r=0;r<2;r++)for(let c=0;c<4;c++){ ctx.fillStyle="#c9d2d9"; B(); A(160+c*230,Y0+860+r*200,4); ctx.fill(); } break; }
 case 3:{ const w=200; const shapes=[(x,y)=>{ M(x,y); Ln(x+w,y); Ln(x+w,y+w*.8); Ln(x,y+w*.8); ctx.closePath(); },(x,y)=>{ M(x+w/2,y); Ln(x+w,y+w*.85); Ln(x,y+w*.85); ctx.closePath(); },(x,y)=>{ A(x+w/2,y+w*.42,w*.42); },(x,y)=>{ E(x+w/2,y+w*.42,w*.5,w*.28,0); }];
  shapes.forEach((f,j)=>{ const x=60+j*225, y=Y0+20; S(); B(); f(x,y); ST(); G(); B(); f(x,y+250); ST(); F(x-5,y+500,w+10,w,""); });
  T("ตัวอย่าง",60,Y0+8,14,{c:"#8a96a0"}); T("วาดตาม",60,Y0+258,14,{c:"#8a96a0"}); T("วาดเอง",60,Y0+508,14,{c:"#8a96a0"});
  F(50,Y0+760,900,1340-(Y0+760),"ฝึกเอง: รวมรูปทรงเป็นสิ่งของ เช่น บ้าน = สี่เหลี่ยม + สามเหลี่ยม"); break; }
 case 4:{ const taper=(x0,y0,x1,y1,w0,w1,w2)=>{ const dx=x1-x0, dy=y1-y0, L_=Math.hypot(dx,dy), nx=-dy/L_, ny=dx/L_; B(); const P=(t,w,s)=>[x0+dx*t+nx*w*s,y0+dy*t+ny*w*s];
   M(...P(0,w0,1)); Q(...P(.5,w1,1.2),...P(1,w2,1)); Ln(...P(1,w2,-1)); Q(...P(.5,w1,-1.2),...P(0,w0,-1)); ctx.closePath(); ctx.fillStyle="#3b4248"; ctx.fill(); };
  for(let j=0;j<4;j++){ taper(70,Y0+40+j*70,480,Y0+30+j*70,6-j,3.5-j*.6,.4); G(); B(); M(520,Y0+40+j*70); Ln(930,Y0+30+j*70); ST(); }
  for(let j=0;j<4;j++){ taper(70,Y0+360+j*70,480,Y0+350+j*70,.4,6-j,.4); G(); B(); M(520,Y0+360+j*70); Ln(930,Y0+350+j*70); ST(); }
  T("หนา → บาง",70,Y0+10,14,{c:"#8a96a0"}); T("บาง → หนา → บาง",70,Y0+330,14,{c:"#8a96a0"});
  F(50,Y0+660,900,1340-(Y0+660),"ฝึกเอง: วาดใบหญ้า/ขนนกด้วยเส้นเรียว"); break; }
 case 5:{ const rows=[(y,x0,x1)=>{ M(x0,y); for(let x=x0;x<x1;x+=60){ Q(x+15,y-30,x+30,y); Q(x+45,y+30,x+60,y); } },(y,x0,x1)=>{ M(x0,y); for(let x=x0,j=0;x<=x1;x+=30,j++)Ln(x,y+(j%2?-25:25)); },(y,x0,x1)=>{ M(x0,y); for(let x=x0;x<x1;x+=50){ C(x+40,y-50,x+60,y+10,x+30,y+10); C(x+10,y+10,x+30,y-30,x+50,y); } },(y,x0,x1)=>{ for(let x=x0+30;x<x1;x+=80){ for(let a=0;a<TAU*2.2;a+=.2){ const r=a/(TAU*2.2)*30; const px=x+Math.cos(a)*r, py=y+Math.sin(a)*r; a?Ln(px,py):M(px,py); } } }];
  rows.forEach((f,j)=>{ const y=Y0+50+j*230; S(); B(); f(y,60,330); ST(); G(); B(); f(y,360,940); ST(); G(); B(); f(y+90,60,940); ST(); });
  F(50,Y0+930,900,1340-(Y0+930),"ฝึกเอง: สร้างลายต่อเนื่องของตัวเอง"); break; }
 case 6:{ const cube=(x,y,s,g)=>{ (g?G:S)(); B(); M(x,y); Ln(x+s,y); Ln(x+s,y+s); Ln(x,y+s); ctx.closePath(); M(x,y); Ln(x+s*.45,y-s*.35); Ln(x+s*1.45,y-s*.35); Ln(x+s,y); M(x+s*1.45,y-s*.35); Ln(x+s*1.45,y+s*.65); Ln(x+s,y+s); ST(); };
  const cyl=(x,y,w,h,g)=>{ (g?G:S)(); B(); E(x,y,w,w*.3); ST(); (g?G:S)(); B(); M(x-w,y); Ln(x-w,y+h); ctx.ellipse((x)*k,(y+h)*k,w*k,w*.3*k,0,Math.PI,0,true); Ln(x+w,y); ST(); };
  cube(80,Y0+130,150,false); cube(80,Y0+430,150,true); cyl(470,Y0+90,90,190,false); cyl(470,Y0+390,90,190,true);
  S(); B(); A(800,Y0+170,95); ST(); S(1.4); B(); E(800,Y0+170,95,30); ST(); G(); B(); A(800,Y0+470,95); ST(); G(); B(); E(800,Y0+470,95,30); ST();
  F(50,Y0+700,900,1340-(Y0+700),"ฝึกเอง: กล่อง ทรงกระบอก ทรงกลม 3 มุมมอง"); break; }
 case 7:{ const hy=Y0+230, vx=500; S(1.4); B(); M(60,hy); Ln(940,hy); ST(); ctx.fillStyle="#d1495b"; B(); A(vx,hy,7); ctx.fill(); T("จุดรวมสายตา",vx+14,hy-18,14,{c:"#d1495b"}); T("เส้นขอบฟ้า",60,hy-18,14,{c:"#8a96a0"});
  [[140,hy+80,160,120],[700,hy+100,180,140],[400,hy-190,130,100]].forEach(([x,y,w,h],j)=>{ S(); B(); ctx.rect(x*k,y*k,w*k,h*k); ST(); G(); B(); [[x,y],[x+w,y],[x,y+h],[x+w,y+h]].forEach(([px,py])=>{ M(px,py); Ln(vx,hy); }); ST(); });
  const fy=Y0+560; F(50,fy,900,1340-fy,"ฝึกเอง: วาดกล่อง 3 ใบ เข้าหาจุดรวม"); S(1.2); B(); M(70,fy+260); Ln(930,fy+260); ST(); ctx.fillStyle="#d1495b"; B(); A(500,fy+260,6); ctx.fill(); break; }
 case 8:{ const hy=Y0+120, l=80, r=920; S(1.4); B(); M(60,hy); Ln(940,hy); ST(); ctx.fillStyle="#d1495b"; [l,r].forEach(x=>{ B(); A(x,hy,7); ctx.fill(); });
  const cx=500, top=Y0+60, bot=Y0+420; S(); B(); M(cx,top); Ln(cx,bot); ST(); G(); B(); [top,bot].forEach(y=>{ M(cx,y); Ln(l,hy); M(cx,y); Ln(r,hy); }); ST();
  S(); B(); M(cx,top); Ln(300,hy+(top-hy)*.6); M(cx,bot); Ln(300,hy+(bot-hy)*.6); M(cx,top); Ln(720,hy+(top-hy)*.55); M(cx,bot); Ln(720,hy+(bot-hy)*.55); M(300,hy+(top-hy)*.6); Ln(300,hy+(bot-hy)*.6); M(720,hy+(top-hy)*.55); Ln(720,hy+(bot-hy)*.55); ST();
  const fy=Y0+500; F(50,fy,900,1340-fy,"ฝึกเอง: ตึก 2 หลัง (ทัศนียภาพ 2 จุด)"); S(1.2); B(); M(70,fy+180); Ln(930,fy+180); ST(); ctx.fillStyle="#d1495b"; [80,920].forEach(x=>{ B(); A(x,fy+180,6); ctx.fill(); }); break; }
 case 9:{ const vase=(x,y,g)=>{ (g?G:S)(); B(); M(x-40,y); C(x-40,y+60,x-130,y+120,x-120,y+230); C(x-110,y+330,x-60,y+360,x,y+360); C(x+60,y+360,x+110,y+330,x+120,y+230); C(x+130,y+120,x+40,y+60,x+40,y); ctx.closePath(); ST(); };
  const grid=(x,y,w,h,n)=>{ ctx.strokeStyle="#dfe4e8"; ctx.lineWidth=Math.max(.5,1.2*k); ctx.setLineDash([]); B(); for(let j=0;j<=n;j++){ M(x+w*j/n,y); Ln(x+w*j/n,y+h); M(x,y+h*j/n); Ln(x+w,y+h*j/n); } ctx.stroke(); };
  grid(130,Y0+20,260,400,4); vase(260,Y0+40,false); S(1); B(); M(260,Y0+20); Ln(260,Y0+420); ST(); grid(600,Y0+20,260,400,4); vase(730,Y0+40,true);
  const fy=Y0+470; F(50,fy,900,1340-fy,"ฝึกเอง: วาดแจกันในตาราง (ช่องละเท่ากับตัวอย่าง)"); grid(320,fy+60,260,400,4); break; }
 case 10:{ const vals=[255,205,150,95,35]; const bw=170; vals.forEach((g,j)=>{ const x=70+j*bw; B(); ctx.rect(x*k,(Y0+20)*k,(bw-10)*k,120*k); fillG(g); S(1.6); ctx.stroke(); T(["ขาว","อ่อน","กลาง","เข้ม","ดำ"][j],x+(bw-10)/2,Y0+160,15,{a:"center",c:"#8a96a0"}); F(x,Y0+190,bw-10,120,""); });
  const gr=ctx.createLinearGradient(70*k,0,930*k,0); gr.addColorStop(0,"#fff"); gr.addColorStop(1,"#222"); B(); ctx.rect(70*k,(Y0+370)*k,860*k,80*k); ctx.fillStyle=gr; ctx.fill(); S(1.4); ctx.stroke(); F(70,Y0+470,860,80,""); T("ไล่ต่อเนื่อง: ตัวอย่าง ↑ · ฝึก ↓",70,Y0+350,14,{c:"#8a96a0"});
  F(50,Y0+590,900,1340-(Y0+590),"ฝึกเอง: แรเงาลูกบาศก์ 3 หน้า ใช้ 3 น้ำหนัก"); break; }
 case 11: case 12: case 13: case 14:{ const bw=200, y=Y0+30; for(let j=0;j<4;j++){ const x=70+j*215; ctx.save(); B(); ctx.rect(x*k,y*k,bw*k,170*k); ctx.clip(); S(1.3);
   const dens=[26,16,10,6][j];
   if(i===11){ B(); for(let t=-200;t<bw+200;t+=dens){ M(x+t,y+170); Ln(x+t+120,y); } ctx.stroke(); }
   if(i===12){ for(let l=0;l<=j;l++){ B(); for(let t=-200;t<bw+200;t+=14){ if(l===0){ M(x+t,y+170); Ln(x+t+120,y); } else if(l===1){ M(x+t,y); Ln(x+t+120,y+170); } else if(l===2){ M(x+t,y); Ln(x+t,y+170); } else { M(x,y+t*.85); Ln(x+bw,y+t*.85); } } ctx.stroke(); } }
   if(i===13){ const n=[120,320,700,1400][j]; let s=j*97+5; const rn=()=>((s=s*16807%2147483647)/2147483647); ctx.fillStyle="#3b4248"; for(let q=0;q<n;q++){ B(); A(x+rn()*bw,y+rn()*170,1.6); ctx.fill(); } }
   if(i===14){ B(); const loops=[60,140,260,420][j]; let s=j*31+7; const rn=()=>((s=s*16807%2147483647)/2147483647); let px=x+10,py=y+20; M(px,py); for(let q=0;q<loops;q++){ px=Math.min(x+bw-5,Math.max(x+5,px+(rn()-.45)*30)); py=y+15+((q*7)%150); Q(px+15,py-12,px+8,py+8); } ctx.stroke(); }
   ctx.restore(); S(1.6); B(); ctx.rect(x*k,y*k,bw*k,170*k); ctx.stroke(); F(x,y+200,bw,170,""); }
  T("ตัวอย่าง: อ่อน → เข้ม",70,Y0+14,14,{c:"#8a96a0"}); T("ฝึกในกรอบว่างให้ได้ 4 ระดับเหมือนกัน",70,Y0+414,14,{c:"#8a96a0"});
  const fy=Y0+440; F(50,fy,900,1340-fy,"ฝึกเอง: ลงเงาทรงกลมด้วยเทคนิคนี้"); G(); B(); A(500,fy+(1340-fy)/2+10,170); ST(); break; }
 case 15:{ shadeCircle(300,Y0+220,170,-.7,-.7); ctx.fillStyle="rgba(40,40,40,.55)"; B(); E(360,Y0+410,190,34); ctx.fill(); shadeCircle(300,Y0+220,170,-.7,-.7);
  S(2); B(); M(80,Y0+20); Ln(150,Y0+90); ST(); B(); M(150,Y0+90); Ln(128,Y0+86); M(150,Y0+90); Ln(146,Y0+68); ST(); T("ทิศแสง",60,Y0+8,14,{c:"#d1495b"});
  [["แสงจัด (Highlight)",230,Y0+150],["ฮาล์ฟโทน",330,Y0+230],["เงาแกน (Core)",400,Y0+300],["แสงสะท้อน",420,Y0+350],["เงาตกกระทบ",460,Y0+425]].forEach(([s,x,y])=>{ S(1); B(); M(x,y); Ln(560,y); ST(); T(s,570,y,15); });
  const fy=Y0+480; F(50,fy,900,1340-fy,"ฝึกเอง: แรเงาตามโซนเส้นประ"); const cx=500, cy=fy+330; G(); B(); A(cx,cy,190); ST(); G(); B(); A(cx-60,cy-60,40); ST(); G(); B(); A(cx+35,cy+35,150,-1.2,2.8); ST(); G(); B(); E(cx+60,cy+210,210,36); ST(); break; }
 case 16: case 17: case 18: case 19: case 23:{ const pw=205, py=Y0+20, ph=260; for(let j=0;j<4;j++){ const x=60+j*222; F(x,py,pw,ph,"ขั้นที่ "+(j+1)); const cx=x+pw/2, cy=py+ph/2+12; ctx.save(); lessonStep(i,j,cx,cy,.55,false); ctx.restore(); }
  const fy=py+ph+30; F(50,fy,900,1340-fy,"ฝึกเอง: วาดตามขั้นตอนด้วยขนาดใหญ่"); ctx.save(); lessonStep(i,0,500,fy+(1340-fy)/2+20,1.5,true); ctx.restore(); break; }
 case 20:{ const face=(cx,cy,s,g)=>{ (g?G:S)(); B(); E(cx,cy,120*s,160*s); ST(); G(); B(); M(cx,cy-160*s); Ln(cx,cy+160*s); M(cx-120*s,cy); Ln(cx+120*s,cy); M(cx-95*s,cy+60*s); Ln(cx+95*s,cy+60*s); M(cx-70*s,cy+105*s); Ln(cx+70*s,cy+105*s); ST();
   if(!g){ S(1.8); B(); E(cx-50*s,cy,22*s,11*s); ST(); B(); E(cx+50*s,cy,22*s,11*s); ST(); B(); M(cx-12*s,cy+58*s); Q(cx,cy+68*s,cx+12*s,cy+58*s); ST(); B(); M(cx-34*s,cy+105*s); Q(cx,cy+120*s,cx+34*s,cy+105*s); ST(); } };
  face(250,Y0+200,1,false); [["ตา ½ ความสูง",Y0+200],["จมูก",Y0+260],["ปาก",Y0+305]].forEach(([s,y])=>T(s,400,y,14,{c:"#8a96a0"})); face(720,Y0+200,1,true);
  const fy=Y0+400; F(50,fy,900,1340-fy,"ฝึกเอง: ใบหน้า 3 แบบ"); [200,500,800].forEach(x=>face(x,fy+190,.72,true)); [200,500,800].forEach(x=>{ G(); B(); E(x,fy+480,88,118); ST(); }); break; }
 case 21:{ const r=Y0+20, h=230; [["ตา",(x,y,g)=>{ (g?G:S)(); B(); M(x-80,y); Q(x,y-55,x+80,y); Q(x,y+45,x-80,y); ST(); (g?G:S)(); B(); A(x,y-4,30); ST(); if(!g){ B(); A(x,y-4,12); ctx.fillStyle="#3b4248"; ctx.fill(); ctx.fillStyle="#fff"; B(); A(x+8,y-12,5); ctx.fill(); } }],
   ["จมูก",(x,y,g)=>{ (g?G:S)(); B(); M(x-10,y-90); Q(x-15,y-20,x-30,y+10); ST(); (g?G:S)(); B(); A(x,y+12,18); ST(); (g?G:S)(); B(); M(x-38,y+20); Q(x-50,y+2,x-30,y+5); M(x+38,y+20); Q(x+50,y+2,x+30,y+5); ST(); }],
   ["ปาก",(x,y,g)=>{ (g?G:S)(); B(); M(x-80,y); Q(x-40,y-10,x,y); Q(x+40,y-10,x+80,y); ST(); (g?G:S)(); B(); M(x-80,y); Q(x-40,y-45,x-10,y-30); Q(x,y-25,x+10,y-30); Q(x+40,y-45,x+80,y); M(x-80,y); Q(x,y+55,x+80,y); ST(); }]].forEach(([n,f],j)=>{ const y=r+j*h+h/2; T(n,60,y-90,16,{w:600,c:"#2f7a8c"}); f(220,y,false); f(500,y,true); F(660,y-100,280,200,"วาดเอง"); });
  F(50,r+3*h+20,900,1340-(r+3*h+20),"ฝึกเอง: ประกอบเป็นใบหน้า"); break; }
 case 22:{ const fig=(x,y,s,g,pose)=>{ (g?G:S)(1.6); const hd=24*s; B(); A(x,y,hd); ST(); const neck=[x,y+hd], hip=[x+(pose===2?15:0)*s,y+hd+120*s];
   B(); M(...neck); Ln(...hip); ST(); (g?G:S)(1.6); B(); E(x,y+hd+45*s,32*s,40*s); ST(); B(); E(hip[0],hip[1],26*s,18*s); ST();
   const lim=(ax,ay,bx,by,cx_,cy_)=>{ B(); M(ax,ay); Ln(bx,by); Ln(cx_,cy_); ST(); B(); A(bx,by,4*s); ST(); };
   const P=pose; lim(x-30*s,y+hd+15*s,x-55*s,y+hd+(P===1?60:75)*s,x-(P===1?40:60)*s,y+hd+(P===1?110:140)*s); lim(x+30*s,y+hd+15*s,x+(P===2?70:55)*s,y+hd+(P===2?40:75)*s,x+(P===2?95:60)*s,y+hd+(P===2?0:140)*s);
   lim(hip[0]-12*s,hip[1],hip[0]-(P===1?40:20)*s,hip[1]+75*s,hip[0]-(P===1?55:22)*s,hip[1]+150*s); lim(hip[0]+12*s,hip[1],hip[0]+(P===1?35:22)*s,hip[1]+70*s,hip[0]+(P===1?70:24)*s,hip[1]+150*s); };
  fig(170,Y0+50,1.2,false,0); fig(430,Y0+50,1.2,false,1); fig(700,Y0+50,1.2,false,2);
  ctx.strokeStyle="#dfe4e8"; ctx.lineWidth=k; ctx.setLineDash([]); B(); for(let j=0;j<8;j++){ M(880,Y0+26+j*48); Ln(940,Y0+26+j*48); } ctx.stroke(); T("8 หัว",910,Y0+410,13,{a:"center",c:"#8a96a0"});
  const fy=Y0+440; F(50,fy,900,1340-fy,"ฝึกเอง: ยืน · เดิน · วิ่ง"); fig(220,fy+90,1.5,true,0); fig(500,fy+90,1.5,true,1); fig(780,fy+90,1.5,true,2); break; }
 case 24:{ const fr=(x,y,w,h,ex)=>{ S(1.6); B(); ctx.rect(x*k,y*k,w*k,h*k); ST(); ctx.strokeStyle="#d1495b"; ctx.lineWidth=Math.max(.5,1.2*k); ctx.setLineDash([6*k,6*k]); B(); for(let j=1;j<3;j++){ M(x+w*j/3,y); Ln(x+w*j/3,y+h); M(x,y+h*j/3); Ln(x+w,y+h*j/3); } ctx.stroke(); ctx.setLineDash([]);
   if(ex){ S(1.8); B(); M(x,y+h*2/3); Q(x+w*.3,y+h*.6,x+w*.55,y+h*.68); Q(x+w*.8,y+h*.74,x+w,y+h*.64); ST(); B(); M(x+w*2/3,y+h*2/3); Ln(x+w*2/3,y+h*.3); ST(); B(); A(x+w*2/3,y+h*.28,w*.07); ST(); B(); A(x+w*.2,y+h*.22,w*.05); ST(); } };
  fr(80,Y0+20,400,280,true); fr(520,Y0+20,400,280,false); T("ตัวอย่าง: ต้นไม้บนจุดตัด · ขอบฟ้าที่ ⅔",80,Y0+320,14,{c:"#8a96a0"});
  const fy=Y0+350; F(50,fy,900,1340-fy,"ฝึกเอง: ร่าง thumbnail 4 แบบ"); [[90,fy+60],[520,fy+60],[90,fy+380],[520,fy+380]].forEach(([x,y])=>fr(x,y,390,280,false)); break; }
 case 25:{ const bx=[[70,"ไม้"],[300,"ผ้า"],[530,"โลหะ"],[760,"หิน"]], y=Y0+30, w=200, h=230;
  bx.forEach(([x,n],j)=>{ T(n,x,y-12,15,{w:600,c:"#2f7a8c"}); ctx.save(); B(); ctx.rect(x*k,y*k,w*k,h*k); ctx.clip(); S(1.3);
   if(j===0){ B(); for(let q=0;q<14;q++){ M(x,y+q*17); C(x+60,y+q*17+(q>5&&q<9?30:0),x+140,y+q*17-(q>5&&q<9?30:0),x+w,y+q*17); } ctx.stroke(); B(); E(x+100,y+120,22,12); ctx.stroke(); }
   if(j===1){ B(); for(let q=0;q<5;q++){ M(x+20+q*40,y); Q(x+40+q*30,y+120,x+10+q*45,y+h); } ctx.stroke(); }
   if(j===2){ const g=ctx.createLinearGradient(x*k,0,(x+w)*k,0); g.addColorStop(0,"#555"); g.addColorStop(.35,"#f5f5f5"); g.addColorStop(.45,"#222"); g.addColorStop(.8,"#999"); g.addColorStop(1,"#444"); ctx.fillStyle=g; ctx.fillRect(x*k,y*k,w*k,h*k); }
   if(j===3){ B(); M(x+20,y+60); Ln(x+90,y+20); Ln(x+180,y+50); Ln(x+190,y+160); Ln(x+100,y+215); Ln(x+15,y+170); ctx.closePath(); ctx.stroke(); B(); M(x+90,y+20); Ln(x+110,y+100); Ln(x+190,y+160); M(x+110,y+100); Ln(x+100,y+215); ctx.stroke(); ctx.fillStyle="#3b4248"; for(let q=0;q<60;q++){ B(); A(x+30+((q*37)%150),y+40+((q*53)%150),1.4); ctx.fill(); } }
   ctx.restore(); S(1.6); B(); ctx.rect(x*k,y*k,w*k,h*k); ctx.stroke(); F(x,y+260,w,h,"วาดตาม"); });
  const fy=Y0+560; F(50,fy,900,1340-fy,"ฝึกเอง: วาดสิ่งของ 1 ชิ้น ใส่พื้นผิวให้เหมือนจริง"); break; }
 case 26:{ const w=420, h=300; for(let j=0;j<6;j++){ const x=70+(j%2)*440, y=Y0+10+Math.floor(j/2)*(h+30); F(x,y,w,h,"⏱ 30 วิ · ภาพที่ "+(j+1)); } break; }
 case 27:{ S(2); B(); const hx=260, hy=Y0+250; M(hx-90,hy+180); Ln(hx-90,hy+30); Q(hx-100,hy-40,hx-70,hy-60); Q(hx-45,hy-70,hx-45,hy-20); Ln(hx-40,hy-160); Q(hx-30,hy-190,hx-10,hy-160); Ln(hx-5,hy-40); Ln(hx+5,hy-185); Q(hx+20,hy-210,hx+38,hy-180); Ln(hx+35,hy-40); Ln(hx+60,hy-160); Q(hx+75,hy-180,hx+92,hy-152); Ln(hx+75,hy-20); Ln(hx+110,hy-110); Q(hx+128,hy-120,hx+135,hy-98); Ln(hx+100,hy+40); Q(hx+80,hy+110,hx+70,hy+180); ST();
  T("ตัวอย่าง contour มือ",hx,Y0+470,14,{a:"center",c:"#8a96a0"}); F(520,Y0+20,420,460,"Contour: มองและลากช้า ๆ");
  F(50,Y0+520,900,1340-(Y0+520),"Blind contour: ห้ามมองกระดาษ — ทำ 3 รอบ"); break; }
 case 28:{ const gs=(x,y,s,n,lab)=>{ ctx.strokeStyle="#c9d2d9"; ctx.lineWidth=Math.max(.5,1.2*k); ctx.setLineDash([]); B(); for(let j=0;j<=n;j++){ M(x+s*j,y); Ln(x+s*j,y+s*n); M(x,y+s*j); Ln(x+s*n,y+s*j); } ctx.stroke(); if(lab)for(let j=0;j<n;j++){ T(String.fromCharCode(65+j),x+s*j+s/2,y-12,12,{a:"center",c:"#8a96a0"}); T(String(j+1),x-14,y+s*j+s/2,12,{a:"center",c:"#8a96a0"}); } };
  gs(100,Y0+40,60,4,true); S(2); B(); const ox=100, oy=Y0+40, u=60; M(ox+u*.3,oy+u*3.6); Ln(ox+u*1.4,oy+u*1.2); Ln(ox+u*2.1,oy+u*2.2); Ln(ox+u*2.8,oy+u*.8); Ln(ox+u*3.8,oy+u*3.6); ST(); B(); A(ox+u*3.2,oy+u*.6,u*.35); ST(); B(); M(ox,oy+u*3.6); Q(ox+u*2,oy+u*3.2,ox+u*4,oy+u*3.7); ST();
  T("ต้นแบบ (4×4)",220,Y0+300,14,{a:"center",c:"#8a96a0"}); T("→ ขยาย 2.5 เท่า ลอกทีละช่อง",560,Y0+150,16,{c:"#2f7a8c",w:600});
  const fy=Y0+360; F(50,fy,900,1340-fy,""); gs(200,fy+60,150,4,true); break; }
 }
 leg(); ctx.restore();
 // ---------- ขั้นตอนวาดของบทวาดสิ่งของ ----------
 function lessonStep(li,step,cx,cy,s,guide){ const st=w=>guide?G():S(w);
  const upto=n=>guide?3:Math.min(step,3)>=n;   // กรอบฝึกใหญ่: แสดงเส้นประครบทุกขั้น
  if(li===16){ st(); B(); A(cx,cy,140*s); ST(); if(!guide&&step===0)return;
   if(upto(1)||step>=1){ st(); B(); M(cx,cy-110*s); C(cx-60*s,cy-170*s,cx-170*s,cy-90*s,cx-140*s,cy+30*s); C(cx-120*s,cy+150*s,cx-30*s,cy+160*s,cx,cy+130*s); C(cx+30*s,cy+160*s,cx+120*s,cy+150*s,cx+140*s,cy+30*s); C(cx+170*s,cy-90*s,cx+60*s,cy-170*s,cx,cy-110*s); ST(); }
   if(guide||step>=2){ st(); B(); M(cx,cy-110*s); Q(cx+5*s,cy-160*s,cx+20*s,cy-180*s); ST(); B(); M(cx+15*s,cy-150*s); Q(cx+80*s,cy-200*s,cx+110*s,cy-150*s); Q(cx+60*s,cy-130*s,cx+15*s,cy-150*s); ST(); B(); E(cx-60*s,cy-40*s,20*s,32*s,.4); ST(); }
   if(!guide&&step>=3){ ctx.save(); B(); A(cx,cy,140*s); ctx.clip(); S(1); B(); for(let t=-200;t<200;t+=7){ M(cx+40*s+t*s*.3,cy-60*s); Ln(cx+140*s+t*s*.3,cy+140*s); } ctx.stroke(); ctx.restore(); ctx.fillStyle="rgba(60,60,60,.35)"; B(); E(cx+30*s,cy+150*s,140*s,18*s); ctx.fill(); } }
  if(li===17){ st(); B(); E(cx,cy-90*s,90*s,25*s); ST(); if(!guide&&step===0){ G(); B(); E(cx,cy+90*s,90*s,25*s); ST(); return; }
   st(); B(); M(cx-90*s,cy-90*s); Ln(cx-80*s,cy+90*s); M(cx+90*s,cy-90*s); Ln(cx+80*s,cy+90*s); ST(); st(); B(); ctx.ellipse(cx*k,(cy+90*s)*k,80*s*k,22*s*k,0,0,Math.PI); ST();
   if(guide||step>=2){ st(); B(); ctx.ellipse((cx+105*s)*k,cy*k,40*s*k,55*s*k,0,-1.4,1.4); ST(); B(); ctx.ellipse((cx+102*s)*k,cy*k,24*s*k,36*s*k,0,-1.3,1.3); ST(); B(); M(cx-40*s,cy-140*s); Q(cx-20*s,cy-180*s,cx-40*s,cy-210*s); M(cx+10*s,cy-140*s); Q(cx+30*s,cy-180*s,cx+10*s,cy-215*s); ST(); }
   if(!guide&&step>=3){ ctx.save(); B(); M(cx+30*s,cy-90*s); Ln(cx+90*s,cy-90*s); Ln(cx+80*s,cy+90*s); Ln(cx+30*s,cy+110*s); ctx.closePath(); ctx.clip(); S(1); B(); for(let y=-100;y<130;y+=8){ M(cx+20*s,cy+y*s); Ln(cx+100*s,cy+(y+20)*s); } ctx.stroke(); ctx.restore(); } }
  if(li===18){ const lf=(x,y,a,len)=>{ const P=(t,w)=>[x+Math.cos(a)*len*t-Math.sin(a)*w,y+Math.sin(a)*len*t+Math.cos(a)*w]; st(); B(); M(...P(0,0)); Ln(...P(1,0)); ST(); if(!guide&&step===0)return; st(); B(); M(...P(0,0)); Q(...P(.4,len*.32),...P(1,0)); Q(...P(.4,-len*.32),...P(0,0)); ST(); if(guide||step>=2){ st(1.2); B(); for(let t=.2;t<.85;t+=.15){ M(...P(t,0)); Ln(...P(t+.15,len*.18)); M(...P(t,0)); Ln(...P(t+.15,-len*.18)); } ST(); } };
   lf(cx-120*s,cy+80*s,-.8,150*s); if(guide||step>=1){ st(); B(); A(cx+60*s,cy-30*s,25*s); ST(); } if(guide||step>=2){ for(let j=0;j<6;j++){ const a=j/6*TAU; st(); B(); E(cx+60*s+Math.cos(a)*60*s,cy-30*s+Math.sin(a)*60*s,38*s,24*s,a); ST(); } }
   if(!guide&&step>=3){ for(let j=0;j<6;j++){ const a=(j+.5)/6*TAU; S(1.4); B(); E(cx+60*s+Math.cos(a)*48*s,cy-30*s+Math.sin(a)*48*s,26*s,16*s,a); ST(); } S(2); B(); M(cx+40*s,cy+25*s); Q(cx+10*s,cy+120*s,cx-20*s,cy+170*s); ST(); } }
  if(li===19){ st(1.4); B(); M(cx-200*s,cy+20*s); Ln(cx+200*s,cy+20*s); ST(); if(!guide&&step===0)return;
   st(); B(); M(cx-200*s,cy+20*s); Ln(cx-110*s,cy-90*s); Ln(cx-40*s,cy-30*s); Ln(cx+40*s,cy-120*s); Ln(cx+200*s,cy+20*s); ST();
   if(guide||step>=2){ st(); B(); M(cx+100*s,cy+150*s); Ln(cx+100*s,cy+60*s); ST(); B(); A(cx+100*s,cy+20*s,50*s); ST(); B(); A(cx+70*s,cy+40*s,36*s); ST(); B(); A(cx+132*s,cy+42*s,34*s); ST(); }
   if(!guide&&step>=3){ S(1); B(); for(let x=-190;x<190;x+=16){ M(cx+x*s,cy+100*s+((x*7)%20)*s); Ln(cx+(x+6)*s,cy+86*s+((x*7)%20)*s); } ctx.stroke(); ctx.save(); B(); M(cx+40*s,cy-120*s); Ln(cx+200*s,cy+20*s); Ln(cx+40*s,cy+20*s); ctx.closePath(); ctx.clip(); B(); for(let t=-200;t<200;t+=9){ M(cx+t*s,cy-130*s); Ln(cx+(t+80)*s,cy+30*s); } ctx.stroke(); ctx.restore(); } }
  if(li===23){ st(); B(); A(cx-60*s,cy-60*s,55*s); ST(); st(); B(); E(cx+40*s,cy+50*s,110*s,70*s); ST(); if(!guide&&step===0)return;
   st(); B(); M(cx-105*s,cy-90*s); Ln(cx-95*s,cy-150*s); Ln(cx-60*s,cy-110*s); M(cx-15*s,cy-90*s); Ln(cx-25*s,cy-150*s); Ln(cx-60*s,cy-110*s); ST(); B(); M(cx+145*s,cy+40*s); C(cx+230*s,cy+20*s,cx+200*s,cy-110*s,cx+150*s,cy-120*s); ST();
   if(guide||step>=2){ st(); B(); E(cx-80*s,cy-65*s,8*s,11*s); ST(); B(); E(cx-40*s,cy-65*s,8*s,11*s); ST(); B(); M(cx-66*s,cy-40*s); Ln(cx-54*s,cy-40*s); Ln(cx-60*s,cy-33*s); ctx.closePath(); ST(); B(); M(cx-95*s,cy-35*s); Ln(cx-150*s,cy-45*s); M(cx-95*s,cy-28*s); Ln(cx-150*s,cy-22*s); M(cx-25*s,cy-35*s); Ln(cx+30*s,cy-45*s); M(cx-25*s,cy-28*s); Ln(cx+30*s,cy-22*s); ST(); }
   if(!guide&&step>=3){ S(1); B(); for(let a=.3;a<2.8;a+=.12){ const x=cx+40*s+Math.cos(a)*110*s, y=cy+50*s+Math.sin(a)*70*s; M(x,y); Ln(x+Math.cos(a)*10*s,y+Math.sin(a)*10*s); } ctx.stroke(); } } } }
// ---------- ปุ่ม “สอนวาดภาพ” → เลือกบท → สร้างสมุดฝึก ----------
{ const _p=inkGalleryPaint; inkGalleryPaint=function(){ const r=_p.apply(this,arguments); try{ if(inkG.mode==="board")return r; if(inkG.mode!=="lesson"&&inkG.mode!=="color"){ // โหมดปกติ: เพิ่มกลุ่มสอนวาดภาพท้ายแกลเลอรี
    const body=el("tg-body"), sel=inkG.sel, opt=body.querySelector(".tg-opt"), sec=document.createElement("div");
    sec.innerHTML=`<div class="tg-sec">สอนวาดภาพ · ${LES.length} บท</div><div class="tg-grid">${INK_TPLS.filter(t=>t.g==="สอนวาดภาพ").map(t=>`<button type="button" class="tg-c${sel===t.k?" on":""}" data-tg="${t.k}"><img src="${inkTplPreview(t.k)}" alt="" loading="lazy"><b>${esc(t.n)}</b><small>${esc(t.d)}</small></button>`).join("")}</div>`;
    [...sec.childNodes].forEach(n=>body.insertBefore(n,opt||null)); return r; }
   const body=el("tg-body"), sel=inkG.sel, card=t=>`<button type="button" class="tg-c${sel===t.k?" on":""}" data-tg="${t.k}"><img src="${inkTplPreview(t.k)}" alt="" loading="lazy"><b>${esc(t.n)}</b><small>${esc(t.d||"")}</small></button>`;
   if(inkG.mode==="color"){ body.innerHTML=`<div class="tg-sec">หน้าระบายสี · ${COL_DEFS.length} แบบ — เลือกแล้วใช้เครื่องมือ 🪣 ถังสี / ปากกา / ไฮไลต์ ระบายได้เลย</div><div class="tg-grid">${INK_TPLS.filter(t=>t.g==="ระบายสี").map(card).join("")}</div>`; el("tg-h").textContent="ระบายสี — เลือกภาพ"; el("tg-ok").textContent="เริ่มระบายสี"; return r; }
   let h=`<div class="tg-sec">หลักสูตรเต็ม</div><div class="tg-grid"><button type="button" class="tg-c${sel==="lesall"?" on":""}" data-tg="lesall"><span class="tg-board">📚</span><b>สมุดฝึกวาดครบ ${LES.length} บท</b><small>ระดับ 1–6 · เริ่มต้นถึงมืออาชีพ</small></button></div>`;
   for(let lv=1;lv<=6;lv++)h+=`<div class="tg-sec">${LES_LV[lv]}</div><div class="tg-grid">${INK_TPLS.filter(t=>t.g==="สอนวาดภาพ"&&t.lv===lv).map(card).join("")}</div>`;
   body.innerHTML=h; el("tg-h").textContent="สอนวาดภาพ — เลือกบทเรียน"; el("tg-ok").textContent=sel==="lesall"?"สร้างสมุดฝึกครบทุกบท":"เริ่มบทนี้"; }catch(e){ console.error(e); } return r; }; }
(function(){ const ok=el("tg-ok"); if(!ok)return; ok.addEventListener("click",e=>{ const m=inkG.mode; if(m!=="lesson"&&m!=="color")return; e.stopImmediatePropagation(); e.preventDefault(); const sel=inkG.sel; el("inktpl").close();
 if(m==="color"){ if(/^col\d+$/.test(sel))inkNew({mode:"page",tpl:"blank",pages:[{k:sel}],title:"ระบายสี: "+INK_TPLN(sel)}); return; }
 if(sel==="lesall")inkNew({mode:"page",tpl:"blank",pages:LES.map((_,i)=>({k:"les"+(i+1)})),title:"สมุดฝึกวาดภาพ (ครบ "+LES.length+" บท)"});
 else if(/^les\d+$/.test(sel))inkNew({mode:"page",tpl:"blank",pages:[{k:sel}],title:"ฝึกวาด: "+INK_TPLN(sel)}); },true); })();
function inkLessonGallery(){ inkG.mode="lesson"; inkG.sel="lesall"; inkGalleryPaint(); el("inktpl").showModal(); }
function inkColorGallery(){ inkG.mode="color"; inkG.sel="col1"; inkGalleryPaint(); el("inktpl").showModal(); }

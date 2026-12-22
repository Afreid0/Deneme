'use strict';
function puff(k,col){return layer('puff'+k+col,256,256,()=>{for(let i=0;i<34;i++){const a=rnd(k*99+i)*6.28,r=Math.pow(rnd(k*77+i+3),.7)*72,x=128+Math.cos(a)*r,y=128+Math.sin(a)*r,q=26+rnd(i+k*5)*34;const g=c.createRadialGradient(x,y,0,x,y,q);const h=mix(col,rnd(i*3+k)>.5?'#ffffff':'#000000',.16*rnd(i+9));g.addColorStop(0,rgba(h,.22));g.addColorStop(1,rgba(h,0));c.fillStyle=g;c.fillRect(0,0,256,256)}})}
function sprite(im,x,y,s,a,rot=0){if(a<=.004||s<=0)return;c.save();c.globalAlpha*=clamp(a);c.translate(x,y);c.rotate(rot);c.drawImage(im,-s/2,-s/2,s,s);c.restore()}
function hill(seed,base,amp,col0,col1,ox){c.beginPath();c.moveTo(-500,1080);for(let x=-500;x<=2420;x+=10){const u=(x+ox)/1000;c.lineTo(x,base-amp*(.5+.5*Math.sin(u*2.1+seed))-amp*.45*Math.sin(u*4.7+seed*2)-amp*.16*nz(u*13+seed*7)-amp*.05*nz(u*45+seed))}c.lineTo(2420,1080);c.fill();}
const NOZ=[1262,612];
function stand(o){// cam: cx,cy,z  d: safak 0..1
 const d=o.d||0,b=o.burn||0,t=o.tb??-1,z=o.z,sh=o.shake||0;
 let cx=o.cx+nz(T*.3)*4/z,cy=o.cy+nz(T*.27+9)*3/z;if(sh){cx+=nz(T*31)*sh/z;cy+=nz(T*33+7)*sh/z}
 const lay=(f,fn)=>{c.save();const zz=1+(z-1)*f;c.translate(W/2,H/2);c.scale(zz,zz);c.translate(-(960+(cx-960)*f),-(540+(cy-540)*f));fn();c.restore()};
 const lc=(n,w)=>mix(n,w,d);
 lay(.12,()=>{const g=c.createLinearGradient(0,-150,0,790);g.addColorStop(0,lc('#060b16','#3d6187'));g.addColorStop(.45,lc('#0e1d33','#7f95ab'));g.addColorStop(.75,lc('#25304a','#d9a987'));g.addColorStop(.92,lc('#6a4350','#f7b672'));g.addColorStop(1,lc('#b0603f','#ffe0a6'));c.fillStyle=g;c.fillRect(-500,-300,3000,1500);
  A(1-d*1.3,()=>{for(let i=0;i<520;i++){const x=rnd(i)*2300-190,y=Math.pow(rnd(i+1000),1.25)*640-60,m=Math.pow(rnd(i+2000),6);c.globalAlpha=clamp((.25+.75*m)*(1-y/760)*(.8+.2*Math.sin(T*2.2*(1+rnd(i+5))+i))*(1-d));c.fillStyle=rnd(i+7)>.8?'#ffd9b8':'#dfeaff';const r=.8+m*2;c.beginPath();c.arc(x,y,r,0,7);c.fill()}});
  if(d>.25){glow(1430,745,620*d,'#fff0c0',.75*d);circ(1430,lerp(830,715,d),36,'#fffbe8')}
  for(let i=0;i<13;i++){const x=(rnd(i+60)*2600+T*3*(1+rnd(i)))%2700-400,y=430+rnd(i+70)*250;c.save();c.globalAlpha=lerp(.22,.55,d)*(.5+rnd(i));c.translate(x,y);c.scale(3.6,.28);c.drawImage(puff(i%4,lc('#7a4c5c','#ffd9b0')),-128,-128);c.restore()}});
 lay(.25,()=>{c.fillStyle=lc('#141f33','#8d8ea0');hill(1.3,752,95,0,0,0)});
 lay(.4,()=>{c.fillStyle=lc('#0f1828','#63677a');hill(4.1,772,62,0,0,300);const g=c.createLinearGradient(0,640,0,800);g.addColorStop(0,rgba(lc('#8a5148','#ffcf97'),0));g.addColorStop(1,rgba(lc('#8a5148','#ffcf97'),.33));c.fillStyle=g;c.fillRect(-500,640,3000,170)});
 lay(1,()=>{
  const g=c.createLinearGradient(0,765,0,1150);g.addColorStop(0,lc('#1b222c','#8d7a6c'));g.addColorStop(.25,lc('#131920','#5e5552'));g.addColorStop(1,lc('#05080c','#2a2829'));c.fillStyle=g;c.fillRect(-900,768,3800,700);
  for(let i=0;i<260;i++){const x=rnd(i+300)*3000-500,y=775+Math.pow(rnd(i+400),1.8)*330,s=(y-760)/60;c.fillStyle=rgba(rnd(i)>.5?lc('#2a333d','#a08c7a'):lc('#080c10','#3b3536'),.5);c.fillRect(x,y,s*9,s*1.3)}
  // beton zemin
  c.fillStyle=lc('#39424b','#a69a90');c.beginPath();c.moveTo(500,782);c.lineTo(1560,782);c.lineTo(1830,905);c.lineTo(300,905);c.fill();c.fillStyle=lc('#232a31','#6d6560');c.fillRect(300,905,1530,16);
  for(let i=1;i<6;i++){const u=i/6;line(lerp(500,1560,u),782,lerp(300,1830,u),905,lc('#262d34','#877c74'),2)}line(405,840,1690,840,lc('#262d34','#877c74'),2);
  // projektorler
  const mast=(x,y,dir)=>{line(x,y,x,310,lc('#1d262f','#3b3a40'),13);line(x-3,y,x-3,310,lc('#56646f','#c4a78c'),2.5);for(let k=0;k<5;k++)line(x-6,350+k*85,x+6,390+k*85,lc('#0c1218','#2b2a30'),3);box(x-46,268,92,46,4,lc('#1a222b','#34343b'));for(const q of[-23,23]){box(x+q-18,274,36,34,3,'#fff6df');A(1-d*.75,()=>glow(x+q,291,230,'#ffe9c0',.75))}
   A((1-d)*(1),()=>{c.save();c.globalCompositeOperation='lighter';const tx=x+dir*640,g=c.createLinearGradient(x,290,tx,800);g.addColorStop(0,'rgba(255,232,190,.30)');g.addColorStop(1,'rgba(255,232,190,.02)');c.fillStyle=g;c.beginPath();c.moveTo(x-20,300);c.lineTo(x+dir*230,840);c.lineTo(x+dir*980,840);c.lineTo(x+20,280);c.fill();c.restore()})};
  mast(330,800,1);mast(1700,795,-1);
  A(1-d,()=>{c.save();c.globalCompositeOperation='lighter';c.translate(950,845);c.scale(1,.13);glow(0,0,720,'#ffe2b0',.32);c.restore()});
  // golge
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(960,822,430,24,0,0,7);c.fill();
  // itki blogu
  const k0=lc('#6d7780','#c9b9a8'),k1=lc('#363e46','#7f736a');let q=c.createLinearGradient(560,0,740,0);q.addColorStop(0,k1);q.addColorStop(1,k0);c.fillStyle=q;c.beginPath();c.moveTo(610,500);c.lineTo(728,500);c.lineTo(740,822);c.lineTo(548,822);c.fill();c.fillStyle=lc('#8b959d','#e4d3bf');c.beginPath();c.moveTo(610,500);c.lineTo(728,500);c.lineTo(716,490);c.lineTo(622,490);c.fill();for(let i=0;i<4;i++)line(603-i*15,570+i*66,731+i*2,570+i*66,rgba('#000000',.16),2.5);
  c.save();c.beginPath();c.moveTo(552,800);c.lineTo(739,800);c.lineTo(740,822);c.lineTo(548,822);c.clip();for(let i=0;i<14;i++){c.fillStyle=i%2?'#15181b':'#d9a21b';c.beginPath();c.moveTo(530+i*18,822);c.lineTo(548+i*18,822);c.lineTo(562+i*18,798);c.lineTo(544+i*18,798);c.fill()}c.restore();
  txt('STAND 2',660,556,25,{f:DISP,w:800,c:rgba('#ffffff',.55),al:'center',ls:3});
  // celik sasi
  const st=lc('#2b353e','#57545a'),hi=lc('#71808b','#d8bb9c');const beam=(x1,y1,x2,y2,w)=>{line(x1,y1,x2,y2,st,w);const n=Math.hypot(x2-x1,y2-y1),ax=(y2-y1)/n*w*.36,ay=-(x2-x1)/n*w*.36;line(x1+ax,y1+ay,x2+ax,y2+ay,hi,Math.max(1.4,w*.13))};
  for(const x of[800,950,1100,1190]){beam(x,692,x,818,15)}for(const[a,e]of[[800,950],[950,1100]]){beam(a,812,e,698,7);beam(a,698,e,812,7)}beam(738,690,1215,690,20);beam(738,816,1215,816,14);
  // tank
  for(const x of[800,968])beam(x,430,x,690,10);q=c.createLinearGradient(0,402,0,492);q.addColorStop(0,lc('#eef3f6','#fff4e2'));q.addColorStop(.3,lc('#b9c4cc','#e6d2bd'));q.addColorStop(1,lc('#48545e','#7e736d'));box(768,402,235,88,44,q);line(815,403,815,489,rgba('#223344',.45),3);line(955,403,955,489,rgba('#223344',.45),3);txt('N',866,457,34,{f:DISP,w:800,c:'#243441',al:'center'});txt('2',879,463,20,{f:DISP,w:800,c:'#243441',al:'center'});txt('O',893,457,34,{f:DISP,w:800,c:'#243441',al:'center'});
  // boru + vana
  const pipe=(p,w)=>{c.save();c.lineJoin='round';c.strokeStyle=lc('#3a454e','#6c6260');c.lineWidth=w;ppath(p,1);c.stroke();c.strokeStyle=lc('#a9b6bf','#f0d8bd');c.lineWidth=w*.28;c.translate(-w*.18,-w*.18);ppath(p,1);c.stroke();c.restore()};
  pipe([[886,490],[886,536],[852,536],[852,612]],13);box(866,498,40,34,4,lc('#7d8a94','#c7b19c'),'#1a2128',2.5);const vo=o.valve??1;c.save();c.translate(886,515);c.rotate(lerp(Math.PI/2,0,vo));box(-6,-30,12,60,5,'#c3352c','#52110d',2);c.restore();circ(886,515,8,'#e8edf0','#1a2128',2);circ(920,508,5,vo>.5?'#3bff8a':'#ff4a3a');glow(920,508,26,vo>.5?'#3bff8a':'#ff4a3a',.8);
  // motor
  q=c.createLinearGradient(0,570,0,656);q.addColorStop(0,lc('#aab5bd','#fbe3c6'));q.addColorStop(.22,lc('#dfe6ea','#fff6e6'));q.addColorStop(.5,lc('#78848d','#a8968a'));q.addColorStop(1,lc('#20282f','#403a3b'));
  box(738,597,46,32,3,'#d5761a','#4a2606',2.5);for(const x of[748,772])circ(x,613,4,'#2a1704');box(784,602,26,22,2,lc('#8d99a2','#d6c1ab'),'#1a2128',2);
  c.fillStyle=q;c.fillRect(824,572,356,82);for(const x of[810,1164]){c.fillStyle=q;box(x,560,26,106,3,q,'#1a2128',2.5);for(let i=0;i<4;i++)circ(x+13,574+i*26,4,lc('#dfe6ea','#fff0db'),'#1a2128',1.5)}
  for(const x of[905,1090]){c.fillStyle='rgba(12,20,28,.55)';c.fillRect(x,572,9,82)}txt('HM-01',962,626,34,{f:DISP,w:800,c:'rgba(20,30,38,.72)',al:'center',ls:4});for(const x of[880,1120]){beam(x,654,x,690,16)}
  q=c.createLinearGradient(0,574,0,652);q.addColorStop(0,'#59606a');q.addColorStop(.3,'#8a929b');q.addColorStop(1,'#14181d');c.fillStyle=q;c.beginPath();c.moveTo(1190,582);c.lineTo(1214,598);c.lineTo(1262,580);c.lineTo(1262,645);c.lineTo(1214,627);c.lineTo(1190,643);c.closePath();c.fill();c.strokeStyle='#12161a';c.lineWidth=2.5;c.stroke();if(b>0){c.save();c.globalCompositeOperation='lighter';A(b,()=>glow(1256,612,40,'#ff6a1a',.35));c.restore()}
  // basinc sensoru + kablo
  box(1046,540,18,34,3,'#d9a21b','#3a2a05',2);circ(1055,536,9,lc('#c9d2d9','#fff'),'#1a2128',2);c.strokeStyle='#e8821c';c.lineWidth=4;c.beginPath();c.moveTo(1055,528);c.bezierCurveTo(1055,480,1020,520,1015,560);c.bezierCurveTo(1005,700,1010,730,940,740);c.bezierCurveTo(860,755,780,745,760,790);c.bezierCurveTo(740,850,480,862,-100,868);c.stroke();
  const wn=o.warn||0;if(wn){const f=Math.sin(T*22)>0?1:.35;circ(1055,536,6,'#ff3a2a');glow(1055,536,70*wn,'#ff3a2a',.9*f)}
  // kamera tripodu
  c.save();c.translate(1490,0);for(const q of[-34,0,34])line(0,730,q,838,lc('#0a0e12','#2c2a2d'),6);box(-34,694,64,38,4,lc('#11161b','#302d31'));box(-54,702,22,22,3,lc('#0a0e12','#222'));circ(20,703,3.4,'#ff3030');glow(20,703,16,'#ff3030',.8*(Math.sin(T*5)>-.2));c.restore();
  if(b>0)plume(b,o.rough||0,d);
  if(o.vent)for(let i=0;i<46;i++){const bt=i*.075,a=o.vent-bt;if(a<0||a>3.6)continue;const u=a/3.6;sprite(puff(i%6,lc('#aeb9c2','#fff3e4')),NOZ[0]+30+a*150*(.5+rnd(i))+20,NOZ[1]-a*a*16*(.4+rnd(i+4))+nz(i+a)*20,60+250*u,.55*(1-u)*clamp(a*8)*Math.exp(-bt*.45),i+a*.3)}
  if(o.smoke)for(let i=0;i<90;i++){const bt=i*.055,a=t-bt;if(a<0||a>7)continue;if(o.stop!=null&&bt>o.stop)break;const u=a/7,x=NOZ[0]+470+a*170*(.6+.6*rnd(i)),y=700-Math.pow(a,1.35)*34*(.4+rnd(i+20))+nz(i*3)*50;sprite(puff(i%6,b>.05?mix(lc('#5a4a48','#e9d3c0'),'#ffa45a',.55*Math.exp(-a*.9)):lc('#454a52','#e9d8c8')),x,y,150+520*u,.5*clamp(a*3)*(1-u),i+a*.12)}
 });
 lay(1.35,()=>{c.fillStyle=lc('#04070a','#1c1a1c');c.beginPath();c.moveTo(-900,1500);for(let x=-900;x<2900;x+=26)c.lineTo(x,1010-14*nz(x*.01)-rnd(x)*20);c.lineTo(2900,1500);c.fill();for(let i=0;i<150;i++){const x=i*26-900+rnd(i)*20,h=20+rnd(i+5)*52;c.strokeStyle=c.fillStyle;c.lineWidth=2.4;c.beginPath();c.moveTo(x,1016);c.quadraticCurveTo(x+4,1016-h*.6,x+(rnd(i+8)-.5)*34+nz(T*.8+i)*5,1016-h);c.stroke()}});
 if(b>0){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.32*b*(1+.12*nz(T*27));const s=o.z;glow(W/2+(NOZ[0]+150-cx)*s,H/2+(NOZ[1]-cy)*s,1000*s,'#ff7a22',.8);c.restore()}
}
function plume(b,r,d){const[x,y]=NOZ,fl=1+.05*nz(T*40)+.35*r*nz(T*23),Lg=(560+240*r)*b*fl,wd=(1+.9*r);c.save();c.globalCompositeOperation='lighter';
 c.save();c.translate(x+260,838);c.scale(1,.12);A(b,()=>glow(0,0,820,'#ff8a30',.75));c.restore();
 const cone=(l,w0,w1,col,a)=>{const g=c.createLinearGradient(x,0,x+l,0);g.addColorStop(0,rgba(col,a));g.addColorStop(.55,rgba(col,a*.55));g.addColorStop(1,rgba(col,0));c.fillStyle=g;c.beginPath();c.moveTo(x-4,y-w0);const N=26;for(let i=1;i<=N;i++){const u=i/N;c.lineTo(x+l*u,y-(lerp(w0,w1,Math.pow(u,.65))*(1-Math.pow(u,5)))*(1+.13*(1+r)*nz(u*9-T*26)))}for(let i=N;i>=0;i--){const u=i/N;c.lineTo(x+l*u,y+(lerp(w0,w1,Math.pow(u,.65))*(1-Math.pow(u,5)))*(1+.13*(1+r)*nz(u*9-T*26+40)))}c.fill()};
 cone(Lg*1.25,30,92*wd,'#e0400c',.40*b);cone(Lg,27,60*wd,'#ff7a1c',.60*b);cone(Lg*.74,23,31*wd,'#ffc04a',.75*b);cone(Lg*.5,17,13,'#fff3cc',.95*b);
 for(let i=0;i<6;i++){const sx=x+42+i*62*b*(1+.02*nz(T*30));c.save();c.translate(sx,y);c.scale(1.7,1);glow(0,0,(24-i*2.6)*(1+.15*nz(T*35+i)),'#fffbe6',.95*b*(1-i/7));c.restore()}
 for(let i=0;i<70;i++){const p=.55,ph=(T/p+rnd(i))%1,cy=Math.floor(T/p+rnd(i)),s=rnd(i*7+cy);const px=x+60+ph*(820+500*s),py=y+(s-.5)*2*ph*170+ph*ph*70;c.globalAlpha=b*(1-ph)*.9;line(px,py,px-18-20*s,py-(s-.5)*8,'#ffcf7a',1.2+2*s)}
 c.restore()}
function boom(t,d=0){// ekran koordinatinda patlama, merkez motor
 if(t<0)return;const x=1010,y=600;c.save();for(let i=0;i<80;i++){const a=rnd(i+500)*6.28,v=150+700*Math.pow(rnd(i+600),1.4),u=1-Math.exp(-t*3.2),px=x+Math.cos(a)*v*u*1.25,py=y+Math.sin(a)*v*u*.8-t*70;const hh=t<.6?mix('#ffd890','#ff7a1e',t/.6):mix('#ff7a1e','#8a3b1c',(t-.6)*2),dk=rnd(i+44)>.62;sprite(puff(i%6,mix(dk?mix(hh,'#6a2410',.8):hh,'#241a18',clamp((t-.45)*1.3*(.5+rnd(i))))),px,py,130+430*u*(.5+rnd(i+3)),.95*clamp(1.9-t),i+t)}
 c.globalCompositeOperation='lighter';glow(x,y,900*Math.exp(-t*2)+200,'#ff5a10',.45*clamp(1-t));for(let i=0;i<120;i++){const a=rnd(i+800)*6.28,v=700+1700*rnd(i+900),u=1-Math.exp(-t*2),u0=1-Math.exp(-Math.max(0,t-.05)*2),g=t*t*260;c.globalAlpha=clamp(1.5-t)*rnd(i+2);line(x+Math.cos(a)*v*u0,y+Math.sin(a)*v*u0*.75+g,x+Math.cos(a)*v*u,y+Math.sin(a)*v*u*.75+g,'#ffd08a',1.5+4*rnd(i))}c.restore();fade(clamp(1.15-t*5),'#fff8ea')}

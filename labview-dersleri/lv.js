'use strict';
// ---- LabVIEW cizim kiti ----
function plen(p){let s=0;for(let i=1;i<p.length;i++)s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return s}
function ppt(p,u){let d=plen(p)*clamp(u);for(let i=1;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(d<=l||i==p.length-1){const k=l?clamp(d/l):0;return[lerp(p[i-1][0],p[i][0],k),lerp(p[i-1][1],p[i][1],k)]}d-=l}return p[0]}
function ppath(p,u){c.beginPath();c.moveTo(...p[0]);let d=plen(p)*clamp(u);for(let i=1;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(d<=l){const k=l?d/l:0;c.lineTo(lerp(p[i-1][0],p[i][0],k),lerp(p[i-1][1],p[i][1],k));return}c.lineTo(...p[i]);d-=l}}
// ortogonal yol
const ow=(x1,y1,x2,y2,mx)=>y1==y2?[[x1,y1],[x2,y2]]:[[x1,y1],[mx??(x1+x2)/2,y1],[mx??(x1+x2)/2,y2],[x2,y2]];
function wire(p,ty,u=1,o={}){if(u<=.001)return;c.save();c.lineJoin='miter';c.lineCap='butt';const s=(o.s||1);if(o.a!=null)c.globalAlpha*=o.a;const st=(col,w,d)=>{c.strokeStyle=col;c.lineWidth=w*s;c.setLineDash(d||[]);ppath(p,u);c.stroke()};
 switch(ty){case'dbl':case'i32':st(COL[ty],3);break;case'bool':st(COL.bool,3.2,[4*s,2.4*s]);break;case'str':st(COL.str,3.4,[7*s,2*s]);break;
 case'arr':st(OR,8);st('#fff3e2',2.6);break;case'err':st('#6e5a0c',7.5);st('#e2c44a',4.2,[7*s,4*s]);break;case'clu':st('#a3155f',7.5);st('#ffc3e2',3,[5*s,4*s]);break;case'ref':st(RF,5);st('#bfe6e0',1.4);break;case'task':st('#7a35b0',5);st('#e6cff7',1.4);break;case'wfm':st('#8a5526',5);st('#f1d9bf',1.4);break;
 case'broken':st('#222',3,[6*s,5*s]);if(u>.98){const m=ppt(p,.5);line(m[0]-9*s,m[1]-9*s,m[0]+9*s,m[1]+9*s,RED,5*s);line(m[0]+9*s,m[1]-9*s,m[0]-9*s,m[1]+9*s,RED,5*s)}break}
 c.restore()}
function bead(p,u,ty,lab,o={}){if(u<=0||u>=1&&!o.hold)return;const[x,y]=ppt(p,u),col=COL[ty]||OR,s=o.s||1;c.save();glow(x,y,34*s,col,.55);circ(x,y,8.5*s,'#fff',col,4*s);if(lab!=null&&u>.13){c.globalAlpha*=clamp((u-.13)*9);if(o.b)c.translate(0,62*s);const w=tw(lab,19*s,{f:MONO,w:700})+16*s;box(x-w/2,y-45*s,w,28*s,5*s,col);txt(lab,x,y-30.5*s,19*s,{f:MONO,w:700,c:'#fff',al:'center',b:'middle'})}c.restore()}
function pop(x,y,a,f){if(a<=.001)return;c.save();c.globalAlpha*=clamp(a*1.6);c.translate(x,y);const s=lerp(.55,1,a);c.scale(s,s);c.translate(-x,-y);f();c.restore()}
function shadow(x,y,w,h,r=5){c.fillStyle='rgba(20,40,60,.10)';rr(x+2,y+5,w,h,r);c.fill();c.fillStyle='rgba(20,40,60,.07)';rr(x-2,y+9,w+4,h,r+2);c.fill()}
const TYL={dbl:'DBL',i32:'I32',bool:'TF',str:'abc',arr:'[DBL]',clu:'{ }',wfm:'~'};
// terminal: x,y = merkez; uclar x±40
function term(x,y,ty,dir,lab,a=1,o={}){if(ty=='arr'&&!o.t)o={...o,t:'DBL',arr:1};pop(x,y,a,()=>{const w=80,h=42,col=COL[ty];shadow(x-w/2,y-h/2,w,h,3);box(x-w/2,y-h/2,w,h,2,'#fff',col,dir=='in'?5:2.4);if(dir=='in')box(x-w/2+5,y-h/2+5,w-10,h-10,1,null,col,1.4);
 txt(o.t?(o.arr?'['+o.t+']':o.t):TYL[ty],x+(dir=='in'?-5:6),y+1,o.arr?16:19,{f:SANS,w:800,c:col,al:'center',b:'middle'});c.fillStyle=col;c.beginPath();if(dir=='in'){c.moveTo(x+w/2-12,y-6);c.lineTo(x+w/2-4,y);c.lineTo(x+w/2-12,y+6)}else{c.moveTo(x-w/2+3,y-6);c.lineTo(x-w/2+11,y);c.lineTo(x-w/2+3,y+6)}c.fill();
 if(lab)txt(lab,x-w/2,y-h/2-9,19,{w:600,c:'#22303c'});if(o.hot)A(o.hot,()=>{c.strokeStyle=col;c.lineWidth=3;rr(x-w/2-8,y-h/2-8,w+16,h+16,7);c.stroke()})})}
function cst(x,y,v,ty='dbl',a=1){pop(x,y,a,()=>{const w=Math.max(46,tw(v,19,{f:SANS,w:700})+18);box(x-w/2,y-16,w,32,1,'#fff',COL[ty],2.6);txt(v,x,y+1.5,19,{f:SANS,w:700,c:ty=='bool'?GR:INK,al:'center',b:'middle'})})}
// ucgen fonksiyon: girisler (x-32,y±16), cikis (x+34,y)
function fn(x,y,sym,a=1,hot=0,o={}){pop(x,y,a,()=>{if(hot>0)glow(x,y,95,OR,.55*hot);const tri=()=>{c.beginPath();c.moveTo(x-32,y-36);c.lineTo(x+34,y);c.lineTo(x-32,y+36);c.closePath()};c.save();c.translate(2,5);c.fillStyle='rgba(20,40,60,.13)';tri();c.fill();c.restore();tri();c.fillStyle=hot>0?mix('#fdf5c4','#ffd27a',hot):'#fdf5c4';c.fill();c.strokeStyle='#2a2a22';c.lineWidth=2.4;c.lineJoin='round';c.stroke();txt(sym,x-12,y+2,o.z||34,{w:700,al:'center',b:'middle',c:'#1c1c18'})})}
function structFrame(x,y,w,h,p,t,col){// p: 0..1 cizilme
 const per=[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]];c.save();c.lineJoin='round';c.lineWidth=t;c.strokeStyle=col;ppath(per,p);c.stroke();c.restore()}
function whileLoop(x,y,w,h,p=1,o={}){if(p<=0)return;A(p*2,()=>{c.fillStyle=`rgba(255,255,255,${.62*p})`;rr(x,y,w,h,12);c.fill();c.save();c.lineJoin='round';const per=[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]];c.strokeStyle='#5d6a75';c.lineWidth=13;ppath(per,p);c.stroke();c.strokeStyle='#aeb8c0';c.lineWidth=8;ppath(per,p);c.stroke();c.strokeStyle='#e8ecef';c.lineWidth=2.5;ppath(per,p);c.stroke();
  if(p>.9){c.fillStyle='#5d6a75';c.beginPath();c.moveTo(x+w-34,y+h+18);c.lineTo(x+w-34,y+h-16);c.lineTo(x+w-6,y+h+1);c.fill()}c.restore();
  if(o.lab)txt(o.lab,x+4,y-18,o.lz||22,{w:700,c:'#46535e'})});
 A((p-.8)*5,()=>{iter(x+44,y+h-42);stopT(x+w-48,y+h-42,o.stop)})}
function iter(x,y){box(x-19,y-19,38,38,2,'#fff',BL,3.4);txt('i',x,y+1,27,{f:'Georgia,serif',w:'italic 700',c:BL,al:'center',b:'middle'})}
function stopT(x,y,hot=0){if(hot)glow(x,y,75,RED,.6*hot);box(x-20,y-20,40,40,3,'#fff',GR,3.2);circ(x,y,10.5,RED,'#8c1015',2)}
function forLoop(x,y,w,h,p=1){A(p,()=>{for(let k=2;k>=0;k--){box(x+k*8,y+k*8-0,w,h,1,k?'#f3f5f6':'#fdfefe','#59656f',2.6)}box(x-2,y-2,44,40,1,'#fff',BL,3);txt('N',x+20,y+19,25,{w:800,c:BL,al:'center',b:'middle'});iter(x+36,y+h-36)})}
function caseS(x,y,w,h,lab,p=1,o={}){A(p,()=>{shadow(x,y,w,h,2);box(x,y,w,h,2,o.bg||'#fdfefe','#59656f',3);c.save();c.strokeStyle='#8d99a3';c.lineWidth=7;c.setLineDash([3,3]);c.strokeRect(x+5,y+5,w-10,h-10);c.restore();const sw=Math.max(170,tw(lab,21,{w:700})+86);box(x+w/2-sw/2,y-17,sw,34,2,'#fff','#59656f',2.4);txt(lab,x+w/2,y+1,21,{w:700,al:'center',b:'middle'});c.fillStyle=INK;for(const s of[-1,1]){const q=x+w/2+s*(sw/2-15);c.beginPath();c.moveTo(q+s*6,y);c.lineTo(q-s*5,y-8);c.lineTo(q-s*5,y+8);c.fill()}
 if(o.q!==0){const qy=o.qy||y+h/2;box(x-19,qy-19,38,38,2,o.qc||GR,'#063d1a',1.5);txt('?',x,qy+2,29,{w:800,c:'#fff',al:'center',b:'middle'})}})}
function sreg(x,y,dn,ty='dbl',a=1,hot=0){pop(x,y,a,()=>{const col=COL[ty];if(hot)glow(x,y,90,col,.6*hot);box(x-17,y-20,34,40,2,'#fff',col,3.4);c.fillStyle=col;c.beginPath();const s=dn?1:-1;c.moveTo(x-10,y-7*s);c.lineTo(x+10,y-7*s);c.lineTo(x,y+10*s);c.fill()})}
function tunnel(x,y,ty='dbl',auto=0,a=1){A(a,()=>{box(x-10,y-10,20,20,1,auto?'#fff':COL[ty],COL[ty],3);if(auto){txt('[ ]',x,y+1,14,{w:800,c:COL[ty],al:'center',b:'middle'})}})}
function node(x,y,w,h,ttl,a=1,o={}){pop(x+w/2,y+h/2,a,()=>{if(o.hot)glow(x+w/2,y+h/2,w*1.1,o.hc||OR,.5*o.hot);shadow(x,y,w,h,3);box(x,y,w,h,2,o.bg||'#fdf5c4','#2a2a22',2.4);if(ttl){c.fillStyle=o.band||'#2b3a48';c.fillRect(x+2,y+2,w-4,21);txt(ttl,x+w/2,y+13.5,o.tz||14.5,{w:800,c:'#fff',al:'center',b:'middle'})}c.save();c.translate(x+w/2,y+(ttl?23:0)+(h-(ttl?23:0))/2);if(o.ic)o.ic();c.restore();if(o.lab)txt(o.lab,x+w/2,y+h+25,19,{w:600,al:'center',c:'#22303c'})})}
const IC={
 chan(){line(-24,8,24,8,INK,2.5);c.strokeStyle=OR;c.lineWidth=3.5;c.beginPath();for(let i=-22;i<=22;i+=2)c.lineTo(i,-4-9*Math.sin(i/22*Math.PI));c.stroke();for(const q of[-16,0,16])line(q,8,q,17,INK,2.5)},
 clock(){circ(0,0,18,'#fff',INK,3);line(0,0,0,-12,INK,3);line(0,0,9,5,INK,3)},
 play(){c.fillStyle=GR;c.beginPath();c.moveTo(-12,-16);c.lineTo(17,0);c.lineTo(-12,16);c.fill();c.strokeStyle='#063d1a';c.lineWidth=2;c.stroke()},
 read(){c.strokeStyle=OR;c.lineWidth=3;c.beginPath();for(let i=-26;i<=6;i++)c.lineTo(i,-9*Math.sin(i/8));c.stroke();c.fillStyle=INK;c.beginPath();c.moveTo(8,-10);c.lineTo(26,0);c.lineTo(8,10);c.fill()},
 clear(){line(-12,-12,12,12,RED,6);line(12,-12,-12,12,RED,6)},
 enq(){for(let i=0;i<3;i++)box(-2+i*10,-11,8,22,1,'#cfe9e5',RF,2);line(-27,0,-8,0,INK,3);c.fillStyle=INK;c.beginPath();c.moveTo(-12,-7);c.lineTo(-3,0);c.lineTo(-12,7);c.fill()},
 deq(){for(let i=0;i<3;i++)box(-28+i*10,-11,8,22,1,'#cfe9e5',RF,2);line(5,0,22,0,INK,3);c.fillStyle=INK;c.beginPath();c.moveTo(19,-7);c.lineTo(28,0);c.lineTo(19,7);c.fill()},
 queue(){for(let i=0;i<5;i++)box(-27+i*11,-11,9,22,1,'#cfe9e5',RF,2)},
 file(){c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=2.5;c.beginPath();c.moveTo(-13,-19);c.lineTo(5,-19);c.lineTo(14,-10);c.lineTo(14,19);c.lineTo(-13,19);c.closePath();c.fill();c.stroke();for(let i=0;i<4;i++)line(-8,-5+i*6,9,-5+i*6,i%2?OR:BL,2.4)},
 wait(){c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.moveTo(-13,17);c.lineTo(-6,-17);c.lineTo(6,-17);c.lineTo(13,17);c.closePath();c.fillStyle='#fff';c.fill();c.stroke();const a=Math.sin(T*6)*.5;line(0,12,Math.sin(a)*26,12-Math.cos(a)*26,RED,3)},
 valve(open=1){c.fillStyle=open?GR:RED;c.strokeStyle=INK;c.lineWidth=2.4;for(const s of[-1,1]){c.beginPath();c.moveTo(0,4);c.lineTo(22*s,-9);c.lineTo(22*s,17);c.closePath();c.fill();c.stroke()}line(0,4,0,-13,INK,3);line(-10,-14,10,-14,INK,4)},
 max(){txt('max',0,1,22,{w:800,al:'center',b:'middle'})}};
function nodeC(x,y,ttl,ic,a,o={}){node(x-42,y-42,84,84,ttl,a,{ic,...o})}
function chartIcon(x,y,a=1,lab='Grafik'){pop(x,y,a,()=>{shadow(x-44,y-30,88,60);box(x-44,y-30,88,60,2,'#fff',OR,3);c.save();rr(x-40,y-26,80,52,1);c.clip();c.strokeStyle='#d6dde2';c.lineWidth=1;for(let i=-30;i<40;i+=14){line(x+i,y-26,x+i,y+26,'#dfe5e9',1);line(x-40,y+i*.7,x+40,y+i*.7,'#dfe5e9',1)}c.strokeStyle=OR;c.lineWidth=2.6;c.beginPath();for(let i=-40;i<=40;i+=2)c.lineTo(x+i,y+14-24*oC(clamp((i+34)/22))-3*Math.sin(i*.4));c.stroke();c.restore();txt(lab,x-44,y-39,19,{c:'#22303c'})})}
// arac cubugu
function toolbar(x,y,o={}){A(o.a??1,()=>{shadow(x,y,430,64,8);box(x,y,430,64,8,'#dfe4e8','#aab4bd',2);const b=(i,f,hot)=>{const q=x+44+i*68;box(q-25,y+9,50,46,6,hot?'#fff3b8':'#f4f6f8',hot?'#d8a800':'#b8c1c9',2);c.save();c.translate(q,y+32);f();c.restore()};
 b(0,()=>{const k=o.broken||0;if(k>.5){c.fillStyle='#8b949c';c.beginPath();c.moveTo(-17,-4);c.lineTo(-4,-4);c.lineTo(-8,1);c.lineTo(-3,6);c.lineTo(-17,6);c.fill();c.beginPath();c.moveTo(1,-6);c.lineTo(3,-15);c.lineTo(18,1);c.lineTo(3,17);c.lineTo(5,7);c.lineTo(-1,2);c.fill()}else{c.fillStyle=o.run?INK:'#fff';c.strokeStyle=INK;c.lineWidth=2.6;c.beginPath();c.moveTo(-17,-5);c.lineTo(1,-5);c.lineTo(1,-14);c.lineTo(18,1);c.lineTo(1,16);c.lineTo(1,7);c.lineTo(-17,7);c.closePath();c.fill();c.stroke()}},o.hot0);
 b(1,()=>{c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.arc(0,1,12,.5,5.6);c.stroke();c.fillStyle=INK;c.beginPath();c.moveTo(4,-14);c.lineTo(17,-8);c.lineTo(6,0);c.fill()});
 b(2,()=>{c.fillStyle=o.run?RED:'#b99';c.beginPath();for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;c.lineTo(15*Math.cos(a),15*Math.sin(a))}c.fill()});
 b(3,()=>{c.fillStyle=INK;c.fillRect(-10,-12,7,24);c.fillRect(3,-12,7,24)});
 b(4,()=>{const k=o.bulb||0;if(k)glow(0,-3,46,'#ffc400',.8*k);circ(0,-5,11,k>.5?'#ffd93b':'#fff',INK,2.6);box(-5,7,10,9,1,'#99a',INK,2);if(k>.3)for(let i=0;i<7;i++){const a=-Math.PI*(i/6);line(15*Math.cos(a),-5+15*Math.sin(a),21*Math.cos(a),-5+21*Math.sin(a),'#d89a00',2.6)}},(o.bulb||0)>.5);
 b(5,()=>{c.fillStyle=INK;box(-13,-9,26,20,2,'#fff',INK,2.4);line(-6,1,6,1,INK,3)})})}
function key(x,y,s,down=0,w=130){const d=down*9;box(x,y+12,w,112,16,'#9aa6b0');box(x,y+d,w,108,16,'#fbfcfd','#aeb8c0',2);txt(s,x+w/2,y+d+57,s.length>1?38:50,{w:700,al:'center',b:'middle'})}
// kavram etiketi: sol alt
function tag(id0,id1,en,tr,o={}){const a=P(id0,o.o0??.1,.6)*(1-PE(id1,o.o1??.2,.4));if(a<=0)return;const col=o.c||OR,x=o.x||96,y=o.y||958;c.save();const w=Math.max(tw(en,66,{f:DISP,w:800}),tw(tr,27,{w:500}))+62;c.globalAlpha=clamp(a*1.5);c.translate(-(1-a)*50,0);c.fillStyle=o.dark?'rgba(10,18,26,.72)':'rgba(250,252,253,.93)';rr(x-24,y-62,w,122,4);c.fill();c.fillStyle=col;c.fillRect(x-24,y-62,7,122);txt(en,x+6,y,66,{f:DISP,w:800,c:o.dark?'#fff':INK});txt(tr,x+7,y+37,27,{w:500,c:o.dark?'#b9c7d3':'#4a5a68'});c.restore()}
// ---- On panel ----
function gauge(x,y,r,v,max,lab,unit,lim,o={}){const a0=Math.PI*.78,a1=Math.PI*2.22,g=c.createRadialGradient(x,y-r*.4,r*.1,x,y,r*1.1);g.addColorStop(0,'#24333f');g.addColorStop(1,'#111b23');circ(x,y,r+9,'#3d4f5d');circ(x,y,r+3,'#0b1218');circ(x,y,r,g);
 for(let i=0;i<=max;i+=max/40){const mj=Math.abs(i/(max/8)-Math.round(i/(max/8)))<.01,a=lerp(a0,a1,i/max),k=lim&&i>=lim?'#ff5a4e':'#cfdbe4';line(x+Math.cos(a)*r*.93,y+Math.sin(a)*r*.93,x+Math.cos(a)*r*(mj?.8:.87),y+Math.sin(a)*r*(mj?.8:.87),k,mj?3.4:1.6);if(mj)txt(String(Math.round(i)),x+Math.cos(a)*r*.65,y+Math.sin(a)*r*.65,r*.13,{f:SANS,w:600,c:k,al:'center',b:'middle'})}
 if(lim){c.strokeStyle='#ff5a4e';c.lineWidth=r*.045;c.beginPath();c.arc(x,y,r*.955,lerp(a0,a1,lim/max),a1);c.stroke()}
 const a=lerp(a0,a1,clamp(v/max,0,1.03));line(x-Math.cos(a)*r*.16,y-Math.sin(a)*r*.16,x+Math.cos(a)*r*.82,y+Math.sin(a)*r*.82,'#ff8a1f',r*.034);circ(x,y,r*.075,'#dfe8ee');txt(lab,x,y+r*.42,r*.14,{w:600,c:'#a9bac7',al:'center'});txt(v.toFixed(o.d??0),x,y+r*.66,r*.23,{f:MONO,w:700,c:'#fff',al:'center'});txt(unit,x,y+r*.84,r*.12,{w:600,c:'#a9bac7',al:'center'})}
function led(x,y,r,onn,col,lab,o={}){if(onn)glow(x,y,r*3.4,col,.5);circ(x,y,r+5,'#4a5c6a');circ(x,y,r,onn?col:mix(col,'#101a22',.8));c.fillStyle=`rgba(255,255,255,${onn?.55:.14})`;c.beginPath();c.ellipse(x-r*.25,y-r*.4,r*.42,r*.24,-.5,0,7);c.fill();if(lab)txt(lab,x+r+20,y+1,o.z||27,{w:600,c:'#dbe6ee',b:'middle'})}
function chart(x,y,w,h,f,o={}){const max=o.max||80,sp=o.span||6;c.fillStyle='#0a1319';c.fillRect(x,y,w,h);for(let i=0;i<=4;i++){const yy=y+h-h*i/4;line(x,yy,x+w,yy,'#1d2e3a',1.5);txt(String(max/4*i),x-12,yy+1,o.tz||20,{f:SANS,w:500,c:'#8ba0b0',al:'right',b:'middle'})}for(let i=0;i<=sp;i++){line(x+w*i/sp,y,x+w*i/sp,y+h,'#1d2e3a',1.5);txt(i+' s',x+w*i/sp,y+h+28,o.tz||20,{f:SANS,w:500,c:'#8ba0b0',al:'center'})}
 if(o.lim){const yy=y+h-h*o.lim/max;line(x,yy,x+w,yy,'#ff5a4e',2.6,[12,8]);txt(o.limT||'sınır 55 bar',x+w-12,yy-12,o.tz||20,{w:700,c:'#ff7a70',al:'right'})}
 c.save();c.beginPath();c.rect(x,y-20,w,h+20);c.clip();c.strokeStyle=o.col||'#ff9a2e';c.lineWidth=o.lw||4;c.lineJoin='round';c.beginPath();const te=o.te??sp;let lx,ly,st=0;for(let q=0;q<=w;q+=2){const t=q/w*sp;if(t>te)break;const v=f(t);if(v==null)continue;lx=x+q;ly=y+h-h*v/max;st?c.lineTo(lx,ly):c.moveTo(lx,ly);st=1}c.stroke();if(st&&te<sp){glow(lx,ly,36,'#ff9a2e',.8);circ(lx,ly,5,'#fff')}c.restore();c.strokeStyle='#4a5c6a';c.lineWidth=3;c.strokeRect(x,y,w,h);return[lx,ly]}
function win(x,y,w,h,ttl,body,o={}){c.save();c.fillStyle='rgba(0,0,0,.28)';rr(x+6,y+16,w,h,14);c.fill();box(x,y,w,h,12,body);c.save();rr(x,y,w,h,12);c.clip();c.fillStyle=o.tb||'#1a252e';c.fillRect(x,y,w,46);c.restore();txt(ttl,x+22,y+24,21,{w:600,c:o.tc||'#d5e0e8',b:'middle'});for(let i=0;i<3;i++){const q=x+w-32-i*42;c.strokeStyle=o.tc||'#9fb0bd';c.lineWidth=2;if(i==0){line(q-7,y+17,q+7,y+31,c.strokeStyle);line(q+7,y+17,q-7,y+31,c.strokeStyle)}else if(i==1)c.strokeRect(q-7,y+17,14,13);else line(q-7,y+30,q+7,y+30,c.strokeStyle)}c.restore()}
// s:{p,f,te,valve,state,run,hl}
function frontPanel(s){win(60,50,1800,980,'Test Standı.vi  Front Panel','#25333e');toolbar(90,112,{run:s.run});const h=s.hl||(()=>1);
 A(h('g'),()=>{gauge(330,410,185,s.p,80,'Basınç','bar',55);gauge(330,812,150,s.p*30,2400,'İtki','newton')});
 A(h('c'),()=>{chart(640,250,1150,480,s.f,{lim:55,te:s.te,lw:5,tz:22});txt('Yanma odası basıncı (bar)',640,228,25,{w:600,c:'#dbe6ee'})});
 A(h('b'),()=>{led(690,872,26,s.valve,'#2fd36b',s.valve?'Vana açık':'Vana kapalı');led(960,872,26,s.p>55||s.trip,'#ff4438','Sınır aşıldı');
 txt('Durum',1240,832,22,{w:600,c:'#a9bac7'});box(1240,846,230,58,5,'#0c151b','#4a5c6a',2);txt(s.state,1355,877,29,{w:700,c:'#ffd9a8',al:'center',b:'middle'});
 box(1560,828,220,86,10,'#8f1d20');box(1560,820,220,86,10,'#d3322f','#ff8a80',2);txt('DUR',1670,865,40,{w:800,c:'#fff',al:'center',b:'middle'})})}
const PR=t=>t<0?0:t<.35?40*oC(t/.35):(40+nz(t*21)*.9+(t>2.4?26.5*Math.pow(t-2.4,1.6):0));
const PS=t=>t<=3.2?PR(t):PR(3.2)*Math.exp(-(t-3.2)/.28);

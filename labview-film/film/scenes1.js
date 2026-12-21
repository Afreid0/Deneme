'use strict';
const IGN=()=>L.n1.e+.3,BOOM=()=>L.n1.e+3.8;
function mono4(s,x,y,a,o={}){A(a,()=>txt(s,x,y,o.z||30,{f:MONO,w:500,c:o.c||'#dfe7ee',ls:2,...o}))}
function prolog(){const ig=IGN(),bm=BOOM(),t=T-ig;
 if(T<L.p5.s-.15){
  if(T<L.p2.s+2.0){const u=T/(L.p2.s+2);stand({cx:lerp(900,960,u),cy:lerp(500,540,oC(u)),z:lerp(1,1.13,u),d:0,valve:0});mono4('04:42',150,880,P('p1',.2,.8)*(1-P('p2',.1,.5)),{z:40});mono4('Test sahası, hava 3°C',150,922,P('p1',.7,.8)*(1-P('p2',.1,.5)),{z:24,c:'#a9b8c4'})}
  else if(T<L.p3.s-.25){const u=(T-L.p2.s-2)/(L.p3.s-L.p2.s-2.2);stand({cx:lerp(860,1080,u),cy:585,z:2.5,d:0,valve:0})}
  else if(T<L.n3.s-.12){const u=(T-L.p3.s)/4;stand({cx:lerp(1010,1000,u),cy:600,z:lerp(1.5,1.56,u),d:0,valve:0});c.save();c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=3;for(const[x,y,a,b]of[[230,200,1,1],[1690,200,-1,1],[230,880,1,-1],[1690,880,-1,-1]]){c.beginPath();c.moveTo(x+a*60,y);c.lineTo(x,y);c.lineTo(x,y+b*60);c.stroke()}c.restore();if(Math.sin(T*6)>-.3)circ(262,246,11,'#ff3b30');txt('REC',286,256,30,{f:MONO,w:700,c:'#fff'});txt('KAM 2   00:00:'+(T%60).toFixed(2).padStart(5,'0'),1660,256,26,{f:MONO,w:500,c:'#fff',al:'right'})}
  else if(T<ig){const[n,sx,sy,sz]=T<L.n2.s-.12?['3',895,470,3.2]:T<L.n1.s-.12?['2',800,620,3.6]:['1',1215,612,3.4];const u=(T-L['n'+n].s+.12);stand({cx:sx+u*14,cy:sy,z:sz+u*.12,d:0,valve:n=='1'?1:0});txt(n,1770,900,300,{f:DISP,w:900,c:'#fff',al:'right',a:.95*(1-clamp(u-.7))})}
  else if(T<bm){const r=clamp((t-2.35)/1.15);if(t<1.5||t>=3.0)stand({cx:t<1.5?1080:1040,cy:t<1.5?560:585,z:t<1.5?1.08+t*.03:1.35+(t-3)*.4,d:0,burn:clamp(t*5),rough:r*r,tb:t,smoke:1,shake:8+34*r,valve:1});
    else{stand({cx:1075,cy:575,z:3.3+(t-1.5)*.18,d:0,burn:1,rough:r*r,tb:t,smoke:1,shake:7+20*r,valve:1,warn:clamp((t-2.2)*3)})}}
  else{const q=T-bm;stand({cx:1000,cy:570,z:1.18,d:0,shake:60*Math.exp(-q*3)});c.save();c.translate(W/2,H/2);c.scale(1.18,1.18);c.translate(-1000,-570);boom(q);c.restore();fade(clamp((q-.95)*2.2))}
  if(T<bm+1.4){vig(.5);bloom(.5,T>bm?.22:.5);grain(.12)}bars(1);fade(1-T/2.2);return}
 night('#05080b');const x0=260,x1=1500,y0=760,k=7.2,u=P('p5',.1,3.4,ioC),end=3.5;const X=q=>x0+(x1-x0)*q/end,Y=v=>y0-v*k;
 const out=P('p8',.5,1.6,ioC),mv=out*1;c.save();
 A(1-P('p8',.2,.8),()=>{line(x0,y0,x1+60,y0,'#2b3b48',2);for(let i=0;i<=3;i++){line(X(i),y0,X(i),y0+10,'#2b3b48',2);txt(i+' s',X(i),y0+44,24,{w:500,c:'#7d91a1',al:'center'})}
  A(P('p6',.3),()=>{line(x0,Y(55),x1+60,Y(55),'#ff5a4e',2.5,[12,9]);txt('sınır 55 bar',x0,Y(55)-16,26,{w:600,c:'#ff7a70'})});
  A(P('p5',.4),()=>txt('Yanma odası basıncı',x0,Y(0)+100,30,{w:600,c:'#cfdbe4'}))});
 A(1-P('p8',.2,.8),()=>{c.strokeStyle=OR;c.lineWidth=6;c.lineJoin='round';c.beginPath();for(let q=0;q<=end*u;q+=.01)c.lineTo(X(q),Y(PR(q)));c.stroke();const q=end*u;glow(X(q),Y(PR(q)),70,OR,.7);circ(X(q),Y(PR(q)),8,'#fff');
  A(P('p6',2.0,.5),()=>{const xx=X(3.1),yy=Y(55);circ(xx,yy,22+4*Math.sin(T*6),null,'#fff',3);txt('sensör burada gördü',xx-44,yy-92,32,{w:700,c:'#fff',al:'right'});line(xx-36,yy-80,xx-15,yy-20,'#fff',2)});
  A(P('p7',.3,.6),()=>txt('uyaran olmadı',X(3.5)+30,Y(71)+10,32,{w:700,c:'#ff7a70'}))});
 c.restore();
 // baslik
 const ty=600,p=P('p8',.7,2.4,ioC);if(p>0){const wp=[[-20,ty],[W+20,ty]];c.save();ppath(wp,p);c.strokeStyle=OR;c.lineWidth=6;c.stroke();const[bx]=ppt(wp,p);glow(bx,ty,170,OR,.75*(1-pr(L.p8.s+3.0,.5)));circ(bx,ty,10,'#fff');
  c.save();c.beginPath();c.rect(0,0,bx,ty-3);c.clip();const r=PE('p8',.2,1.3,oQ);txt('AKIŞ',W/2,ty+lerp(400,-84,Math.max(r,0)),400,{f:DISP,w:900,c:'#fff',al:'center',ls:26});c.restore();
  A(PE('p8',1.3,1),()=>txt('LabVIEW, baştan sona',W/2,ty+92,48,{w:500,c:'#cdd9e2',al:'center',ls:2}));c.restore()}
 grain(.1);fade(clamp((T-TL.sc[0].e+.7)/.7),'#05080b')}
// bolum karti; donus: 1 = kart bitti
function card(S,no,ttl,col,sub){const d=TL.sc.find(s=>s.id==S.id),t=T-d.s,D=2.9;if(t>D+.55)return false;const ou=ioC(clamp((t-D+.25)/.8));const o=buf('card',()=>{night('#0c151d');c.save();const wy=640,p=ioC(clamp(t/1.5)),wp=[[-20,wy],[W+20,wy]];glow(W*.5,wy,900,col,.10*p);ppath(wp,p);c.strokeStyle=col;c.lineWidth=7;c.stroke();const bx=ppt(wp,p)[0];glow(bx,wy,200,col,.8*(1-clamp((t-1.4)*3)));circ(bx,wy,11,'#fff');
  c.beginPath();c.rect(0,0,bx,wy-4);c.clip();const r=oQ(clamp((t-.45)/1.2));txt(ttl,150,wy+lerp(320,-66,r),300,{f:DISP,w:900,c:'#fff',ls:4});c.restore();A(clamp((t-1)*2),()=>{txt(sub,160,wy+78,42,{w:500,c:'#c2d0da'});txt(no+' / 9',W-160,wy+78,42,{f:MONO,w:500,c:col,al:'right'})});grain(.1)});
 c.save();if(ou>0){c.beginPath();c.moveTo(-10,0);c.moveTo(W+10,-10);const xx=lerp(-300,W+320,ou);c.beginPath();c.moveTo(xx,-10);c.lineTo(W+10,-10);c.lineTo(W+10,H+10);c.lineTo(xx-280,H+10);c.closePath();c.clip()}c.drawImage(o,0,0);c.restore();if(ou>0&&ou<1){const xx=lerp(-300,W+320,ou);line(xx,-10,xx-280,H+10,col,14)}return true}
function light(first,moves,f,gr=1){paper();cam(first,moves,(x,y,z)=>{if(gr)grid(x,y,z);f(z)})}

'use strict';
const W=1920,H=1080,cv=document.getElementById('c');let c=cv.getContext('2d',{willReadFrequently:true});const main=c;
let T=0,TL,L;
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t;
const oC=x=>1-Math.pow(1-x,3),oQ=x=>1-Math.pow(1-x,5),ioC=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,iC=x=>x*x*x,lin=x=>x;
const oB=x=>{const k=1.5;return 1+(k+1)*Math.pow(x-1,3)+k*Math.pow(x-1,2)};
const pr=(t0,d=.6,e=oC)=>e(clamp((T-t0)/d));
const P=(id,off=0,d=.6,e=oC)=>pr(L[id].s+off,d,e);
const PE=(id,off=0,d=.6,e=oC)=>pr(L[id].e+off,d,e);
const at=id=>L[id].s, on=(id,off=0)=>T>=L[id].s+off;
const rnd=i=>{let x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const nz=x=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return lerp(rnd(i),rnd(i+1),u)*2-1};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(lerp(v,b[i],clamp(t))).toString(16).padStart(2,'0')).join('')};
const rgba=(h,a)=>{const v=hex(h);return`rgba(${v[0]},${v[1]},${v[2]},${a})`};
const INK='#1b2733',PAPER='#eceff1',NIGHT='#0f1a24',OR='#f57c00',BL='#1f3fd6',GR='#0f8a3c',PK='#e0218a',ER='#a88a16',BR='#8a5a2b',RF='#0a6b62',RED='#d3222a';
const COL={dbl:OR,i32:BL,bool:GR,str:PK,arr:OR,err:ER,clu:PK,ref:RF};
const DISP='"Sofia Sans Extra Condensed"',SANS='"Sofia Sans"',MONO='"JetBrains Mono"';
function A(a,f){if(a<=.001)return;c.save();c.globalAlpha*=clamp(a);f();c.restore()}
function txt(s,x,y,z,o={}){c.save();c.font=`${o.w||600} ${z}px ${o.f||SANS}`;c.fillStyle=o.c||INK;c.textAlign=o.al||'left';c.textBaseline=o.b||'alphabetic';if(o.ls)c.letterSpacing=o.ls+'px';if(o.a!=null)c.globalAlpha*=clamp(o.a);c.fillText(s,x,y);c.restore()}
function tw(s,z,o={}){c.save();c.font=`${o.w||600} ${z}px ${o.f||SANS}`;if(o.ls)c.letterSpacing=o.ls+'px';const w=c.measureText(s).width;c.restore();return w}
function rr(x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function box(x,y,w,h,r,fill,st,lw=2){rr(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=lw;c.stroke()}}
function line(x1,y1,x2,y2,col,lw=2,dash){c.save();c.strokeStyle=col;c.lineWidth=lw;c.setLineDash(dash||[]);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore()}
function circ(x,y,r,fill,st,lw=2){c.beginPath();c.arc(x,y,Math.max(0,r),0,7);if(fill){c.fillStyle=fill;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=lw;c.stroke()}}
function glow(x,y,r,col,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba(col,a));g.addColorStop(.35,rgba(col,a*.38));g.addColorStop(1,rgba(col,0));c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
// kamera: [t,x,y,z] anahtar kareleri; x,y ekran merkezine gelir
function track(k){let a=k[0],b=k[0];for(const q of k){if(q[0]<=T)a=q;}b=k[k.indexOf(a)+1]||a;const d=b[0]-a[0],u=d>0?ioC(clamp((T-a[0])/d)):0;return[lerp(a[1],b[1],u),lerp(a[2],b[2],u),Math.exp(lerp(Math.log(a[3]),Math.log(b[3]),u))]}
// kam: hareketler [baslangic,sure,x,y,z]
function cam(first,moves,f){let[x,y,z]=first;for(const m of moves){const u=ioC(clamp((T-m[0])/m[1]));if(u<=0)break;x=lerp(x,m[2],u);y=lerp(y,m[3],u);z=Math.exp(lerp(Math.log(z),Math.log(m[4]),u))}
 x+=nz(T*.22)*5/z;y+=nz(T*.19+50)*4/z;c.save();c.translate(W/2,H/2);c.scale(z,z);c.translate(-x,-y);f(x,y,z);c.restore()}
const cache={};function layer(k,w,h,f){if(!cache[k]){const o=document.createElement('canvas');o.width=w;o.height=h;const p=c;c=o.getContext('2d');f();c=p;cache[k]=o}return cache[k]}
const bufs={};function buf(k,f){let o=bufs[k];if(!o){o=bufs[k]=document.createElement('canvas');o.width=W;o.height=H}const p=c;c=o.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.clearRect(0,0,W,H);f();c=p;return o}
function paper(){c.drawImage(layer('paper',W,H,()=>{const g=c.createRadialGradient(W/2,H*.45,200,W/2,H/2,1250);g.addColorStop(0,'#f6f8f9');g.addColorStop(.6,'#e9edf0');g.addColorStop(1,'#cfd6dc');c.fillStyle=g;c.fillRect(0,0,W,H)}),0,0)}
function grid(x,y,z){const s=40,x0=Math.floor((x-W/2/z)/s)*s,y0=Math.floor((y-H/2/z)/s)*s;c.fillStyle='rgba(60,80,100,.3)';const r=1.5/Math.sqrt(z);for(let i=x0;i<x+W/2/z+s;i+=s)for(let j=y0;j<y+H/2/z+s;j+=s)c.fillRect(i-r/2,j-r/2,r,r)}
function night(col=NIGHT){c.fillStyle=col;c.fillRect(0,0,W,H)}
function bloom(th=.5,s=1){const o=buf('bl',()=>{c.filter='blur(5px)';c.drawImage(cv,0,0,W/4,H/4);c.filter='none';c.globalCompositeOperation='multiply';c.drawImage(bufs.bl||cv,0,0)});
 const q=buf('bl2',()=>{c.filter='blur(16px)';c.drawImage(o,0,0,W/4,H/4,0,0,W/4,H/4);c.filter='none'});
 main.save();main.globalCompositeOperation='lighter';main.globalAlpha=.42*s;main.drawImage(o,0,0,W/4,H/4,0,0,W,H);main.globalAlpha=.5*s;main.drawImage(q,0,0,W/4,H/4,0,0,W,H);main.restore()}
function vig(a=.5){c.save();c.globalAlpha*=a;c.drawImage(layer('vig',W,H,()=>{const g=c.createRadialGradient(W/2,H/2,420,W/2,H/2,1150);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,4,10,.95)');c.fillStyle=g;c.fillRect(0,0,W,H)}),0,0);c.restore()}
function grain(a){for(let k=0;k<4;k++)layer('gr'+k,512,512,()=>{const d=c.createImageData(512,512);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}c.putImageData(d,0,0)});
 const f=Math.floor(T*24),g=cache['gr'+f%4],ox=Math.floor(rnd(f)*512),oy=Math.floor(rnd(f+9)*512);c.save();c.globalCompositeOperation='overlay';c.globalAlpha=a;for(let x=-ox;x<W;x+=512)for(let y=-oy;y<H;y+=512)c.drawImage(g,x,y);c.restore()}
function bars(p){const h=118*p;c.fillStyle='#000';c.fillRect(0,0,W,h);c.fillRect(0,H-h,W,h)}
function fade(a,col='#000'){if(a>.001){c.save();c.globalAlpha=clamp(a);c.fillStyle=col;c.fillRect(0,0,W,H);c.restore()}}
// y ekseninde cevirme
function flip(front,back,ang,scale=1){const th=ang*Math.PI,cs=Math.cos(th),sn=Math.sin(th),f=2600,im=cs>=0?front:back;const C=Math.abs(cs)<.004?.004:cs;
 const zz=1-.16*Math.sin(th);for(let s=-W/2;s<W/2;s+=2){const q=s/(scale*zz);let u=q*f/(f*C-q*sn);if(u<-W/2||u>W/2)continue;const k=f/(f+u*sn)*scale*zz;if(k<=0)continue;let sx=cs>=0?u+W/2:W/2-u;c.drawImage(im,clamp(sx,0,W-2),0,2,H,s+W/2,H/2-H/2*k,2.6,H*k)}
 fade(Math.sin(th)*.35)}

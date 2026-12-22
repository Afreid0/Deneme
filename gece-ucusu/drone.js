'use strict';
// ---- 3B drone. Eksen: x sag, y yukari, z izleyiciye
const V3={add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul:(a,k)=>[a[0]*k,a[1]*k,a[2]*k],cr:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],nrm:a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]}};
const F=[],ARMS=[Math.PI/4,Math.PI*3/4,Math.PI*5/4,Math.PI*7/4],REACH=1.95;
const PCOL={hull:'#dfe6ea',top:'#23303b',arm:'#3a4752',motor:'#b9c3ca',prop:'#11181e',bat:'#f57c00',leg:'#4a5863',box:'#f4f6f7',cam:'#10161b'};
function face(part,v,o={}){F.push({part,v,...o})}
function ring(part,ps,cx,cz,o={}){// ps:[[y,rx,rz]...] n kenar
 const n=o.n||12,a0=o.a0||0;const pt=(q,i)=>{const a=a0+i/n*Math.PI*2;return[cx+Math.cos(a)*q[1],q[0],cz+Math.sin(a)*(q[2]??q[1])]};for(let k=0;k<ps.length-1;k++)for(let i=0;i<n;i++)face(part,[pt(ps[k],i),pt(ps[k],i+1),pt(ps[k+1],i+1),pt(ps[k+1],i)],o);
 face(part,[...Array(n).keys()].map(i=>pt(ps[0],n-i)),o);face(part,[...Array(n).keys()].map(i=>pt(ps.at(-1),i)),o)}
function bx(part,cx,cy,cz,sx,sy,sz,o={}){const p=(a,b,d)=>[cx+a*sx/2,cy+b*sy/2,cz+d*sz/2];for(const q of[[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]],[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]],[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]],[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]]])face(part,q.map(r=>p(...r)),o)}
ring('hull',[[-.2,.5,.62],[-.1,.68,.84],[.08,.7,.88],[.17,.6,.76]],0,0,{n:16});ring('top',[[.17,.5,.66],[.27,.44,.58],[.33,.26,.38]],0,0,{n:16});
ARMS.forEach((a,k)=>{const d=[Math.cos(a),0,Math.sin(a)],s=[-d[2],0,d[0]],N=9;const sec=i=>{const u=i/N,r=lerp(.63,REACH,u),w=lerp(.13,.07,u),h=lerp(.09,.055,u);return[[1,1],[-1,1],[-1,-1],[1,-1]].map(([p,q])=>[d[0]*r+s[0]*w*p,.02+h*q,d[2]*r+s[2]*w*p])};
 for(let i=0;i<N;i++){const A=sec(i),B=sec(i+1);for(let j=0;j<4;j++)face('arm',[A[j],B[j],B[(j+1)%4],A[(j+1)%4]],{k,r:lerp(.63,REACH,(i+.5)/N)})}
 const mx=d[0]*REACH,mz=d[2]*REACH;ring('motor',[[-.1,.14],[-.06,.17],[.16,.17],[.21,.1]],mx,mz,{n:12,k})});
bx('bat',0,-.02,-.02,.62,.2,.95);bx('box',0,-.5,0,.78,.46,.72);ring('cam',[[-.13,.1],[-.03,.12],[.03,.07]],0,.86,{n:10});
for(const s of[-1,1]){bx('leg',s*.62,-.86,0,.06,.06,1.5);for(const z of[-.42,.42]){const o=[[s*.42,-.14,z],[s*.62,-.84,z]];face('leg',[[o[0][0]-.03,o[0][1],z],[o[0][0]+.03,o[0][1],z],[o[1][0]+.03,o[1][1],z],[o[1][0]-.03,o[1][1],z]],{ds:1})}}
F.forEach((f,i)=>{f.i=i;f.c=V3.mul(f.v.reduce(V3.add,[0,0,0]),1/f.v.length);f.n=V3.nrm(V3.cr(V3.sub(f.v[1],f.v[0]),V3.sub(f.v[2],f.v[0])));
 // disa baksin
 const pc={hull:[0,0,0],top:[0,.1,0],bat:[0,-.02,-.02],box:[0,-.5,0],cam:[0,-.05,.86],leg:[Math.sign(f.c[0])*.62,-.86,0]}[f.part]||(f.part=='arm'?[Math.cos(ARMS[f.k])*f.r,.02,Math.sin(ARMS[f.k])*f.r]:[Math.cos(ARMS[f.k])*REACH,.05,Math.sin(ARMS[f.k])*REACH]);f.pc=pc;if(V3.dot(f.n,V3.sub(f.c,pc))<0)f.n=V3.mul(f.n,-1)});
const EXO={hull:[0,0,0],top:[0,1.15,0],bat:[0,.62,0],box:[0,-1.05,0],cam:[0,-.1,.8],leg:[0,-.75,0]};
function exo(f,e){if(!e)return[0,0,0];if(f.part=='arm'||f.part=='motor'||f.part=='prop'){const d=[Math.cos(ARMS[f.k]),0,Math.sin(ARMS[f.k])];const r=f.part=='arm'?.55:1.0;return[d[0]*r*e,f.part=='motor'?.25*e:f.part=='prop'?.75*e:0,d[2]*r*e]}return V3.mul(EXO[f.part],e)}
const JET=['#1f3fd6','#1a9be0','#17b05a','#f2d21e','#f57c00','#e01f1f'];const jet=u=>{u=clamp(u)*(JET.length-1);const i=Math.min(JET.length-2,Math.floor(u));return mix(JET[i],JET[i+1],u-i)};
function rig(o){const cy=Math.cos(o.yaw||0),sy=Math.sin(o.yaw||0),cp=Math.cos(o.el??.4),sp=Math.sin(o.el??.4),cr=Math.cos(o.roll||0),sr=Math.sin(o.roll||0),ct=Math.cos(o.pit||0),st=Math.sin(o.pit||0),s=o.s,cam=11;
 const rot=([x,y,z],att=1)=>{if(att){[x,y]=[x*cr-y*sr,x*sr+y*cr];[y,z]=[y*ct-z*st,y*st+z*ct]}[x,z]=[x*cy+z*sy,-x*sy+z*cy];return[x,y*cp-z*sp,y*sp+z*cp]};
 const P3=(p,att=1)=>{const q=rot(p,att),k=cam/(cam-q[2]);return[o.x+q[0]*s*k,o.y-q[1]*s*k,q[2],k]};return{rot,P3,s}}
const LK=V3.nrm([-.45,.75,.6]),LR=V3.nrm([.8,.25,-.55]);
function propPts(k,j,ang,r=.92){const a=ARMS[k],m=[Math.cos(a)*REACH,.24,Math.sin(a)*REACH],b=ang+j*Math.PI,d=[Math.cos(b),0,Math.sin(b)],s=[-d[2],0,d[0]];return[[.04,.03],[.3,.085],[.85,.05],[1,.012]].map(([u,w])=>[u,w]).reduce((q,[u,w])=>{q[0].push([m[0]+d[0]*r*u+s[0]*w,m[1]+.03,m[2]+d[2]*r*u+s[2]*w]);q[1].unshift([m[0]+d[0]*r*u-s[0]*w,m[1]-.02,m[2]+d[2]*r*u-s[2]*w]);return q},[[],[]]).flat()}
// mode: solid|cad|wire|stress|xray|chars|line ; o.only/o.hide parca, o.ex patlatma, o.spin aci, o.disc bulanik, o.rev belirme
function drone(o){const R=rig(o),mode=o.mode||'solid',ex=o.ex||0,al=o.a??1,D=[];const bend=o.bend||0,thk=o.thk||1;
 const tint=o.tint||'#7fb4ff';
 for(const f of F){if(o.only&&!o.only.includes(f.part)||o.hide&&o.hide.includes(f.part))continue;if(f.part=='bat'&&ex<.02&&mode!='xray')continue;if(o.lod&&f.part=='arm'&&f.i%9)continue;const e=exo(f,ex);
  const v=f.v.map(p=>{let q=p;if(f.part=='arm'&&thk!=1){const u=clamp(1-(Math.hypot(p[0],p[2])-.5)/.8);const m=1+(thk-1)*u;q=[p[0],.02+(p[1]-.02)*m,p[2]]}if(bend&&(f.part=='arm'||f.part=='motor')){const r=Math.max(0,Math.hypot(p[0],p[2])-.55);q=[q[0],q[1]+bend*r*r,q[2]]}return V3.add(q,e)});
  const n=R.rot(f.n);D.push({f,p:v.map(q=>R.P3(q)),n,z:R.rot(V3.add(f.c,e))[2]+(ex<.3?(f.part=='top'?.55:f.part=='box'?-.1:0):0)})}
 if(!(o.hide&&o.hide.includes('prop'))&&(!o.only||o.only.includes('prop')))for(let k=0;k<4;k++){const f={part:'prop',k,c:[0,0,0]},e=exo(f,ex);const m=[Math.cos(ARMS[k])*REACH,.25,Math.sin(ARMS[k])*REACH];const me=V3.add(m,e);if(bend)me[1]+=bend*1.96;const z=R.rot(me)[2]+.12;
  if(o.disc)D.push({disc:o.disc,k,z,me,f});for(let j=0;j<2;j++)D.push({f,blade:1,z,p:propPts(k,j,(o.spin||0)*(k%2?1:-1)+k,.92).map(q=>{q=V3.add(q,e);if(bend)q[1]+=bend*1.96;return R.P3(q)}),n:R.rot([0,1,0]),fa:o.disc?1-.8*o.disc:1})}
 D.sort((a,b)=>a.z-b.z);c.save();c.globalAlpha*=al;c.lineJoin='round';
 const path=p=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath()};
 for(const d of D){const f=d.f;if(d.disc){const pts=[];for(let i=0;i<28;i++){const a=i/28*Math.PI*2;pts.push(R.P3([d.me[0]+Math.cos(a)*.93,d.me[1],d.me[2]+Math.sin(a)*.93]))}path(pts);c.fillStyle=rgba(mode=='solid'?'#c8dcec':tint,.13*d.disc);c.fill();c.strokeStyle=rgba(mode=='solid'?'#e8f3fb':tint,.35*d.disc);c.lineWidth=1.6;c.stroke();continue}
  const back=!d.blade&&!f.ds&&d.n[2]<-.02;let rv=1;if(o.rev!=null){rv=clamp((o.rev*1.25-(f.i??240)/F.length)*8);if(rv<=0)continue}
  if(mode=='wire'){path(d.p);c.strokeStyle=rgba(tint,(back?.1:.5)*rv);c.lineWidth=1.5;c.stroke();continue}
  if(mode=='xray'){path(d.p);c.fillStyle=rgba(tint,back?.012:.035);c.fill();c.strokeStyle=rgba(tint,(back?.05:.2)*rv);c.lineWidth=1.2;c.stroke();continue}
  if(mode=='chars'){if(back)continue;const q=d.p.reduce((a,p)=>[a[0]+p[0]/d.p.length,a[1]+p[1]/d.p.length],[0,0]);const L=.35+.65*Math.max(0,V3.dot(d.n,LK));path(d.p);c.fillStyle='#07130c';c.fill();const nn=d.p.length;for(let i=0;i<nn;i+=nn>8?2:1)for(const u of[.25,.7]){const x=lerp(d.p[i][0],q[0],u),y=lerp(d.p[i][1],q[1],u),g=(f.i||300)*7+i*3+(u>.5?1:0);txt('01{}<>=;+*/#'[Math.floor(rnd(g+Math.floor(T*6+rnd(g)*6))*12)],x,y,15,{f:MONO,w:700,c:rgba(mix(tint,'#ffffff',L*.5),L),al:'center',b:'middle'})}continue}
  if(back)continue;
  const lk=Math.max(0,V3.dot(d.n,LK)),lr=Math.max(0,V3.dot(d.n,LR));let col=PCOL[f.part];
  if(mode=='cad'){col=mix({hull:'#aebccb',arm:'#8fa3b8',top:'#7f93a8',motor:'#c4ced8',prop:'#67788a',bat:'#e0a25a',box:'#cbd5de',leg:'#7f93a8',cam:'#51616f'}[f.part],'#ffffff',.05);col=mix(mix('#141c26',col,.45+.55*lk),'#9fd0ff',lr*.3)}
  else if(mode=='stress'){let u=.06;if(f.part=='arm')u=(o.load??1)*Math.exp(-Math.pow((f.r-.62)/.62,2))*1.0/Math.pow(thk,1.6)+.05;else if(f.part=='hull')u=.18*(o.load??1);col=mix('#0b1016',jet(u),.55+.45*Math.max(lk,.25));}
  else{const am=o.amb??.2;col=mix(mix('#04080d',col,am+(1-am)*lk*(o.key??1)),o.rim||'#8fc4ff',lr*(o.rimk??.55))}
  path(d.p);c.save();c.globalAlpha*=(d.fa??1)*rv;c.fillStyle=col;c.fill();c.strokeStyle=mode=='solid'?col:mode=='stress'?rgba('#000000',.35):rgba('#0a121b',.55);c.lineWidth=mode=='solid'?1:1.3;c.stroke();c.restore();
  if(f.part=='box'&&mode!='stress'&&Math.abs(f.n[1])<.5){const q=d.p,X=(u,v)=>{const a=[lerp(q[0][0],q[1][0],u),lerp(q[0][1],q[1][1],u)],b=[lerp(q[3][0],q[2][0],u),lerp(q[3][1],q[2][1],u)];return[lerp(a[0],b[0],v),lerp(a[1],b[1],v)]};c.beginPath();for(let i=0;i<=20;i++){const a=i/20*Math.PI*2,r=.17*(1-.0),yy=-Math.cos(a)*r*1.0,xx=Math.sin(a)*r*Math.pow(Math.sin((a)/2),1.1);const w=X(.5+xx*1.1,.5-(-yy)*1.3*-1);i?c.lineTo(...w):c.moveTo(...w)}c.closePath();c.fillStyle=mix('#5a0a10','#e2202c',.3+.7*lk);c.fill()}}
 if(o.nav){for(let k=0;k<4;k++){const e=exo({part:'motor',k},ex),q=R.P3(V3.add([Math.cos(ARMS[k])*(REACH+.12),-.08,Math.sin(ARMS[k])*(REACH+.12)],e));const cl=k<2?'#3dff8a':'#ff3b3b';const b=o.nav*(.65+.35*Math.sin(T*7+k));glow(q[0],q[1],o.s*.42*q[3],cl,.75*b);circ(q[0],q[1],Math.max(1.5,o.s*.028),'#fff')}
  const q=R.P3([0,-.05,1]);if(q[2]>0)glow(q[0],q[1],o.s*.8,'#fff2d0',.6*o.nav)}
 c.restore();return R}

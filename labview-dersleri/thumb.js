// node thumb.js -> out/kapak_N.png (1280x720)
const {open}=require('./snap.js'),fs=require('fs');
const PAGE=`
const CO=['#f57c00','#2f6bff','#e5303a','#e0218a','#17a34a','#1a9be0'];
const TX=[['İLK','PROGRAM'],['CANLI','GRAFİK'],['ALARM','KUR'],['KENDİ','BLOĞUN'],['TEST','SIRASI'],['KARTSIZ','ÖLÇÜM']];
const Z0={vals:{},on:false,press:{},o:new Map};
const panel=(x,y,w,h)=>{c.fillStyle='rgba(0,0,0,.45)';rr(x+10,y+18,w,h,26);c.fill();box(x,y,w,h,26,'#f7f9fa')};
const at2=(x,y,z,f)=>{c.save();c.translate(x,y);c.scale(z,z);f();c.restore()};
const VIS=[
()=>{panel(930,150,910,700);txt('3,5 V',985,320,150,{f:DISP,w:900,c:'#f57c00'});
  at2(930,205,2.45,()=>{wire([[22,130],[70,130]],'dbl',1);fn(102,146,'−',1,0);BDK.cst({x:42,y:205,v:'0,5',ty:'dbl'});wire([[42,189],[42,162],[70,162]],'dbl',1);wire([[136,146],[208,146]],'dbl',1);fn(240,162,'×',1,0);BDK.cst({x:178,y:222,v:'400',ty:'dbl'});wire([[178,206],[178,178],[208,178]],'dbl',1);wire([[274,162],[350,162]],'dbl',1)});
  txt('1200 N',1795,320,150,{f:DISP,w:900,al:'right'})},
()=>{panel(930,170,910,640);c.fillStyle='#0a1319';rr(965,205,840,570,14);c.fill();for(let i=1;i<6;i++)line(965+140*i,205,965+140*i,775,'#22343f',2);for(let i=1;i<4;i++)line(965,205+142*i,1805,205+142*i,'#22343f',2);c.strokeStyle='#ff9a2e';c.lineWidth=12;c.lineJoin='round';c.beginPath();let px,py;for(let i=0;i<=22;i++){px=965+i*33;py=490-150*Math.sin(i*.62)-(rnd(i*3.1)-.5)*130;c.lineTo(px,py)}c.stroke();glow(px,py,110,'#ff9a2e',.9);circ(px,py,22,'#fff')},
()=>{const x=1400,y=480;glow(x,y,620,'#ff3a2a',.75);circ(x,y,262,'#8c98a2');circ(x,y,222,'#ff3a2a');glow(x,y,200,'#ffb09a',.55);c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.ellipse(x-70,y-105,95,48,-.5,0,7);c.fill();box(x-250,790,500,130,20,'#0a1319','#ff5a4e',5);txt('58 > 55 bar',x,857,84,{f:DISP,w:800,c:'#fff',al:'center',b:'middle'})},
()=>{panel(930,130,910,360);at2(930,130,2.05,()=>{BDK.node({x:75,y:80,ttl:'Random',ic:'rand'});wire([[117,80],[158,80]],'dbl',1);fn(190,96,'×',1,0);wire([[224,96],[278,96]],'dbl',1);fn(310,112,'+',1,0);wire([[344,112],[420,112]],'dbl',1)});
  c.fillStyle='#fff';c.beginPath();c.moveTo(1340,520);c.lineTo(1430,520);c.lineTo(1385,585);c.fill();at2(1385,775,3.6,()=>BDK.node({x:0,y:0,ttl:'Sensör',ic:'sensor',band:'#f57c00'}))},
()=>{const S=[['BEKLE',1380,210],['ATEŞLE',1660,500],['ÖLÇ',1380,790],['KAPAT',1100,500]];c.lineWidth=14;for(let i=0;i<4;i++){const a=-Math.PI/2+i*Math.PI/2+.5,b=a+.52;c.strokeStyle='#8fa4b3';c.beginPath();c.arc(1380,500,285,a,b);c.stroke();const x=1380+285*Math.cos(b),y=500+285*Math.sin(b);c.save();c.translate(x,y);c.rotate(b+Math.PI/2);c.fillStyle='#8fa4b3';c.beginPath();c.moveTo(34,0);c.lineTo(-6,-26);c.lineTo(-6,26);c.fill();c.restore()}
  S.forEach(([s,x,y],i)=>{const h=i==1;if(h)glow(x,y,300,'#2fd36b',.7);box(x-165,y-70,330,140,24,h?'#17a34a':'#f7f9fa');txt(s,x,y+5,96,{f:DISP,w:900,c:h?'#fff':INK,al:'center',b:'middle'})})},
()=>{panel(930,170,910,640);c.fillStyle='#0a1319';rr(965,205,840,380,14);c.fill();for(let i=1;i<6;i++)line(965+140*i,205,965+140*i,585,'#22343f',2);line(965,395,1805,395,'#22343f',2);c.strokeStyle='#ff9a2e';c.lineWidth=11;c.beginPath();for(let i=0;i<=840;i+=4)c.lineTo(965+i,395-145*Math.sin(i/840*Math.PI*6));c.stroke();txt('olcum.tdms',980,735,120,{f:DISP,w:900});circ(1745,697,46,'#17a34a');c.strokeStyle='#fff';c.lineWidth=12;c.beginPath();c.moveTo(1723,698);c.lineTo(1739,715);c.lineTo(1768,680);c.stroke()}];
window.kapak=n=>{c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.setLineDash([]);const k=CO[n];const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#1b2a36');g.addColorStop(1,'#0a1117');c.fillStyle=g;c.fillRect(0,0,W,H);glow(1380,500,900,k,.38);
 VIS[n]();c.fillStyle=k;c.fillRect(0,0,26,H);
 let z=330;while(Math.max(...TX[n].map(q=>tw(q,z,{f:DISP,w:900})))>790)z-=4;
 box(90,110,330,112,16,k);txt('DERS '+(n+1),255,170,84,{f:DISP,w:900,c:'#fff',al:'center',b:'middle'});
 txt(TX[n][0],86,560,z,{f:DISP,w:900,c:'#fff'});txt(TX[n][1],86,560+z*.92,z,{f:DISP,w:900,c:mix(k,'#ffffff',.35)});
 const o=document.createElement('canvas');o.width=1280;o.height=720;const x=o.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(cv,0,0,1280,720);return o.toDataURL('image/png').split(',')[1]};`;
(async()=>{const{p,close}=await open();await p.evaluate(()=>load(1));await p.addScriptTag({content:PAGE});fs.mkdirSync('out',{recursive:true});for(let n=0;n<6;n++)fs.writeFileSync(`out/kapak_${n+1}.png`,Buffer.from(await p.evaluate(n=>kapak(n),n),'base64'));await close()})();

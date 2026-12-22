// node thumb.js -> out/kapak.png (1280x720)
const {open}=require('./snap.js'),fs=require('fs');
const PAGE=`window.kapak=()=>{T=60;c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;sky();mounts(700,60);
 const p={x:1420,y:590,s:232,yaw:.35,el:.42,spin:.6},cut=[[-200,1420],[1420,2300]],md=[{mode:'solid',nav:1,amb:.6,key:1.1},{mode:'stress',bend:.05},{mode:'chars',tint:'#4ade80'}],bgc=[null,'#0c2a52','#062414'];
 cut.forEach(([a,b],i)=>{c.save();c.beginPath();c.moveTo(a+110,0);c.lineTo(b+110,0);c.lineTo(b-110,H);c.lineTo(a-110,H);c.closePath();c.clip();if(bgc[i]){c.fillStyle=bgc[i];c.fillRect(0,0,W,H)}drone({...p,...md[i]});if(i==0)snow(260,60,{px:0,z:1.6});c.restore();if(i)line(a+110,0,a-110,H,'#fff',9)});
 const g=c.createLinearGradient(0,0,1050,0);g.addColorStop(0,'rgba(4,8,14,.94)');g.addColorStop(.6,'rgba(4,8,14,.6)');g.addColorStop(1,'rgba(4,8,14,0)');c.fillStyle=g;c.fillRect(0,0,1050,H);
 c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=30;txt('HANGİ',80,330,290,{f:DISP,w:900,c:'#fff'});txt('YAZILIM?',80,600,290,{f:DISP,w:900,c:'#ffb84d'});c.shadowBlur=0;
 box(80,700,560,130,16,'#d3222a');txt('9 mühendislik',360,768,88,{f:DISP,w:900,c:'#fff',al:'center',b:'middle'});
 const o=document.createElement('canvas');o.width=1280;o.height=720;const x=o.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(cv,0,0,1280,720);return o.toDataURL('image/png').split(',')[1]};`;
(async()=>{const{p,close}=await open();await p.addScriptTag({content:PAGE});fs.mkdirSync('out',{recursive:true});fs.writeFileSync('out/kapak.png',Buffer.from(await p.evaluate(()=>kapak()),'base64'));await close()})();

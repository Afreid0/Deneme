'use strict';
const SCN={prolog,dunya,kablo,akis,dongu,karar,paket,gercek,ikidongu,final,sira};
async function init(){TL=await(await fetch('timeline.json')).json();L=TL.L;await Promise.all([...document.fonts].map(f=>f.load()));grain(0)}
function draw(t){T=t;c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.filter='none';c.fillStyle='#000';c.fillRect(0,0,W,H);const s=TL.sc.find(s=>t<s.e)||TL.sc.at(-1);c.save();SCN[s.id](t,s);c.restore()}
async function shot(t,q=.95){draw(t);const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',q));const u=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)}

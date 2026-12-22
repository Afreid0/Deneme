'use strict';
const seq=(t,st,s)=>{const n=Math.floor(t/st)+1,a=[];for(let k=0;k<n;k++)a.push(pv(k,s));return a};
const num=(s,id)=>parseFloat(String(s.o.get(id).v).replace(',','.'))||0;
SIM.s1=()=>({F:1200});SIM.s1b=t=>({F:t>4.55?600:1200});
SIM.s2a=()=>({ch:[pv(4,2)]});SIM.s2=t=>({ch:seq(t,.1,2)});SIM.s2m=t=>{const a=seq(t,.1,5);return{ch:a,mx:Math.max(...a)}};
const lim=(a,s)=>a.at(-1)>s;
SIM.s3a=(t,s)=>{const a=seq(t,.1,3);a.n=40;return{ch:a,al:lim(a,num(s,'lim'))}};
SIM.s3=(t,s)=>{const a=seq(t,.1,7),q=lim(a,num(s,'lim'));a.n=40;return{ch:a,al:q,du:q?'Aşıldı':'Normal'}};
let S4=4;for(let s=4;s<200;s++){let m=0;for(let k=0;k<100;k++)m+=pv(k,s)/100;if(Math.abs(m-45.3)<.12){S4=s;break}}
SIM.s4=()=>{const a=[];for(let k=0;k<100;k++)a.push(pv(k,S4));a.n=100;return{gr:a,or:a.reduce((x,y)=>x+y)/100}};
let S5=0;for(let s=1;s<400;s++){let i=0;while(pv(i,s)<=51)i++;if(i==7&&pv(7,s)>56.5){S5=s;break}}
SIM.s5=(t,s,r)=>{const p=s.press.ba;let q='Bekle',a=[];if(p!=null){const k=Math.floor((t-(p-r.t0))/.5);q=k<1?'Ateşle':k<9?'Ölç':k<10?'Kapat':'Bekle';for(let i=0;i<Math.min(8,k);i++)a.push(pv(i,S5))}a.n=12;return{du:q,va:q=='Ateşle'||q=='Ölç',ch:a}};
SIM.s6=t=>{const n=Math.floor(t*10)*100,a=[];for(let i=Math.max(0,n-1000);i<n;i++)a.push(5*Math.sin(2*Math.PI*i/125));a.n=1000;return{ch:a}};

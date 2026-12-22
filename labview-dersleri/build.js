'use strict';
// Ders kurucu: anlatim satirlari + eylemler -> zaman cizelgesi (JSON)
const fs=require('fs');
const BX=30,BY=164,WR=1440;
const cw=(v,ty)=>Math.max(46,String(v).length*(ty=='str'?12:11.5)+20);
const FM=['Programming','Measurement I/O','Mathematics'];
const PALS={'Functions':FM,'Programming':['Structures','Array','Cluster, Class & Variant','Numeric','Boolean','String','Comparison','Timing','File I/O'],
'Structures':['For Loop','While Loop','Case Structure','Event Structure'],'Numeric':['Add','Subtract','Multiply','Divide','Random Number (0-1)','Numeric Constant'],'Comparison':['Equal?','Greater?','Less?','Select','Max & Min'],'Timing':['Tick Count (ms)','Wait (ms)','Wait Until Next ms Multiple'],
'Array':['Array Size','Index Array','Build Array','Array Max & Min'],'Mathematics':['Numeric','Linear Algebra','Fitting','Probability & Statistics'],'Probability & Statistics':['Mean.vi','Std Deviation and Variance.vi','Histogram.vi'],
'Measurement I/O':['DAQmx - Data Acquisition'],'DAQmx - Data Acquisition':['Create Virtual Channel','Timing','Trigger','Start Task','Read','Write','Stop Task','Clear Task'],
'File I/O':['Write Delimited Spreadsheet','Open/Create/Replace File','TDM Streaming'],'TDM Streaming':['TDMS Open','TDMS Write','TDMS Read','TDMS Close','TDMS File Viewer'],
'Controls':['Numeric','Boolean','String & Path','Array, Matrix & Cluster','Graph','Ring & Enum'],'c:Numeric':['Numeric Control','Numeric Indicator','Knob','Gauge'],'c:Boolean':['Push Button','OK Button','Stop Button','Round LED'],'c:Graph':['Waveform Chart','Waveform Graph','XY Graph'],'c:String & Path':['String Control','String Indicator'],'c:Ring & Enum':['Text Ring','Enum']};
const pre={L1:0};
function make(no,ttl,col,steps,f,DUR){
 const ev=[],lines=[],O={};let ck=3.3,win='home',V={fp:[0,0,1.5],bd:[0,0,1.5]},cur=[900,600],ls=0,ld=0,n=0;
 const E=(k,o={},t=ck)=>{if(!n)t=0;ev.push({t:+t.toFixed(3),k,...o})};
 const scr=(x,y)=>{const v=V[win]||[0,0,1];return[BX+(x-v[0])*v[2],BY+(y-v[1])*v[2]]};
 const A={
  L(sub,fn,gap=.7){const id=`d${no}_${String(++n).padStart(2,'0')}`;ls=ck;ld=DUR[id]||sub.length/13;lines.push({id,x:sub,s:+ck.toFixed(3),e:+(ck+ld).toFixed(3)});ck+=.1;if(fn)fn();ck=Math.max(ck,ls+ld)+gap},
  say(u){ck=Math.max(ck,ls+ld*u)},wait(d){ck+=d},step(i){E('step',{i})},
  home(){win='home';E('win',{w:'home'})},win(w){win=w;E('win',{w})},
  name(s){E('ui',{p:{title:s}})},ui(p){E('ui',{p})},
  view(x,y,z,d=.8){E('view',{w:win,v:[x,y,z],d});V[win]=[x,y,z];ck+=d},view0(w,x,y,z){V[w]=[x,y,z];E('view',{w,v:[x,y,z],d:0})},
  ms(x,y,d=.42){E('cur',{x,y,d});cur=[x,y];ck+=d},mv(x,y,d){const[a,b]=scr(x,y);A.ms(a,b,d)},
  click(b=0){E('click',{b});ck+=b?.32:.2},
  add(o){O[o.id]=o;E('obj',{o:{...o}});if(o.bd)A.add({id:o.id+'_t',w:'bd',k:'term',x:o.bd[0],y:o.bd[1],ty:o.ty||'dbl',dir:o.dir||'out',lab:o.lab,t:o.tt});return o},
  del(...ids){ids.forEach(id=>E('del',{id}))},set(id,p,d=0){Object.assign(O[id],p);E('set',{id,p,d})},
  menu(lv,sx,sy,pal,root='Sağ tık'){const W=pal?316:300,h=38;const x0=Math.max(40,Math.min(sx+6,WR-10-W*lv.length));const M={root,t:ck,pal:!!pal,lv:[]};let y=sy;const slot={k:'menu',m:M};lv.forEach((l,i)=>{const H=l.items.length*h+(pal?36:10);const yy=Math.max(40,Math.min(i?y-20:sy+4,1064-H));const si=l.items.indexOf(l.sel);if(si<0)throw Error('menu '+l.sel+' / '+l.items);const L={x:x0+i*W,y:yy,w:W,items:l.items,ti:l.ti,sel:si,ts:+ck.toFixed(3)};M.lv.push(L);const ry=yy+(pal?36:5)+si*h+h/2;A.ms(L.x+W*.42,ry,i?.42:.36);L.th=+(ck-.08).toFixed(3);ck+=.32;y=ry});E('click',{b:0});ck+=.16;M.e=+ck.toFixed(3);ev.push({t:+M.t.toFixed(3),k:'menu',m:M})},
  lv(root,path){let c=root;return path.map(p=>{const key=root=='Controls'&&c!='Controls'?'c:'+c:c;const r={ti:c,items:PALS[key],sel:p};if(!r.items)throw Error('pal '+key);c=p;return r})},
  pal(path,o){const s=o.k=='while'||o.k=='for'||o.k=='case';o.w=win;const cx=s?o.x:o.x,cy=s?o.y:o.y;A.mv(cx,cy);A.click(1);const[sx,sy]=scr(cx,cy);A.menu(A.lv(win=='fp'?'Controls':'Functions',path),sx,sy,1);
   if(s){A.mv(o.x,o.y,.4);E('click',{b:0,hold:.9});o.grow=.9;A.add(o);A.mv(o.x+o.w_,o.y+o.h_,.9);ck+=.2}else{A.mv(cx,cy,.36);A.click();A.add(o);ck+=.15}},
  ctx(x,y,lv,fn){A.mv(x,y);A.click(1);const[sx,sy]=scr(x,y);A.menu(lv,sx,sy);if(fn)fn();ck+=.15},
  pt(s){if(Array.isArray(s))return s;const[id,p]=s.split('.'),o=O[id];if(!o)throw Error('yok '+s);const dy=+(p.match(/-?\d+$/)||[0])[0],c=p[0];
   if(o.k=='term')return o.dir=='in'?[o.x+40,o.y]:[o.x-40,o.y];if(o.k=='fn')return p=='o'?[o.x+34,o.y]:[o.x-32,o.y+(p=='a'?-16:16)];if(o.k=='cst')return[o.x+cw(o.v,o.ty)/2,o.y];if(o.k=='node')return c=='l'?[o.x-42,o.y+dy]:c=='r'?[o.x+42,o.y+dy]:c=='t'?[o.x+dy,o.y-42]:[o.x+dy,o.y+42];if(o.k=='sr')return[o.x+(c=='l'?-17:17),o.y];if(o.k=='tun')return[o.x+(c=='l'?-10:10),o.y];if(o.k=='case')return[o.x-19,o.qy];if(o.k=='while')return[o.x+o.w_-68,o.y+o.h_-42];throw Error(s)},
  path(a,b,o={}){a=A.pt(a);b=A.pt(b);if(o.p)return[a,...o.p,b];if(Math.abs(a[1]-b[1])<1)return[a,b];const m=o.m??(a[0]+b[0])/2;return[a,[m,a[1]],[m,b[1]],b]},
  link(id,a,b,ty='dbl',o={}){return A.add({id,w:'bd',k:'wire',ty,p:A.path(a,b,o),page:o.page})},
  wire(id,a,b,ty='dbl',o={}){const p=A.path(a,b,o),d=o.d||.55;A.mv(...p[0],o.mv||.38);E('spool',{d:d+.35});A.click();A.add({id,w:'bd',k:'wire',ty,p,page:o.page,grow:d});E('zip');A.mv(...p.at(-1),d);A.click()},
  create(port,what,o,ty,wo={}){const p=A.pt(port);A.ctx(...p,[{items:['Visible Items','Help','Examples','Create','Replace'],sel:'Create'},{items:['Constant','Control','Indicator'],sel:what}],()=>{o.w='bd';A.add(o);const me=what=='Indicator'?[port,o.id+'.i']:[o.id+'.o',port];A.link('w_'+o.id,me[0],me[1],ty||o.ty||'dbl',{...wo,page:o.page})})},
  type(id,f,s,o={}){const q=O[id];const y=o.at?o.at[1]:q.y,x=o.at?o.at[0]:q.x;A.mv(x,y);A.click();A.click();const d=Math.max(.35,s.length*.075);E('set',{id,p:{[f]:s},d,ty:1});q[f]=s;if(O[id+'_t']&&f=='lab'){O[id+'_t'].lab=s;E('set',{id:id+'_t',p:{lab:s}},ck+d)}ck+=d+.25},
  key(s,fn){E('key',{s,d:1.25});ck+=.55;if(fn)fn();ck+=.5},
  ctrlE(){A.key('Ctrl+E',()=>A.win(win=='fp'?'bd':'fp'))},
  arrow(){A.ms(66,136,.5)},
  run(sim,o={}){A.arrow();A.click();E('run',{sim,flow:o.flow,per:o.per});if(o.once){ck+=o.once;E('stop')}},
  runKey(){},halt(id){const o=O[id];A.mv(o.x,o.y,.5);A.click();E('stop')},
  press(id,fn){const o=O[id];A.mv(o.x,o.y,.45);A.click();E('press',{id});if(fn)fn()},
  hl(x,y,w,h,d=1.6){const[a,b]=scr(x,y),z=(V[win]||[0,0,1])[2];E('hl',{x:a,y:b,w:w*z,h:h*z,d})},hls(x,y,w,h,d=1.6){E('hl',{x,y,w,h,d})},
  note(s,x,y,d=2.4){const[a,b]=scr(x,y);E('note',{s,x:a,y:b,d})},
  over(type,o,d){E('over',{type,o,d:type=='hw'&&no>1?d+9:d})},bar(s,d=3){E('bar',{s,d})},br(v){E('ui',{p:{broken:v}})},O,E,get ck(){return ck},set ck(v){ck=v},get left(){return ls+ld-ck}
 };
 f(A);ev.forEach((e,i)=>e.z=i);ev.sort((a,b)=>a.t-b.t||a.z-b.z);return{no,ttl,col,steps,dur:+(ck+1.2).toFixed(3),ev,lines}}
module.exports={make};
if(require.main===module){const LS=require('./lessons.js');let D={};try{D=JSON.parse(fs.readFileSync('dur.json'))}catch{}const only=process.argv.slice(2).map(Number);for(const l of LS)if(!only.length||only.includes(l.no)){const r=make(l.no,l.ttl,l.col,l.steps,l.f,D);r.sub=l.sub;fs.writeFileSync(`d${l.no}.json`,JSON.stringify(r));console.log(l.no,l.ttl,r.dur.toFixed(0)+'s',r.lines.length+' satir','konusma '+r.lines.reduce((s,q)=>s+q.e-q.s,0).toFixed(0))}}

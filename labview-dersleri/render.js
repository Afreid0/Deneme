const {open}=require('./snap.js'),{spawn}=require('child_process'),fs=require('fs');
const F=30,SZ=240,only=process.argv.slice(2),q=[];fs.mkdirSync('seg',{recursive:true});
for(let d=1;d<=6;d++){if(only.length&&!only.includes(''+d))continue;const N=Math.floor(JSON.parse(fs.readFileSync(`d${d}.json`)).dur*F);for(let i=0;i*SZ<N;i++)q.push([d,i,N])}
const tot=q.length,t0=Date.now();let done=0;
async function w(){const{p,close}=await open();let cur=0;while(q.length){const[d,s,N]=q.shift(),n=`${d}_${String(s).padStart(3,'0')}`;if(fs.existsSync(`seg/${n}.mp4`))continue;if(cur!=d){await p.evaluate(n=>load(n),d);cur=d}
 const f=spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','medium','-crf','20','-threads','1','-g','150','-bf','2','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709',`seg/${n}.tmp.mp4`],{stdio:['pipe','inherit','inherit']});const ex=new Promise(r=>f.on('close',r));let last=null,lk='';
 for(let i=s*SZ;i<Math.min(N,(s+1)*SZ);i++){const b=Buffer.from(await p.evaluate(t=>shot(t,.95),i/F+1e-4),'base64');if(!f.stdin.write(b))await new Promise(r=>f.stdin.once('drain',r))}f.stdin.end();const c=await ex;if(c)console.log('HATA',n,c);else fs.renameSync(`seg/${n}.tmp.mp4`,`seg/${n}.mp4`);console.log(`${++done}/${tot} ${n} ${((Date.now()-t0)/1000).toFixed(0)}s`)}await close()}
Promise.all([w(),w(),w(),w()]).then(()=>console.log('BITTI'));

import sys,os,re,difflib,soundfile as sf,json
from tts_lib import *; from script import SC
k,n=int(sys.argv[1]),int(sys.argv[2]); only=sys.argv[3:]
L=[l for s in SC for l in s[2] if not only or l[0] in only][k::n]
t=st(1); r=asr(1); N=lambda s:re.sub(r'[^\w ]','',s.replace('I','ı').replace('İ','i').lower())
def trim(x,sr):
    e=np.abs(x)>.012; i=np.where(e)[0]; a=max(0,i[0]-int(.03*sr)); b=min(len(x),i[-1]+int(.12*sr)); y=x[a:b].copy(); f=int(.015*sr); y[:f]*=np.linspace(0,1,f); y[-f*3:]*=np.linspace(1,0,f*3); return y
for id,sub,say,g in L:
    s=say or sub; best=None
    for tr in range(3):
        x,sr=st_say(t,s,9,1.04,16+tr*4); x=trim(x,sr); h=hear(r,np.pad(x,8000),sr)
        q=difflib.SequenceMatcher(None,N(s),N(h)).ratio()
        if best is None or q>best[0]: best=(q,x,h)
        if q>.9: break
    q,x,h=best; sf.write(f'vo/{id}.wav',x,sr); print(f'{q:.2f} {id} {len(x)/sr:.2f}s | {h}',flush=True)

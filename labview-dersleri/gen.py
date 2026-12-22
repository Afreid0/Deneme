import sys,os,re,json,difflib,soundfile as sf
from tts_lib import *
k,n=int(sys.argv[1]),int(sys.argv[2]);only=sys.argv[3:]
try: old=json.load(open('said.json'))
except Exception: old={}
L=[l for l in json.load(open('say.json')) if (l[0] in only if only else old.get(l[0])!=l[2] or not os.path.exists(f'vo/{l[0]}.wav'))][k::n]
t=st(1);r=asr(1);N=lambda s:re.sub(r'[^\w ]','',s.replace('I','ı').replace('İ','i').lower())
def trim(x,sr):
    i=np.where(np.abs(x)>.012)[0];a=max(0,i[0]-int(.03*sr));b=min(len(x),i[-1]+int(.12*sr));y=x[a:b].copy();f=int(.015*sr);y[:f]*=np.linspace(0,1,f);y[-f*3:]*=np.linspace(1,0,f*3);return y
for id,sub,s in L:
    b=None
    for tr in range(2):
        x,sr=st_say(t,s,9,1.04,14+tr*6);x=trim(x,sr);h=hear(r,np.pad(x,8000),sr);q=max(difflib.SequenceMatcher(None,N(z),N(h)).ratio() for z in(s,sub))
        if b is None or q>b[0]: b=(q,x,h)
        if q>.86: break
    sf.write(f'vo/{id}.wav',b[1],sr);print(f'{b[0]:.2f} {id} {b[2]}',flush=True)

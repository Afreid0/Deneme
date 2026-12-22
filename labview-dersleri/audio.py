import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
import sys
NO=int(sys.argv[1])
SR=48000;TL=json.load(open(f'd{NO}.json'));D=TL['dur'];N=int(D*SR)+SR
R=np.random.default_rng(7)
def flt(x,k,f): return sosfilt(butter(2,f,k,fs=SR,output='sos'),x,axis=0)
mus=np.zeros((N,2),np.float32);sfx=np.zeros((N,2),np.float32);vo=np.zeros(N,np.float32)
def put(b,x,t,g=1,pan=0):
    i=int(t*SR)
    if i<0: x=x[-i:];i=0
    x=x[:max(0,N-i)]
    if x.ndim==1: x=np.stack([x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)],1)*1.2
    b[i:i+len(x)]+=(x*g).astype(np.float32)
def T(d): return np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
def env(n,a,r):
    e=np.ones(n);a=min(int(a*SR),n//2);r=min(int(r*SR),n//2);e[:a]=np.linspace(0,1,a)**1.5;e[n-r:]*=np.linspace(1,0,r)**1.5;return e
def pad(ms,d,br=900):
    t=T(d);o=np.zeros((len(t),2))
    for m in ms:
        for ch in(0,1):
            for dt in(-.06,.05,.0):
                f=hz(m+dt+(ch-.5)*.05);ph=R.random()*6.28
                for h in range(1,6): o[:,ch]+=np.sin(2*np.pi*f*h*t+ph*h)/h**1.7*(1 if f*h<br*2 else .2)
    o*=(.82+.18*np.sin(2*np.pi*.11*t+R.random()*6))[:,None];return flt(o,'low',br)*env(len(t),1.4,2.0)[:,None]*.05
def pluck(m,d=1.6,b=1.):
    t=T(d);f=hz(m);o=sum(np.sin(2*np.pi*f*h*np.sqrt(1+.0004*h*h)*t)*np.exp(-t*(2.6+1.5*h))*b**h/h for h in range(1,7));o*=np.minimum(1,t/.004);return o*.2
def bass(m,d):
    t=T(d);return np.tanh(1.6*(np.sin(2*np.pi*hz(m)*t)+.3*np.sin(4*np.pi*hz(m)*t)))*env(len(t),.02,.15)*.2
def kick(g=1):
    t=T(.5);return np.sin(2*np.pi*(46*t+34*(1-np.exp(-t*30))/30*2.2))*np.exp(-t*9)*g*.5
def hat(): t=T(.07);return flt(R.standard_normal(len(t)),'high',7500)*np.exp(-t*70)*.05
def boomh(d=4.5):
    t=T(d);return (np.sin(2*np.pi*(34*t+20*(1-np.exp(-t*7))/7*2))*np.exp(-t*1.5)*.8+flt(R.standard_normal(len(t)),'low',220)*np.exp(-t*2.4)*1.1)*np.minimum(1,t/.004)
def whoosh(d=.8,f0=400,f1=4500):
    n=int(d*SR);x=R.standard_normal(n);o=np.zeros(n);B=24
    for k in range(B):
        a,b=k*n//B,(k+1)*n//B;u=(k+.5)/B;f=f0*(f1/f0)**np.sin(np.pi*u)
        y=sosfilt(butter(2,[f*.6,f*1.5],'band',fs=SR,output='sos'),x[max(0,a-2000):b+600]);w=np.ones(len(y));y=y[min(2000,a):];m=len(y);f_=min(600,m//2);y[:f_]*=np.linspace(0,1,f_);y[-f_:]*=np.linspace(1,0,f_);o[a:a+m]+=y[:n-a]
    return o*np.sin(np.pi*np.linspace(0,1,n))**1.6*.5
def riser(d):
    t=T(d);u=t/d;return (flt(R.standard_normal(len(t)),'high',1500)*u**3*.16+np.sin(2*np.pi*np.cumsum(110*2**(u*2))/SR)*u**2*.07)
def click(): t=T(.05);return (np.sin(2*np.pi*1900*t)*np.exp(-t*160)+flt(R.standard_normal(len(t)),'high',3000)*np.exp(-t*220)*.5)*.3
def blip(m): t=T(.35);return np.sin(2*np.pi*hz(m)*t)*np.exp(-t*13)*np.minimum(1,t/.003)*.14
def beep(f=880,d=.13): t=T(d);return np.sin(2*np.pi*f*t)*env(len(t),.005,.03)*.22
def key(): t=T(.09);return flt(R.standard_normal(len(t)),'band',[900,3800])*np.exp(-t*60)*.6
# ---- muzik: re minor, 92 bpm
bt=60/92;CH=[[50,57,62,65],[46,53,58,65],[53,60,65,69],[48,55,64,67]];HOPE=[[50,57,62,66],[55,62,66,71],[47,54,62,66],[57,61,64,69]]
def score(a,b,mode,ch=CH):
    t=a;i=0;bar=4*bt
    while t<b-.3:
        d=min(2*bar,b-t+1);c=ch[i%4];br={'low':600,'calm':1000,'drive':1300,'big':2400}[mode]
        put(mus,pad([c[0]-12]+c,d+1.8,br),t-.4,{'low':.75,'calm':.8,'drive':.75,'big':1.15}[mode])
        for q in range(int(d/bt*2)):
            tt=t+q*bt/2
            if tt>b-.4: break
            pat=[0,2,3,1,2,3,1,3][q%8];n=c[pat]+12
            if mode=='calm' and q%2==0 or mode in('drive','big'): put(mus,pluck(n+(12 if q%16 in(6,14) else 0),1.5,.75),tt,.33 if mode!='big' else .5,.5*np.sin(q*1.7))
            if mode in('drive','big'):
                if q%4==0: put(mus,kick(),tt,.55 if mode=='drive' else .85)
                if q%2==1: put(mus,hat(),tt,.7,.3)
                if q%8 in(0,3,6): put(mus,bass(c[0]-12,bt*.9),tt,.5)
            elif mode=='calm' and q%8==0: put(mus,bass(c[0]-12,bt*2.5),tt,.38)
        t+=d;i+=1
# ---- ders: sakin zemin + arayuz sesleri
R=np.random.default_rng(NO)
hw=[e['t'] for e in TL['ev'] if e['k']=='over' and e['type']=='hw'][-1]
put(sfx,whoosh(1.5,250,2500),.02,.45);put(sfx,boomh(3.5),.45,.3);put(sfx,whoosh(.75),2.65,.45)
g=next(e for e in TL['ev'] if e['k']=='over');ga=g['t']+g['d']
score(.2,ga,'calm',HOPE);score(ga,hw,'low');score(hw,D-1.2,'calm',HOPE)
for e in TL['ev']:
    t=e['t'];k=e['k']
    if k=='click': put(sfx,click(),t,.6)
    elif k=='key': put(sfx,key(),t+.45,.7);put(sfx,key(),t+.52,.6)
    elif k=='step' : put(sfx,blip(74),t,.6);put(sfx,blip(81),t+.08,.45)
    elif k=='zip': put(sfx,blip(69),t+.45,.25)
    elif k=='run': put(sfx,blip(69),t,.8);put(sfx,blip(76),t+.09,.8)
    elif k=='stop': put(sfx,blip(64),t,.5)
    elif k=='set' and e.get('ty'):
        for i in range(max(1,int(e['d']/.09))): put(sfx,key(),t+i*.09+R.random()*.02,.35)
    elif k=='ui' and e['p'].get('broken')==1: put(sfx,beep(196,.16),t,.25)
# ---- anlatici
for l in TL['lines']:
    x,sr=sf.read(f"vo/{l['id']}.wav",dtype='float32');x=resample_poly(x,160,147);x=x/np.sqrt((x[np.abs(x)>.02]**2).mean())*.13;q=int(l['s']*SR);vo[q:q+len(x)]+=x
vo=flt(vo,'high',70);low=flt(vo,'low',180);pres=flt(vo,'high',3500);vo=vo+low*.25+pres*.22
a=np.abs(vo);e=np.sqrt(np.convolve(vo**2,np.ones(960)/960,'same'));g=np.minimum(1,(np.maximum(e,1e-5)/.14)**-.35);vo=np.tanh(vo*g*1.15)
def verb(d,dec): t=T(d);return flt(np.stack([R.standard_normal(len(t)) for _ in(0,1)],1),'low',5200)*np.exp(-t*dec)[:,None]*.02
h=verb(2.6,2.2);w=lambda x:np.stack([fftconvolve(x[:,c],h[:,c])[:N] for c in(0,1)],1)
mus=mus+.55*w(mus);sfx=sfx+.35*w(sfx);hv=verb(.8,8);v2=np.stack([vo+.16*fftconvolve(vo,hv[:,c])[:N] for c in(0,1)],1)
k=int(.25*SR);act=(e>.012).astype(float);cs=np.cumsum(np.pad(act,(k,k)));act=np.clip((cs[2*k:]-cs[:-2*k])[:N]/k,0,1);act=np.pad(act,(0,N-len(act)));duck=1-.68*act;ds=1-.35*act
mix=v2*1.0+mus*duck[:,None]*.42+sfx*ds[:,None]*.62
mix=np.tanh(mix*1.05)[:int(D*SR)];f=int(1.2*SR);mix[-f:]*=np.linspace(1,0,f)[:,None]
sf.write(f'mix{NO}.wav',mix,SR,subtype='PCM_24');print(NO,'peak',abs(mix).max())

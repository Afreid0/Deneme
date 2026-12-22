import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
import re
from script import SC
SR=48000;TL=json.load(open('timeline.json'));D=TL['dur'];N=int(D*SR)+SR;L=TL['L'];SS={s['id']:s for s in TL['sc']}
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
P=lambda i,o=0:L[i]['s']+o
E=lambda i,o=0:L[i]['e']+o

def W(id,w): l=L[id];return l['s']+(l['e']-l['s'])*l['x'].index(w)/len(l['x'])
def noise(n): return np.stack([R.standard_normal(n) for _ in(0,1)],1)
wind=(flt(noise(N),'low',480)*(.55+.45*np.sin(2*np.pi*.11*np.arange(N)/SR)*np.sin(2*np.pi*.037*np.arange(N)/SR))[:,None])
def windon(a,b,g,fi=1.2,fo=.8):
    i,j=int(a*SR),min(N,int(b*SR));sfx[i:j]+=(wind[i:j]*env(j-i,fi,fo)[:,None]*g).astype(np.float32)
def rotor(d,up=0,g=1,fo=.4,fi=.2):
    n=int(d*SR);t=np.arange(n)/SR;s=np.clip(t/up,.05,1)**1.3 if up else np.ones(n);f=(118+5*np.sin(2*np.pi*.7*t)+3*np.sin(2*np.pi*2.3*t))*s;x=0
    for k,det in enumerate((1,1.013,.988,1.027)):
        ph=2*np.pi*np.cumsum(f*det)/SR;x=x+sum(np.sin(ph*h+k)/h**1.15 for h in range(1,9))
    x=np.tanh(x*.16)*.16+flt(R.standard_normal(n),'band',[500,2600])*.05*(1+.6*np.sin(2*np.pi*np.cumsum(f*2)/SR));return (x*s*env(n,fi,fo)*g)
PZ=P('p5',.15);RES=P('j2',-.1);T1=E('p8',.5)
# prolog
windon(0,PZ+.05,.16,2,.03);put(mus,pad([38,45,50],P('p3')+1,420),.5,1.1);put(mus,pad([50,57,62,65],P('p3')-P('p2')+2,900),P('p2'),.55)
put(sfx,rotor(P('p4')-P('p3')-1.0,3.2,.8,.15),P('p3',1.3));put(sfx,rotor(PZ-P('p4')+.2,0,1.0,.03),P('p4',-.2))
for k in range(3): put(sfx,beep(1320,.06),P('p3',.45+k*.22),.35)
score(P('p4',-.2),PZ+.3,'drive');put(mus,riser(2.6),PZ-2.6,1.0)
i=int(PZ*SR);mus[i:i+int(5*SR)]*=0;f=int(.03*SR);mus[i-f:i]*=np.linspace(1,0,f)[:,None]
put(sfx,boomh(5),PZ,1.1);x=whoosh(1.1,3000,300);put(sfx,x,PZ-.05,.6)
k=0;t=PZ+1.4
while t<P('p7',-.1): put(sfx,click(),t,.35);put(sfx,blip(50),t,.5);t+=bt*2
put(mus,pad([38,50,57],T1-PZ-1,380),PZ+1.2,.9)
for o in(.2,.5,.8,1.1,1.4): put(sfx,click(),P('p7',o),.6);put(sfx,whoosh(.6,300,1500),P('p7',o),.25)
put(mus,riser(2.0),T1-1.6,1.2);put(sfx,boomh(),T1+.4,1.1);score(T1+.4,SS['mak']['s'],'big')
# masalar
modes=dict(mak='drive',hav='drive',elk='calm',bil='drive',mek='low',ins='calm',kim='calm',biy='low',end='drive')
KEY=[CH,CH,[[43,50,55,58],[46,53,58,62],[41,48,53,57],[48,55,60,64]],CH,CH,HOPE,[[43,50,55,58],[46,53,58,62],[41,48,53,57],[48,55,60,64]],[[38,50,57,60],[46,50,57,62]]*2,CH]
for q,(s,m) in enumerate(modes.items()):
    a,b=SS[s]['s'],SS[s]['e'];put(sfx,whoosh(1.3,250,3200),a-.05,.75);put(sfx,boomh(3),a+.55,.42);score(a+.5,b+.1,m,KEY[q]);put(mus,riser(1.0),b-.9,.45)
for n_,r_,id,w in re.findall(r"\['([^']+)','([^']+)','([a-i]\d)','([^']+)'\]",open('desks.js').read()):
    t=W(id,w)-.05;put(sfx,blip(74),t,.8);put(sfx,blip(81),t+.07,.6)
for k in range(18): put(sfx,click(),SS['mak']['s']+.6+k*.16,.22)
for k in range(24): put(sfx,click(),W('c2','kart')+k*.1,.2)
for k in range(60): put(sfx,key(),P('d1',.3)+k*.11+R.random()*.05,.16)
put(sfx,flt(noise(int(12*SR)),'band',[300,1400])*env(int(12*SR),2.5,2)[:,None]*.05,P('b1',.8),1)
put(sfx,rotor(E('e3')-P('e1')+1.5,0,.33,1.5),P('e1'));put(sfx,beep(196,.2),P('d3',2.6),.6)
for k in range(int((SS['biy']['e']-P('h1'))/1.5)): put(sfx,kick(),P('h1')+k*1.496,.75);put(sfx,kick(),P('h1')+k*1.496+.28,.45)
# son
s=SS['son']['s'];put(mus,pad([38,45,50,57],RES-s,600),s,1.1);put(sfx,boomh(3),s+.1,.6)
for o in(.3,.6,.9,1.2,1.5): put(sfx,click(),P('j1',o),.6)
put(mus,riser(1.6),RES-1.6,1.3);put(sfx,boomh(5),RES,1.1);windon(RES,L['k1']['s'],.17,.05,2.5);put(sfx,rotor(7.0,.7,1.0,.6),RES);put(sfx,rotor(4.8,0,.55,1.4),RES+7.0)
score(RES,RES+7.6,'big',HOPE);score(RES+7.6,SS['karar']['s'],'calm',HOPE)
put(sfx,flt(R.standard_normal(int(.35*SR)),'low',700)*np.exp(-T(.35)*14)*.8,RES+10.3,.8)
score(SS['karar']['s'],P('k5',-.2),'calm',CH);score(P('k5',-.2),P('k6',-.4),'drive',HOPE);score(P('k6',-.4),P('k7',-.3),'calm',CH);score(P('k7',-.3),D-1.5,'big',HOPE);windon(P('k7',-.3),D,.06,1.5,2)
for i_ in('k2','k3','k4'): put(sfx,blip(74),P(i_,.1),.9);put(sfx,blip(81),P(i_,.18),.6)
for x_ in('k5','k6','k7'): put(sfx,whoosh(.8),P(x_,-.6),.4)
for k in range(9): put(sfx,click(),P('k5',-.1+k*.09),.4)
# ---- anlatici
for s in SC:
    for id,*_ in s[3]:
        x,sr=sf.read(f'vo/{id}.wav',dtype='float32');x=resample_poly(x,160,147);x=x/np.sqrt((x[np.abs(x)>.02]**2).mean())*.13;put2=int(P(id)*SR);vo[put2:put2+len(x)]+=x
vo=flt(vo,'high',70);low=flt(vo,'low',180);pres=flt(vo,'high',3500);vo=vo+low*.25+pres*.22
a=np.abs(vo);e=np.sqrt(np.convolve(vo**2,np.ones(960)/960,'same'));g=np.minimum(1,(np.maximum(e,1e-5)/.14)**-.35);vo=np.tanh(vo*g*1.15)
def verb(d,dec): t=T(d);return flt(np.stack([R.standard_normal(len(t)) for _ in(0,1)],1),'low',5200)*np.exp(-t*dec)[:,None]*.02
h=verb(2.6,2.2);w=lambda x:np.stack([fftconvolve(x[:,c],h[:,c])[:N] for c in(0,1)],1)
mus=mus+.55*w(mus);sfx=sfx+.35*w(sfx);hv=verb(.8,8);v2=np.stack([vo+.16*fftconvolve(vo,hv[:,c])[:N] for c in(0,1)],1)
k=int(.25*SR);act=(e>.012).astype(float);cs=np.cumsum(np.pad(act,(k,k)));act=np.clip((cs[2*k:]-cs[:-2*k])[:N]/k,0,1);act=np.pad(act,(0,N-len(act)));duck=1-.68*act;ds=1-.35*act
mix=v2*1.0+mus*duck[:,None]*.5+sfx*ds[:,None]*.62
mix=np.tanh(mix*1.05)[:int(D*SR)];f=int(1.2*SR);mix[-f:]*=np.linspace(1,0,f)[:,None]
sf.write('mix.wav',mix,SR,subtype='PCM_24');r=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
print('peak',abs(mix).max())

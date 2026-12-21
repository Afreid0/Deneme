import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
from script import SC
SR=48000;TL=json.load(open('../film/timeline.json'));D=TL['dur'];N=int(D*SR)+SR;L=TL['L'];SS={s['id']:s for s in TL['sc']}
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
ig=E('n1',.3);bm=ig+3.5;ig2=E('m1',.3)
put(mus,pad([38,45,50],ig+1.5,420),0,1.2);put(mus,pad([57,62,65],P('p3')-P('p2')+4,900),P('p2'),.45)
for k in range(int((ig-P('p3'))/(bt))): put(mus,kick(),P('p3')+k*bt,.35+.03*k)
put(mus,pad([38,45],P('p8')-bm,300),bm+1.8,.8);put(mus,riser(E('p8',.2)-P('p8',.5)),P('p8',.5),.7)
put(mus,pad([38,50,57,62,65,69],6.5,2200),E('p8',.1),1.5);put(sfx,boomh(),E('p8',.2),.75)
modes=dict(dunya='calm',kablo='calm',akis='low',dongu='drive',karar='drive',paket='calm',gercek='calm',ikidongu='drive')
for s,m in modes.items():
    a,b=SS[s]['s'],SS[s]['e'];put(sfx,whoosh(1.5,250,2500),a+.02,.5);put(sfx,boomh(3.5),a+.45,.42);put(sfx,whoosh(.75),a+2.65,.5)
    score(a+2.9,b-.2,m);put(mus,riser(1.2),b-1.1,.5)
    if m=='low': score(P('c6'),b-.2,'calm')
score(SS['final']['s'],P('i7',.2),'drive');put(mus,riser(2.2),P('i7'),.8)
put(mus,pad([38,45,50,57],ig2-P('i8')+1,700),P('i8',-.4),1.1)
for k in range(int((ig2-P('i8'))/(bt/1))): put(mus,kick(),P('i8')+k*bt,.3+.035*k)
for k in range(int(3.1/(bt/2))): put(mus,bass(38+(k//4),bt*.4),ig2+k*bt/2,.6);put(mus,kick(),ig2+k*bt/2,.6)
put(mus,riser(1.5),ig2+1.75,1.4)
score(ig2+4.6,P('i12',-.4),'big',HOPE);score(P('i12',-.3),SS['sira']['s'],'low');put(sfx,boomh(),ig2+4.6,.45)
score(SS['sira']['s'],P('j5'),'calm',HOPE);put(mus,riser(E('j5',.6)-P('j5')),P('j5'),.8);z=E('j5',.7);put(sfx,boomh(),z,.7);score(z,D-1.4,'big',HOPE)
# ---- efektler
wind=flt(R.standard_normal((N,2)),'low',420)*(.6+.4*np.sin(2*np.pi*.13*np.arange(N)/SR))[:,None]*.05
for a,b in[(0,bm),(P('i8',-.4),P('i12'))]:
    i,j=int(a*SR),int(b*SR);sfx[i:j]+=(wind[i:j]*env(j-i,1.5,.4)[:,None]).astype(np.float32)
for k in range(12):
    for ch in range(4): put(sfx,np.sin(2*np.pi*(4300+k%3*130)*T(.03))*env(int(.03*SR),.005,.01)*.012,.6+k*1.05+ch*.05,1,-.6+.1*k)
for i in('n3','n2','n1','m3','m2','m1'): put(sfx,beep(),P(i,-.12),.8);put(sfx,boomh(1.6),P(i,-.1),.35)
def engine(d,surge,cut):
    n=int(d*SR);t=np.arange(n)/SR;x=np.stack([R.standard_normal(n) for _ in(0,1)],1);lo=flt(x,'low',130)*3.4;mi=flt(x,'band',[130,900])*1.1;hi=flt(x,'high',2200)*.28;am=1+.35*flt(R.standard_normal(n),'low',14)*9
    s=1+np.clip((t-surge)/1.1,0,1)**2*.8;y=np.tanh((lo+mi*s[:,None]+hi*s[:,None])*am[:,None]*.75)*np.minimum(1,t/.06)[:,None]*s[:,None]*.42
    if cut: y*=np.where(t<cut,1,np.exp(-(t-cut)/.13))[:,None]
    return y
put(sfx,engine(3.52,2.4,None),ig,1.9);put(sfx,boomh(2),ig,.8);put(sfx,boomh(6),bm,1.35)
t=T(3.2);put(sfx,np.tanh(flt(R.standard_normal((len(t),2)),'low',1400)*np.exp(-t*1.7)[:,None]*3)*.75,bm,1)
t=T(6);put(sfx,np.sin(2*np.pi*3150*t)*np.exp(-t*.9)*.035*np.minimum(1,t/.4),bm+.5,1)
for k in range(5): put(sfx,beep(1500,.06),ig+2.45+k*.2,.35)
put(sfx,engine(5,2.4,3.2),ig2,1.7);put(sfx,boomh(2),ig2,.7)
for k in range(4): put(sfx,beep(1320,.1),ig2+3.1+k*.16,.8)
t=T(.5);put(sfx,(np.sin(2*np.pi*170*t)*np.exp(-t*16)+np.sin(2*np.pi*930*t)*np.exp(-t*13)*.5+flt(R.standard_normal(len(t)),'high',2000)*np.exp(-t*50)*.5)*.9,ig2+3.2,.9)
t=T(3.4);put(sfx,flt(R.standard_normal((len(t),2)),'high',2600)*(np.exp(-t*1.3)*np.minimum(1,t/.08))[:,None]*.16,ig2+3.25,1)
for i,o in[('a4',0),('b2',.1),('b2',1.7),('b3',.1),('b3',.6),('b4',0),('b4',.4),('b7',0),('b8',0),('b9',0),('b10',0),('b11',.1),('d3',0),('d6',0),('d7',0),('d9',.1),('d11',.2),('e4',.2),('e6',2.75),('e6',3.27),('e6',3.79),('e6',4.31),('f3',0),('f3',.42),('f3',.84),('f3',1.26),('f3',1.7),('f4',3.2),('g4',0),('g5',0),('g6',0),('g7',0),('g8',0),('i2',0),('i3',0),('i4',0),('i5',0),('i6',0),('i13',.2),('i13',.7),('i13',1.2),('j2',0),('j3',0),('j4',0)]: put(sfx,click(),P(i,o),.55)
for i,o,m in[('b5',1.0,74),('b5',2.0,77),('b5',2.95,81),('c2',3.1,81),('c4',1.2,74),('c5',.55,81),('c8',1.9,84),('c9',.9,79),('d4',2.6,69),('f5',.6,81),('g12',3.4,81),('j4',3.3,81)]: put(sfx,blip(m),P(i,o),1);put(sfx,blip(m+7),P(i,o+.07),.6)
for i,o in[('b12',1.0),('b12',2.9),('g9',2.3),('h2',1.8),('h2',4.4),('g11',2.0)]: put(sfx,beep(196,.22),P(i,o),.8)
put(sfx,beep(311,.18),P('e5',-.05),.6);put(sfx,beep(311,.18),P('e2',2.6),.6)
for i in range(8): put(sfx,blip(62+i*2),P('d1',1.7+i*.4),.35)
for tt in(E('a7',-.25),E('a7',-.2),P('b14',.55),P('b14',.6)): put(sfx,key(),tt,.7)
for tt in(E('a7',.35),P('a5',.9),E('i7',.15),P('e5',-.15),P('d3',-.2),P('b6',.9),P('i1',-.2)): put(sfx,whoosh(1.0,300,2600),tt,.45)
# ---- anlatici
for s in SC:
    for id,*_ in s[2]:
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
i=lambda a,b:slice(int(a*SR),int(b*SR))
print('vo',r(v2[i(P('b3'),E('b3'))]),'mus duck',r((mus*duck[:,None]*.5)[i(P('b3'),E('b3'))]),'sfx motor',r(sfx[i(ig+1,ig+2)]*.62),'boom',r(sfx[i(bm,bm+.5)]*.62),'mus final',r(mus[i(z,z+5)]*.5),'peak',abs(mix).max())

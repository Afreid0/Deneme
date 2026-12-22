import json,os,soundfile as sf
from script import SC
t=0;S=[];L={}
for n,pre,post,ls in SC:
    s=t;t+=pre
    for id,x,g in ls:
        d=sf.info(f'vo/{id}.wav').duration if os.path.exists(f'vo/{id}.wav') else len(x)/14;L[id]=dict(s=round(t,3),e=round(t+d,3),x=x);t+=d+g
    t+=post;S.append(dict(id=n,s=round(s,3),e=round(t,3)))
json.dump(dict(dur=round(t,3),sc=S,L=L),open('timeline.json','w'),ensure_ascii=False);print(round(t,1),[(x['id'],round(x['e']-x['s'])) for x in S])

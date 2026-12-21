import json,soundfile as sf
from script import SC
t=0;out=[];L={}
for name,o,lines in SC:
    s=t;t+=o['pre']
    for id,sub,say,g in lines:
        d=sf.info(f'vo/{id}.wav').duration;L[id]=dict(s=round(t,3),e=round(t+d,3),x=sub);t+=d+g
    t+=o['post'];out.append(dict(id=name,s=round(s,3),e=round(t,3)))
json.dump(dict(dur=round(t,3),fps=30,sc=out,L=L),open('../film/timeline.json','w'),ensure_ascii=False)
print(t); [print(x) for x in out]

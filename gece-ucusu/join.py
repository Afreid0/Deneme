import json,subprocess as S,sys,re,glob,os
f=lambda t:'%02d:%02d:%02d,%03d'%(t//3600,t%3600//60,t%60,round(t%1*1000)%1000)
def srt():
    D=json.load(open('timeline.json'));o=[]
    for l in D['L'].values():
        parts=[];cur=''
        for s in re.split(r'(?<=[.?!]) ',l['x']):
            if cur and len(cur)+len(s)>84: parts.append(cur);cur=s
            else: cur=(cur+' '+s).strip()
        parts.append(cur);T=sum(map(len,parts));t=l['s'];d=l['e']-l['s']
        for p in parts:
            e=t+d*len(p)/T;w=p
            if len(p)>44:
                k=min((abs(i-len(p)/2),i) for i,ch in enumerate(p) if ch==' ')[1];w=p[:k]+'\n'+p[k+1:]
            o.append(f"{len(o)+1}\n{f(t)} --> {f(e)}\n{w}\n");t=e
    return D,'\n'.join(o)
os.makedirs('out',exist_ok=True)
D,s=srt();n='';b='out/GECE_UCUSU';open(b+'.srt','w').write(s)
if len(sys.argv)<2:
    seg=sorted(glob.glob('seg/???.mp4'));assert len(seg)==-(-int(D['dur']*30)//240),len(seg)
    open(f'l{n}.txt','w').write(''.join(f"file '{x}'\n" for x in seg))
    e=S.run(['ffmpeg','-hide_banner','-i',f'mix{n}.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    I=float(re.findall(r'I:\s+(-[\d.]+) LUFS',e)[-1]);g=-15-I
    S.run(['ffmpeg','-loglevel','error','-y','-f','concat','-i',f'l{n}.txt','-i',f'mix{n}.wav','-i',b+'.srt','-map','0:v','-map','1:a','-map','2:s','-c:v','copy','-af',f'volume={g}dB,alimiter=limit=0.75:level=0','-c:a','aac','-b:a','192k','-ar','48000','-c:s','mov_text','-metadata:s:s:0','language=tur','-metadata:s:a:0','language=tur','-metadata','title=GECE UÇUŞU: Hangi mühendis hangi yazılımı bilmeli?','-movflags','+faststart',b+'.mp4'],check=True)
    e=S.run(['ffmpeg','-hide_banner','-i',b+'.mp4','-map','0:a','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    d=S.run(['ffprobe','-v','error','-show_entries','stream=codec_type,duration,nb_frames','-of','csv=p=0',b+'.mp4'],capture_output=True,text=True).stdout.split()
    bad=S.run(['ffmpeg','-v','error','-i',b+'.mp4','-map','0:v','-f','null','-'],capture_output=True,text=True).stderr
    print(n,d,re.findall(r'I:\s+(-[\d.]+) LUFS',e)[-1],'peak',re.findall(r'Peak:\s+(-?[\d.]+)',e)[-1],os.path.getsize(b+'.mp4')//2**20,'MB','decode:',bad[:200] or 'temiz')

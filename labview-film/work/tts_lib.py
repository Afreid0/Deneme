import sherpa_onnx as so, numpy as np, glob
from scipy.signal import resample_poly
import os; M=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../models/')
def st(th=2):
    d=M+'x_st/'
    c=so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(
      duration_predictor=d+'duration_predictor.int8.onnx',text_encoder=d+'text_encoder.int8.onnx',vector_estimator=d+'vector_estimator.int8.onnx',
      vocoder=d+'vocoder.int8.onnx',tts_json=d+'tts.json',unicode_indexer=d+'unicode_indexer.bin',voice_style=d+'voice.bin'),num_threads=th))
    return so.OfflineTts(c)
def st_say(t,text,sid,speed=1.0,steps=16,lang='tr'):
    g=so.GenerationConfig(); g.sid=sid; g.speed=speed; g.num_steps=steps; g.extra={'lang':lang}
    a=t.generate(text,g); return np.array(a.samples,dtype=np.float32),a.sample_rate
def piper(v,th=2):
    d=M+f'x_{v}/'
    return so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(vits=so.OfflineTtsVitsModelConfig(model=glob.glob(d+'*.onnx')[0],lexicon='',tokens=d+'tokens.txt',data_dir=d+'espeak-ng-data'),num_threads=th)))
def asr(th=2):
    d=M+'x_wh/small-'
    return so.OfflineRecognizer.from_whisper(encoder=d+'encoder.int8.onnx',decoder=d+'decoder.int8.onnx',tokens=d+'tokens.txt',language='tr',task='transcribe',num_threads=th)
def hear(r,x,sr):
    x=resample_poly(x,16000,sr) if sr!=16000 else x
    s=r.create_stream(); s.accept_waveform(16000,x.astype(np.float32)); r.decode_stream(s); return s.result.text.strip()

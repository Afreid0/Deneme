# AKIŞ: LabVIEW, baştan sona

Kodla çizilen 8 dk 36 sn'lik Türkçe LabVIEW filmi (1080p, 30 fps).

- `film/`: sahneler (Canvas 2D). `night.js` test standı, `lv.js` LabVIEW çizim kiti, `scenes*.js` bölümler
- `work/script.py`: anlatım metni ve duraklar
- `work/audio.py`: müzik, efekt ve miks

## Yeniden üretme (`work/` içinden)

1. `(cd ../film && npm install)`; Python: `sherpa-onnx numpy scipy soundfile`; Node: `playwright`; `ffmpeg`
2. `../models/x_st` (sherpa-onnx-supertonic-3-tts-int8) ve `../models/x_wh` (sherpa-onnx-whisper-small): k2-fsa/sherpa-onnx sürümlerinden
3. `mkdir -p vo seg && python gen.py 0 1` seslendirme (tek satır için sonuna kimlik: `python gen.py 0 1 b3`)
4. `python timeline.py && python audio.py`
5. `node render.js` (parça yenilemek için: `node render.js 11 12`), sonra `bash join.sh`

Önizleme: `node snap.js out.jpg 3 b3+1 e5+2` (satır kimliği + saniye).

Ses modeli Supertonic 3, OpenRAIL-M lisanslıdır.

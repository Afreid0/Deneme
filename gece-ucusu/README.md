# GECE UÇUŞU: Hangi mühendis hangi yazılımı bilmeli?

Kodla çizilen Türkçe kısa film (5:02, 1080p, 30 fps). Bir kan taşıma drone'u dokuz mühendislik masasında kendi yazılımının ekranıyla görünür.

- `script.py`: anlatım metni, okunuşlar, beklemeler
- `drone.js`: 3B drone (katı, tel, gerilme, saydam, karakter görünümleri)
- `world.js`: fırtına, köy, kalkış, iniş
- `desks.js`: dokuz masa, yazılım listeleri (`CH`, `TAB`), kapanış
- `audio.py`: müzik ve efektler (tamamı kodla üretilir)

## Yeniden üretme

1. `npm install`; Python: `sherpa-onnx numpy scipy soundfile`; Node: `playwright`; `ffmpeg`
2. `models/x_st` (sherpa-onnx-supertonic-3-tts-int8) ve `models/x_wh` (sherpa-onnx-whisper-small): k2-fsa/sherpa-onnx sürümlerinden
3. `mkdir -p vo seg out && python gen.py 0 1` (tek satır: `python gen.py 0 1 b2`), ardından `python timeline.py`
4. `python audio.py`, `node render.js`, `python join.py`, `node thumb.js`

Önizleme: `node snap.js out.jpg 4 mak:hav:8` (iki an arasında 8 kare) ya da `node snap.js out.jpg 3 a2.e j2+5`.

Metindeki yazılım adları değişirse `desks.js` içindeki `CH` anahtar kelimeleri de değişmeli; bulunamazsa hata verir.

Ses modeli Supertonic 3, OpenRAIL-M lisanslıdır. Fontlar OFL-1.1.

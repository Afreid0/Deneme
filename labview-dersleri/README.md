# LabVIEW Dersleri (6 video)

İmleci takip ederek ilerlenen, kodla çizilen Türkçe LabVIEW dersleri (1080p, 30 fps). Ekran, gerçek LabVIEW kaydı değil çizimdir.

1. İlk VI · 2. Döngü ve grafik · 3. Karar ve alarm · 4. SubVI ve dizi · 5. Durum makinesi · 6. DAQ ve kayıt

- `lessons.js`: anlatım metni ve imleç hareketleri (içeriği değiştirmek için burası)
- `build.js`: metni ve hareketleri zaman çizelgesine çevirir; menü ve palet listeleri de burada
- `ders.js`: LabVIEW penceresi çizimi; `sims.js`: çalıştırma sırasındaki değerler; `lib.js`, `lv.js`: çizim kiti
- `speak.js`: İngilizce terimlerin okunuşları

## Yeniden üretme

1. `npm install`; Python: `sherpa-onnx numpy scipy soundfile`; Node: `playwright`; `ffmpeg`
2. `models/x_st` (sherpa-onnx-supertonic-3-tts-int8) ve `models/x_wh` (sherpa-onnx-whisper-small): k2-fsa/sherpa-onnx sürümlerinden
3. `node build.js && node speak.js && mkdir -p vo && python gen.py 0 1` (tek satır: `python gen.py 0 1 d3_04`)
4. Metin değiştiyse `dur.json` içindeki satır sürelerini yeni wav sürelerine göre güncelle, `node build.js` tekrar
5. `python audio.py N`, `node render.js N`, `python join.py N` (N: ders numarası)

Önizleme: `node snap.js 3 out.jpg 4 d3_05+2 d3_08+3` ya da `node snap.js 3 out.jpg 5 /40` (40 eşit aralıklı kare).

Küçük resimler: `node thumb.js` (`out/kapak_N.png`, 1280x720).

Video açıklamaları: `node desc.js` (`out/aciklama_N.txt`).

Ses modeli Supertonic 3, OpenRAIL-M lisanslıdır.

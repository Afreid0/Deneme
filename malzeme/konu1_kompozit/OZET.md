# Konu 1 — Kompozit kanat kaplaması (Cihan için)

> Sayılar `konu1_kompozit/clt.py` ile hesaplandı → `clt_sonuclar.csv`, grafik `ozgul_ozellikler.png`.
> Malzeme verileri: Kaw, *Mechanics of Composite Materials*, 2. baskı (2006), Tablo 2.1 (Tsai & Hahn, 1980). **Göndermeden önce kitaptaki tabloyla karşılaştırın.**

## Başlık
Küçük İHA Kanat Kaplamalarında Lif Türü ve Katman Diziliminin Rijitlik ve Dayanıma Etkisi: Klasik Laminat Teorisi ile Karşılaştırmalı Bir İnceleme

## Özet
Kompozit malzemeler, yüksek özgül rijitlik ve dayanımları nedeniyle küçük insansız hava araçlarının (İHA) kanat yapılarında giderek daha fazla kullanılmaktadır; ancak bu avantaj seçilen lif türüne ve katman dizilimine (stacking sequence) güçlü biçimde bağlıdır. Bu çalışmada karbon/epoksi (T300/5208), cam/epoksi (Scotchply 1002) ve bor/epoksi (B(4)/5505) malzemelerinden oluşan sekiz katmanlı simetrik laminatlar, dört dizilim için ([0]₈, [0/90]₂ₛ, [±45]₂ₛ ve kuazi-izotropik [0/±45/90]ₛ) klasik laminat teorisi (Classical Lamination Theory) ile incelenmiştir. Efektif düzlem içi elastik özellikler hesaplanmış, çekme, basma ve kayma yükleri altında ilk katman hasarı (first-ply failure) Tsai-Wu kriteri ile belirlenmiştir. Sonuçlar alüminyum 6061-T6 ile karşılaştırılmıştır. Tek yönlü karbon/epoksi laminat, alüminyuma göre 4,5 kat, kuazi-izotropik karbon/epoksi laminat ise 1,7 kat daha yüksek özgül rijitlik (E/ρ) sağlamıştır. Cam/epoksi laminatların özgül rijitliği ise incelenen tüm dizilimlerde alüminyumun altında kalmıştır. [0/90]₂ₛ karbon/epoksi laminatın çekme ilk katman hasar dayanımı (373 MPa), 90° katmanlardaki enine çatlama nedeniyle tek yönlü laminata (1500 MPa) göre %75 daha düşüktür. [±45]₂ₛ dizilimi en yüksek kayma modülünü (karbon/epoksi için 46,6 GPa; tek yönlü laminatta 7,2 GPa) vermiş ve burulma rijitliği gereken bölgeler için uygun bulunmuştur. Sonuçlar, kanat kaplamalarında yalnızca malzeme değil dizilim seçiminin de belirleyici olduğunu, eğilme yükü taşıyan bölgelerde 0°, burulma yükü taşıyan bölgelerde ±45° katmanlarının birlikte kullanılması gerektiğini göstermektedir.

**Anahtar Kelimeler:** kompozit malzemeler, klasik laminat teorisi, Tsai-Wu, İHA, katman dizilimi

## Abstract
Composite materials are increasingly used in the wing structures of small unmanned aerial vehicles (UAVs) owing to their high specific stiffness and strength; however, this advantage depends strongly on fiber type and stacking sequence. In this study, eight-ply symmetric laminates of carbon/epoxy (T300/5208), glass/epoxy (Scotchply 1002) and boron/epoxy (B(4)/5505) are analyzed for four stacking sequences ([0]₈, [0/90]₂ₛ, [±45]₂ₛ and quasi-isotropic [0/±45/90]ₛ) using classical lamination theory. Effective in-plane elastic properties are calculated, and first-ply failure under tension, compression and shear is determined with the Tsai-Wu criterion. Results are compared with aluminum 6061-T6. The unidirectional carbon/epoxy laminate provides 4.5 times, and the quasi-isotropic carbon/epoxy laminate 1.7 times, the specific stiffness (E/ρ) of aluminum, whereas the specific stiffness of glass/epoxy laminates remains below that of aluminum for all stacking sequences examined. The tensile first-ply failure strength of the [0/90]₂ₛ carbon/epoxy laminate (373 MPa) is 75% lower than that of the unidirectional laminate (1500 MPa) owing to transverse cracking in the 90° plies. The [±45]₂ₛ sequence gives the highest shear modulus (46.6 GPa for carbon/epoxy versus 7.2 GPa for the unidirectional laminate) and is suitable for regions requiring torsional stiffness. The results show that stacking sequence, not only material choice, governs wing skin performance, and that 0° plies for bending and ±45° plies for torsion should be used together.

**Keywords:** composite materials, classical lamination theory, Tsai-Wu, UAV, stacking sequence

## Sonuç tablosu (8 katman, katman kalınlığı 0,125 mm)

| Malzeme | Dizilim | Ex [GPa] | Gxy [GPa] | Ex/ρ [MN·m/kg] | FPF çekme / basma / kayma [MPa] |
|---|---|---|---|---|---|
| Karbon/epoksi | [0]₈ | 181,0 | 7,2 | 113,8 | 1500 / 1500 / 68 |
| Karbon/epoksi | [0/90]₂ₛ | 96,0 | 7,2 | 60,4 | 373 / 1108 / 68 |
| Karbon/epoksi | [±45]₂ₛ | 25,1 | 46,6 | 15,8 | 123 / 149 / 352 |
| Karbon/epoksi | [0/±45/90]ₛ | 69,7 | 26,9 | 43,8 | 276 / 565 / 203 |
| Cam/epoksi | [0]₈ | 38,6 | 4,1 | 21,4 | 1062 / 610 / 72 |
| Cam/epoksi | [0/90]₂ₛ | 23,6 | 4,1 | 13,1 | 89 / 337 / 72 |
| Cam/epoksi | [±45]₂ₛ | 12,6 | 10,8 | 7,0 | 100 / 175 / 88 |
| Cam/epoksi | [0/±45/90]ₛ | 19,0 | 7,5 | 10,5 | 73 / 273 / 61 |
| Bor/epoksi | [0]₈ | 204,0 | 5,6 | 102,0 | 1260 / 2500 / 67 |
| Bor/epoksi | [0/90]₂ₛ | 111,6 | 5,6 | 55,8 | 370 / 1208 / 67 |
| Bor/epoksi | [±45]₂ₛ | 20,4 | 53,8 | 10,2 | 121 / 147 / 419 |
| Bor/epoksi | [0/±45/90]ₛ | 78,5 | 29,7 | 39,3 | 279 / 721 / 231 |
| Al 6061-T6 (karşılaştırma) | — | 68,9 | — | 25,5 | akma 276 |

## Kontrol ve sınırlamalar
- Doğrulama: kuazi-izotropik T300/5208 için Ex = 69,7 GPa; bu Kaw (2006) kitabındaki örnekle uyumludur (kontrol edin).
- FPF, ilk katmanın hasarıdır; laminatın son hasarı (last-ply failure) daha yüksektir. Bu muhafazakâr bir tasarım ölçütüdür.
- Higrotermal etkiler, katman arası ayrılma (delaminasyon) ve burkulma incelenmemiştir.
- Tsai-Wu etkileşim terimi F12 = −½√(F11·F22) alınmıştır.

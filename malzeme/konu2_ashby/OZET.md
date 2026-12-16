# Konu 2 — Kanat kirişi malzeme seçimi (senin için)

> Sayılar `konu2_ashby/ashby_spar.py` ile hesaplandı → `ashby_sonuclar.csv`, grafik `ashby_harita.png`.
> Metal verileri: ASM/MatWeb tipik değerleri (Al 6061-T6: E = 68,9 GPa, σy = 276 MPa, ρ = 2700; Al 7075-T6: 71,7 / 503 / 2810; Ti-6Al-4V tavlı: 113,8 / 880 / 4430). Kompozit verileri Konu 1'in CLT sonuçlarıdır. **Göndermeden önce kaynaklarla doğrulayın.**
> Örnek tasarım durumu **varsayımsaldır**: 5 kg kalkış kütlesi, n = 4 yük çarpanı, 1 m yarı açıklık, 20 mm dış çaplı boru, uç sehimi ≤ %5, emniyet katsayısı 1,5, en küçük cidar 0,5 mm.

## Başlık
Küçük İHA Kanat Kirişi İçin Malzeme Seçimi: Ashby Malzeme İndeksleri ve Geometrik Kısıtların Etkisi

## Özet
Küçük insansız hava araçlarında (İHA) yapısal kütlenin azaltılması uçuş süresini doğrudan artırdığından, kanat kirişi (spar) için malzeme seçimi önemli bir tasarım kararıdır. Bu çalışmada alüminyum 6061-T6, alüminyum 7075-T6, Ti-6Al-4V, karbon/epoksi (CFRP) ve cam/epoksi (GFRP) malzemeleri Ashby malzeme indeksleri ile karşılaştırılmıştır; kompozit malzemelerin rijitlik ve ilk katman hasar dayanımları klasik laminat teorisi ve Tsai-Wu kriteri ile hesaplanmıştır. Ayrıca 5 kg kalkış kütleli bir İHA için 20 mm dış çaplı ince cidarlı boru kiriş, uç sehimi ve dayanım kısıtları altında boyutlandırılmıştır. Rijitlik sınırlı kiriş indeksi (E^½/ρ) esas alındığında tek yönlü CFRP kiriş alüminyum 6061-T6'ya göre %64 daha hafif, Ti-6Al-4V ise %28 daha ağır bulunmuştur. Buna karşın dış çapı sabit boru örneğinde Ti-6Al-4V kiriş (206 g) alüminyumdan (221 g) %7 daha hafif çıkmıştır; bu sonuç, geometrik kısıtların malzeme sıralamasını değiştirebileceğini göstermektedir. Tek yönlü CFRP boru 48,7 g ile alüminyuma göre %78, kuazi-izotropik CFRP boru 128,4 g ile %42 kütle azaltımı sağlamıştır. Tasarım rijitlik sınırlı olduğundan, Al 7075-T6'nın yaklaşık 1,8 kat yüksek akma dayanımı kütleyi yalnızca %0,7 azaltmıştır. Kuazi-izotropik GFRP ise 20 mm çap ile sehim kısıtını sağlayamamıştır. Çalışma, küçük İHA kirişlerinde malzeme seçiminin dayanım yerine rijitlik ölçütüne ve üretim kaynaklı geometrik kısıtlara göre yapılması gerektiğini göstermektedir.

**Anahtar Kelimeler:** malzeme seçimi, Ashby indeksi, kanat kirişi, kompozit, İHA

## Abstract
Since reducing structural mass directly increases the flight time of small unmanned aerial vehicles (UAVs), material selection for the wing spar is a key design decision. In this study, aluminum 6061-T6, aluminum 7075-T6, Ti-6Al-4V, carbon/epoxy (CFRP) and glass/epoxy (GFRP) are compared using Ashby material indices; the stiffness and first-ply failure strength of the composites are calculated with classical lamination theory and the Tsai-Wu criterion. In addition, a thin-walled tubular spar with a 20 mm outer diameter is sized for a 5 kg UAV under tip deflection and strength constraints. Based on the stiffness-limited beam index (E^½/ρ), a unidirectional CFRP spar is 64% lighter than aluminum 6061-T6, while Ti-6Al-4V is 28% heavier. In the fixed-diameter tube example, however, the Ti-6Al-4V spar (206 g) is 7% lighter than the aluminum spar (221 g), showing that geometric constraints can change the material ranking. The unidirectional CFRP tube (48.7 g) reduces mass by 78% and the quasi-isotropic CFRP tube (128.4 g) by 42% relative to aluminum. Because the design is stiffness-limited, the roughly 1.8 times higher yield strength of Al 7075-T6 reduces mass by only 0.7%. Quasi-isotropic GFRP cannot satisfy the deflection constraint with a 20 mm diameter. The study shows that spar material selection for small UAVs should be based on stiffness rather than strength, and should account for manufacturing-driven geometric constraints.

**Keywords:** material selection, Ashby index, wing spar, composite, UAV

## Sonuç tablosu

| Malzeme | E [GPa] | σ_tasarım [MPa] | ρ [kg/m³] | Bağıl kütle (E^½/ρ, Al6061 = 1) | Boru cidarı [mm] | Belirleyici | Boru kütlesi [g] |
|---|---|---|---|---|---|---|---|
| Al 6061-T6 | 68,9 | 276 | 2700 | 1,00 | 1,401 | rijitlik | 221,0 |
| Al 7075-T6 | 71,7 | 503 | 2810 | 1,02 | 1,332 | rijitlik | 219,5 |
| Ti-6Al-4V | 113,8 | 880 | 4430 | 1,28 | 0,771 | rijitlik | 206,2 |
| CFRP [0] | 181,0 | 1500 | 1590 | 0,36 | 0,500 | min. kalınlık | 48,7 |
| CFRP kuazi-izo | 69,7 | 276 | 1590 | 0,59 | 1,381 | rijitlik | 128,4 |
| GFRP [0] | 38,6 | 610 | 1800 | 0,89 | 3,389 | rijitlik | 318,3 |
| GFRP kuazi-izo | 19,0 | 73 | 1800 | 1,27 | — | 20 mm ile sağlanamaz | — |

## Sınırlamalar (hakem sorusuna hazırlık)
- Tasarım durumu varsayımsaldır; yük, yarı kanatta düzgün yayılı alındı (gerçekte eliptiğe yakın).
- İnce cidarlı borularda yerel burkulma, burulma ve bağlantı detayları incelenmedi.
- Tek yönlü CFRP borunun çevresel (hoop) yönde zayıf olduğu unutulmamalıdır; pratikte ±45° sargı katmanı eklenir.
- Kompozit dayanımı ilk katman hasarı (FPF) ile alındı, bu muhafazakârdır.

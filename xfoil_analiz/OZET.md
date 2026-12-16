# Bildiri Özeti (Abstract) — XFOIL ile gerçek sonuçlar

> Tüm sayılar bu klasördeki betiklerle üretilmiştir: `prepare_airfoils.py` → `run_xfoil.py` → `analyze.py`.
> Ham polarlar: `polars/*.csv`, özet: `ozet_tablo.csv`, grafik: `polar_Re200k.png`.

## Başlık
Düşük Reynolds Sayısında Çalışan Küçük Sabit Kanatlı İHA'lar İçin Kanat Profili Seçimi: XFOIL ile Karşılaştırmalı Bir Analiz

## Özet
Küçük ölçekli sabit kanatlı insansız hava araçları (İHA) tipik olarak 1×10⁵–3×10⁵ Reynolds sayısı aralığında uçar; bu rejimde laminer ayrılma kabarcığı (laminar separation bubble) sürüklemeyi artırarak aerodinamik verimi düşürür. Bu çalışmada İHA tasarımında yaygın kullanılan dört kanat profili (NACA 4412, Clark Y, Eppler E387 ve SD7037), viskoz–viskoz olmayan etkileşimli panel yöntemi (XFOIL, eN geçiş modeli, Ncrit = 9) ile Re = 1×10⁵, 2×10⁵ ve 3×10⁵ için −4° ile 16° arasında 0,25° adımla incelenmiştir. Karşılaştırma ölçütleri maksimum taşıma/sürükleme oranı (menzil), dayanıklılık parametresi C_L^1.5/C_D (havada kalış süresi), maksimum taşıma katsayısı ve yunuslama momenti katsayısıdır. Sonuçlar, en yüksek taşıma/sürükleme oranının her üç Reynolds sayısında Eppler E387 profilinde elde edildiğini göstermiştir (Re = 2×10⁵'te 82,9; 3×10⁵'te 95,2). En yüksek maksimum taşıma katsayısı (yaklaşık 1,43–1,46) ve 2×10⁵–3×10⁵ aralığında en yüksek dayanıklılık parametresi (87,1 ve 100,2) NACA 4412 profilinde bulunmuş; ancak bu profilin sıfır hücum açısındaki moment katsayısı (yaklaşık −0,107) diğer profillerinkinden (−0,080 ile −0,095) belirgin biçimde daha olumsuzdur ve trim sürüklemesini artırır. En düşük minimum sürükleme katsayısı Re ≥ 2×10⁵ için SD7037 profilinde (0,0070–0,0090) elde edilmiştir. Reynolds sayısı 1×10⁵'ten 3×10⁵'e çıktığında tüm profillerde maksimum taşıma/sürükleme oranı %55–63 artmıştır; bu da düşük hızlı küçük İHA'larda profil seçiminin Reynolds sayısına göre yapılması gerektiğini göstermektedir. Çalışma, menzil odaklı görevler için E387, kısa pist ve dayanıklılık odaklı görevler için NACA 4412 profilini önermektedir. Panel yönteminin ayrılma bölgesindeki sınırlamaları nedeniyle sonuçların HAD ve rüzgâr tüneli verileriyle doğrulanması sonraki çalışma olarak planlanmıştır.

**Anahtar Kelimeler:** İHA, düşük Reynolds sayısı, kanat profili, XFOIL, laminer ayrılma kabarcığı

## Abstract
Small fixed-wing unmanned aerial vehicles (UAVs) typically operate at Reynolds numbers of 1×10⁵–3×10⁵, where laminar separation bubbles increase drag and reduce aerodynamic efficiency. In this study, four airfoils commonly used in UAV design (NACA 4412, Clark Y, Eppler E387 and SD7037) are analyzed with the viscous–inviscid interaction panel method XFOIL (eN transition model, Ncrit = 9) at Re = 1×10⁵, 2×10⁵ and 3×10⁵ over angles of attack from −4° to 16° in 0.25° steps. The comparison criteria are maximum lift-to-drag ratio (range), the endurance parameter C_L^1.5/C_D, maximum lift coefficient and pitching moment coefficient. The Eppler E387 airfoil gives the highest lift-to-drag ratio at all three Reynolds numbers (82.9 at Re = 2×10⁵ and 95.2 at 3×10⁵). NACA 4412 provides the highest maximum lift coefficient (approximately 1.43–1.46) and the highest endurance parameter at 2×10⁵–3×10⁵ (87.1 and 100.2), but its zero-angle pitching moment coefficient (approximately −0.107) is clearly more negative than those of the other airfoils (−0.080 to −0.095), increasing trim drag. SD7037 shows the lowest minimum drag coefficient for Re ≥ 2×10⁵ (0.0070–0.0090). Increasing the Reynolds number from 1×10⁵ to 3×10⁵ raises the maximum lift-to-drag ratio by 55–63% for all airfoils, indicating that airfoil selection for small low-speed UAVs should account for the operating Reynolds number. E387 is recommended for range-oriented missions and NACA 4412 for short-field and endurance-oriented missions. Owing to the limitations of the panel method in separated flow, validation against CFD and wind tunnel data is planned as future work.

**Keywords:** UAV, low Reynolds number, airfoil, XFOIL, laminar separation bubble

## Sonuç tablosu (XFOIL, Ncrit = 9)

| Profil | Re | C_L,max (α) | L/D max (α, C_L) | C_L^1.5/C_D max (α) | C_D,min | C_m0 |
|---|---|---|---|---|---|---|
| NACA 4412 | 1×10⁵ | 1,457 (14,5°) | 56,0 (8,5°, 1,31) | 64,1 (8,5°) | 0,0177 | −0,105 |
| NACA 4412 | 2×10⁵ | 1,436 (15,5°) | 78,0 (7,25°, 1,22) | 87,1 (8,0°) | 0,0100 | −0,107 |
| NACA 4412 | 3×10⁵ | ≥1,429 (16°)* | 91,0 (6,75°, 1,18) | 100,2 (7,25°) | 0,0081 | −0,106 |
| Clark Y | 1×10⁵ | 1,367 (12,25°) | 53,0 (7,0°, 1,11) | 57,4 (8,5°) | 0,0172 | −0,091 |
| Clark Y | 2×10⁵ | 1,392 (12,5°) | 73,1 (4,5°, 0,88) | 75,4 (8,5°) | 0,0101 | −0,095 |
| Clark Y | 3×10⁵ | 1,400 (12,75°) | 84,7 (4,0°, 0,83) | 87,1 (8,5°) | 0,0081 | −0,091 |
| Eppler E387 | 1×10⁵ | 1,357 (11,25°) | 60,9 (7,0°, 1,12) | 64,4 (7,0°) | 0,0140 | −0,094 |
| Eppler E387 | 2×10⁵ | ≥1,387 (11,5°)* | 82,9 (6,0°, 1,04) | 84,5 (6,0°) | 0,0093 | −0,082 |
| Eppler E387 | 3×10⁵ | ≥1,361 (10,75°)* | 95,2 (5,25°, 0,97) | 93,6 (5,5°) | 0,0078 | −0,080 |
| SD7037 | 1×10⁵ | 1,334 (11,75°) | 55,4 (5,5°, 0,95) | 55,1 (6,5°) | 0,0146 | −0,081 |
| SD7037 | 2×10⁵ | 1,358 (13,0°) | 74,9 (4,75°, 0,88) | 73,1 (6,25°) | 0,0090 | −0,083 |
| SD7037 | 3×10⁵ | 1,377 (13,5°) | 85,9 (4,5°, 0,85) | 83,0 (6,0°) | 0,0070 | −0,080 |

\* XFOIL perdövites (stall) noktasına kadar yakınsamadı; değer yalnızca alt sınırdır.

## Bilinen sınırlamalar (hakem/soru için hazır ol)
- XFOIL düşük Re'de sürüklemeyi deneye göre genellikle düşük, L/D'yi yüksek tahmin eder; mutlak değerler değil, **sıralama** daha güvenilirdir.
- Perdövites sonrası (post-stall) bölge panel yöntemiyle güvenilir değildir; E387'nin 2×10⁵ ve 3×10⁵'teki C_L,max değerleri belirlenemedi.
- HAD ve rüzgâr tüneli doğrulaması **yapılmadı**; özette "sonraki çalışma" olarak geçiyor.
- Debian XFOIL 6.99 derlemesindeki kayan nokta tuzağı `nofpe.so` ile kapatıldı (sayısal sonucu değiştirmez, yalnızca çökmeyi engeller). E387 Re = 3×10⁵ taraması 10,75°'de takıldı; negatif açılar ayrı taramayla eklendi.

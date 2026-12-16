# Konu 3 — Genetik algoritma ile kompozit panel dizilimi (Cihan için)

> Sayılar `ga_burkulma.py` ile hesaplandı → `ga_sonuclar.json`, grafik `burkulma_karsilastirma.png`.
> Malzeme: T300/5208 karbon/epoksi (Kaw, 2006, Tablo 2.1). Yöntem kaynağı: Le Riche ve Haftka (1993), AIAA Journal 31(5). **Kaynak bilgilerini göndermeden önce doğrulayın.**

## Başlık
Kompozit Kanat Kaplama Panelinde Katman Diziliminin Genetik Algoritma ile Burkulma Yükü İçin Optimizasyonu

## Özet
Kompozit kanat kaplamalarında aynı malzeme ve aynı kalınlıkla, yalnızca katmanların sırası değiştirilerek panelin burkulma dayanımı önemli ölçüde artırılabilir. Ancak olası dizilim sayısı katman sayısıyla üstel olarak arttığından, en iyi dizilimin deneme yanılma ile bulunması pratik değildir. Bu çalışmada 508 mm × 254 mm boyutlarında, dört kenarı basit mesnetli, 48 katmanlı simetrik ve dengeli karbon/epoksi bir panelin katman dizilimi, genetik algoritma ile burkulma yükünü en büyükleyecek şekilde optimize edilmiştir. Tasarım uzayı 0₂, ±45 ve 90₂ yığınlarından oluşan 531.441 olası dizilimdir. Tek yönlü basma ve iki farklı çift yönlü basma durumu incelenmiş, endüstride kullanılan "her yönde en az %10 katman" kuralı kısıt olarak uygulanmıştır. Genetik algoritmanın bulduğu sonuçlar, tüm dizilimlerin tek tek taranmasıyla elde edilen kesin en iyi çözümle karşılaştırılmıştır. Genetik algoritma, tasarım uzayının yalnızca %0,3–0,4'ünü değerlendirerek her durumda kesin en iyi çözüme ulaşmış; 10 bağımsız çalıştırmanın en kötüsü bile en iyi çözümün %0,13 yakınında kalmıştır. En iyi dizilimler, yaygın kullanılan kuazi-izotropik dizilime göre burkulma yükünü tek yönlü basmada %35,9, çift yönlü basmada %36,3 ve %51,6 artırmıştır. Bu artış, aynı burkulma yükü için panel kalınlığında ve kütlesinde yaklaşık %10–13 azalmaya karşılık gelmektedir. Sonuçlar, genetik algoritmanın kompozit kaplama tasarımında hızlı ve güvenilir bir araç olduğunu ve dizilim seçiminin ek malzeme kullanmadan önemli kütle kazancı sağladığını göstermektedir.

**Anahtar Kelimeler:** kompozit, katman dizilimi, genetik algoritma, burkulma, optimizasyon

## Sonuç tablosu (%10 kuralı ile)

| Yük durumu | En iyi dizilim (dıştan içe, simetrik) | λ (en iyi) | λ (kuazi-izotropik) | Artış | GA kesin çözümü bulma | Taranan oran |
|---|---|---|---|---|---|---|
| Nx | [(±45)₈/0₄/90₄]s | 5,955 | 4,382 | %35,9 | 10/10 | %0,31 |
| Ny = 0,25 Nx | [(±45)₄/90₄/±45/90₂/(±45)₂/0₄]s | 4,419 | 3,241 | %36,3 | 6/10 | %0,33 |
| Ny = 0,5 Nx | [90₂/(±45)₂/90₄/(±45)₅/0₄]s | 3,274 | 2,160 | %51,6 | 4/10 | %0,36 |

Not: GA'nın kesin çözümü bulamadığı çalıştırmalarda da sonuç en iyi çözümün en fazla %0,13 altındadır. Kısıtsız durumda tek yönlü basmanın en iyisi tamamen ±45 dizilimdir; bu pratikte kullanılmaz, bu yüzden %10 kuralı eklendi.

## Sınırlamalar (hakem sorusuna hazırlık)
- Eğilme-burulma bağlaşım terimleri (D16, D26) ihmal edildi; en iyi dizilimlerde D16/D11 oranı %4–5 düzeyindedir.
- Yalnızca burkulma incelendi; dayanım (katman hasarı) kısıtı eklenmedi.
- Kalınlık-kütle tasarrufu, burkulma yükünün kalınlığın küpüyle orantılı olmasından türetilmiş yaklaşık bir değerdir.
- Aynı yönde art arda en fazla 4 katman gibi üretim kuralları uygulanmadı.

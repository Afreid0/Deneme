# Konu 4 — Topoloji optimizasyonu ile İHA braketi (senin için)

> Sayılar `topoloji.py` ile hesaplandı → `topoloji_sonuclar.json`, şekiller `topoloji_sekiller.png`.
> Yöntem kaynağı: Andreassen ve ark. (2011), "Efficient topology optimization in MATLAB using 88 lines of code", Structural and Multidisciplinary Optimization 43:1–16. **Kaynak bilgisini göndermeden önce doğrulayın.**

## Başlık
Eklemeli İmalata Yönelik Topoloji Optimizasyonu ile İHA Motor Bağlantı Braketinin Hafifletilmesi

## Özet
Eklemeli imalat (3B yazıcı), geleneksel yöntemlerle üretilemeyen karmaşık ve hafif parçaların üretilmesine olanak tanır. Bu olanaktan tam yararlanmak için parçanın şeklinin, malzemeyi yalnızca yükün aktığı bölgelere yerleştiren topoloji optimizasyonu ile belirlenmesi gerekir. Bu çalışmada bir insansız hava aracının (İHA) motor bağlantı braketi, bir kenarı gövdeye bağlı ve uç noktasından motor yükü taşıyan iki boyutlu bir plaka olarak modellenmiş ve SIMP yöntemiyle topoloji optimizasyonu uygulanmıştır. Optimizasyon, 120 × 60 elemanlı sonlu elemanlar ağı üzerinde, malzeme hacmi dolu plakanın %20, %30, %40 ve %50'si ile sınırlandırılarak yapılmıştır. Elde edilen şekiller 3B yazıcıyla basılabilecek dolu-boş forma dönüştürülmüş ve rijitlikleri yeniden hesaplanmıştır. Optimize edilen braketler, aynı kütledeki düz plakaya göre 1,28–1,35 kat daha rijit bulunmuştur. Başka bir ifadeyle, aynı rijitlik %22–26 daha az malzemeyle sağlanmıştır. En yüksek verim %30 hacim oranında elde edilmiştir. Hacim oranı azaldıkça optimum şekil, yükü çekme ve basma çubuklarıyla taşıyan kafes benzeri bir yapıya dönüşmüştür. Sonuçlar, topoloji optimizasyonu ile eklemeli imalatın birlikte kullanılmasının küçük İHA'larda yapısal kütleyi önemli ölçüde azaltabileceğini göstermektedir.

**Anahtar Kelimeler:** topoloji optimizasyonu, eklemeli imalat, İHA, hafifletme, SIMP

## Sonuç tablosu (boyutsuz, malzemeden bağımsız)

| Hacim oranı | Aynı kütlede düz plakaya göre rijitlik | Aynı rijitlikte malzeme tasarrufu | İterasyon |
|---|---|---|---|
| %20 | 1,34 kat | %25,6 | 183 |
| %30 | 1,35 kat | %26,0 | 217 |
| %40 | 1,33 kat | %24,6 | 300 |
| %50 | 1,28 kat | %21,9 | 268 |

## Sınırlamalar (hakem sorusuna hazırlık)
- Analiz iki boyutlu ve doğrusal elastiktir; malzeme izotrop kabul edildi. 3B yazıcı (FDM) parçaları gerçekte yöne bağlı özellik gösterir.
- Gerilme kısıtı yoktur, yalnızca rijitlik en büyüklendi.
- %40 hacim oranında optimizasyon 300 iterasyon sınırında durdu (tam yakınsamadı).
- Dolu-boş forma dönüştürme 0,5 eşiğiyle yapıldı; gri bölge oranı %14–17'dir.
- Sonraki adım: braketin basılıp yük testiyle doğrulanması (bildiriye "sonraki çalışma" olarak yazılabilir).

# PEMF bobin uygulamaları

CW-FT-50 (torus kolye), CW-FT-180 (çift telli toroid) ve Coil200N×15H×120R (dairesel bobin) için Web Bluetooth
kontrol uygulamalarının en son sürümleri, tek sayfada.

- `index.html` — üç uygulamayı yan yana gösteren tanıtım sayfası ve bobin karşılaştırma tablosu
- `torus_kolye.html` — CW-FT-50 (BLE adı `TorusPEMF`)
- `cwft180.html` — CW-FT-180 (BLE adı `CWFT180`)
- `spft180.html` — SP-FT-180 sürücü kutusu uygulaması; Coil200 seçeneğiyle (BLE adı `COIL200`)
- `superpozisyon_doz.html` — plaka doz analizi (kolye uygulamasından bağlantı)

Uygulamalar tek dosyalık PWA'lardır; Android, Windows ve macOS'ta Chrome veya Edge ile cihaza bağlanır.
iOS Safari Web Bluetooth desteklemez; Demo modu her yerde çalışır.

Kaynak depolar: [torus-kolye](https://github.com/cellular1973-ai/torus-kolye),
[cw-ft-180](https://github.com/cellular1973-ai/cw-ft-180), [sp-ft-180](https://github.com/cellular1973-ai/sp-ft-180).
Bu depo yalnız paylaşım içindir; uygulamalar o depolarda geliştirilir.

Alan değerleri simülasyon hesabıdır, ölçümle doğrulanmadı. Bu cihazlar tıbbi cihaz değildir.

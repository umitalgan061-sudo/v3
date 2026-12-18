# R1 — güvenlik ve Firebase önizleme temeli

Başlangıç: a966dbd8c969bde007309540a61f3fb983c57819. Bu dal resmî üretim dağıtımı değildir.

## Kritik güvenlik geçidi
Sentinel Hub istemci kimliği/sırrı ve NASA FIRMS anahtarına benzeyen sabitler ana dalda tespit edildi. Değerler raporlanmaz; çalışırlıkları test edilmedi. Yetkili servis sahibi eski kimlik bilgilerini iptal edip yenilemelidir. Git geçmişindeki değerler kaldırılmış sayılmaz. Kurumsal IIS ortamında yeni değerleri güvenli biçimde tanımlamadan bu değişiklikleri üretime dağıtmayın: TARIMSAL_SENTINEL_CLIENT_ID, TARIMSAL_SENTINEL_CLIENT_SECRET, TARIMSAL_FIRMS_MAP_KEY. IIS uygulama havuzunda ortam değişkenlerinin görünürlüğünü ve proxy fonksiyonlarını doğrulayın. Git geçmişi temizliği yetkili kurumla ayrı planlanır.

## Yerel test
Node 22: `node --test tests/*.test.mjs`. Temiz çalışma kopyasında `node scripts/build-preview.mjs`. Paket yalnızca izinli statik dosyaları dist içine kopyalar; sunucu kodu ve node_modules dahil değildir. dist varsa işlem durur, dosya silmez.

## Firebase
Doğrulanmış kurum izni ve uygun Spark hesabı olmadan yayın yapmayın. Firebase CLI ile `firebase projects:list`, `firebase hosting:sites:list --project <AUTHORIZED_PROJECT>` çalıştırın; ayrı siteyi doğrulayın. `firebase target:apply hosting tarimsal-cbs-preview <AUTHORIZED_SITE> --project <AUTHORIZED_PROJECT>` ile eşleyin (yalnızca yeni site). `firebase emulators:start --only hosting --project <AUTHORIZED_PROJECT>` ile yerel test. Kurumsal servis erişimi ve veri/marka yayımlama izni doğrulandıktan sonra `firebase hosting:channel:deploy r1-review --only tarimsal-cbs-preview --project <AUTHORIZED_PROJECT> --expires 1d` komutunu kullanın. Otomatik canlı deploy yok. Kota ve geri alma planı doğrulanmadan canlı yayın yok.

## Sınırlamalar
Statik pakette ASP.NET çalışmaz; ASKİ, FIRMS ve Sentinel Hub proxy istekleri kullanılabilir değildir. Yetkili backend, CORS, kota ve erişim denetimi ayrı iş. Mevcut ana sayfa bilinçli olarak offline canlı veri önbelleğini kapatıyordu; R1 bu kararı korur, eski worker'ın diğer uygulamaları etkilemesini engeller. Mobil Capacitor halen kurumsal URL'ye işaret eder; cihaz testleri yapılmadı. Veri kaynaklarının erişim/lisans koşulları ve bütün tarımsal hesapların bilimsel doğrulaması bekliyor.


R3: merkezi istemci ve statik proxy izolasyonu eklendi. IIS kimlik bilgisi migrasyonu PR #10'da bekler; bu frontend dalında uygulanmadı.

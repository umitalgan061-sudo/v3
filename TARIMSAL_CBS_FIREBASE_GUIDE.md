# Ankara Tarımsal CBS — Firebase yayın ve güvenlik rehberi

**Durum tarihi:** 21 Aralık 2026  
**Depo:** https://github.com/umitalgan061-sudo/v3  
**Canlı adres:** https://tarimsalcbs.web.app/

## Güncel kaynak durumu

Bu rehber, PR #10 (sunucu kimlik bilgileri), PR #14 (parsel kimliği ve analiz) ve PR #16 (fail-closed Worker gateway) birleştirildikten sonraki durumu esas alır.

- Ana dal commit'i: `024299b2de336d5ec1a1b5e5db0258d4b2cc4c4f`.
- Bu commit'in Project quality GitHub Actions çalışması: `50779018264` — başarılı.
- Projede `firebase.json` statik `dist` klasörünü ve `tarimsal-cbs-preview` Hosting target'ını kullanır.
- `*.ashx` dosyaları Firebase Hosting paketinden hariç tutulur; Firebase Hosting ASP.NET çalıştırmaz.
- `.firebaserc` dosyası depoda yoktur ve `.gitignore` tarafından hariç tutulur. Dolayısıyla target/site eşlemesi bir checkout'tan varsayılamaz.
- Canlı URL 21 Aralık 2026 tarihinde denetlendi ve sayfada "Geliştirme önizlemesi — resmî üretim ortamı değildir" uyarısı görüntüleniyor. Bu doğrulama yeni bir yayın yapıldığı anlamına gelmez.

## Güvenlik ve sağlayıcı durumu

Sentinel Hub ve NASA FIRMS sırları kaynak kodundan çıkarılmıştır. IIS proxy'leri yalnızca aşağıdaki sunucu ortam değişkenlerini okur:

- `TARIMSAL_SENTINEL_CLIENT_ID`
- `TARIMSAL_SENTINEL_CLIENT_SECRET`
- `TARIMSAL_FIRMS_MAP_KEY`

Bu değerlerin yetkili IIS sunucusunda bulunduğu bu repo kontrolünden doğrulanamaz. Eski değerler Git geçmişinde kalmış olabilir; sağlayıcı panellerinde iptal/rotasyon ve geçmiş temizliği ayrı güvenlik işlemleridir. Boş veya eksik ortam değişkenleri proxy'yi kapalı tutmalıdır.

ASKİ, Sentinel Hub ve FIRMS için statik Firebase paketi backend değildir. Cloudflare Worker kaynakları da gerçek Worker hesabına dağıtıldığı veya upstream açıldığı anlamına gelmez. Sağlayıcılar, kurumsal yetki/lisans, sunucu kimlik doğrulaması, oran sınırlama ve gerçek E2E testleri tamamlanana kadar fail-closed kalmalıdır.

## Yayın öncesi yetkili doğrulama

1. Kurumun yetkili yayın sorumlusu, ABB marka/içerik yayın iznini ve kullanılacak veri sağlayıcılarının lisans/kota koşullarını doğrular.
2. Firebase CLI'yi kurum tarafından onaylanmış hesapla çalıştırın:
   `firebase projects:list`
   `firebase hosting:sites:list --project projelerim-8fecd`
3. Proje kimliği, Hosting site kimliği ve target eşlemesini ayrı ayrı doğrulayın. Runbook'ta geçen `projelerim-8fecd`, `tarimsalcbs` ve `tarimsal-cbs-preview` değerlerini Firebase hesabından tekrar teyit etmeden kullanmayın.
4. Temiz checkout'ta Node 22 ile test ve build çalıştırın:
   `node --test tests/*.test.mjs`
   `node scripts/build-preview.mjs`
5. Yerel Firebase Hosting emulator'ünde masaüstü/mobil smoke testi ve sağlayıcı durum kontrollerini yapın. `dist` klasörünü elle düzenlemeyin; build çıktısı kaynaklardan üretilmelidir.
6. Önce doğrulanmış Firebase sitesi ve target üzerinde süreli preview channel dağıtımı yapın. Parsel sorgusu, hava, kaynak metaverisi, PWA/SW, erişilebilirlik ve mobil testleri onaylanmadan canlı kanala geçmeyin.
7. Canlı yayın onaylanırsa yalnızca doğru Hosting target'ını deploy edin. Yayın kimliğini, commit SHA'sını ve önceki Firebase sürümünü kaydedin; rollback yolunu doğrulayın.

Örnek komut akışı (site/target doğrulandıktan ve hesap yetkisi alındıktan sonra):

```bash
firebase target:apply hosting tarimsal-cbs-preview tarimsalcbs --project projelerim-8fecd
firebase emulators:start --only hosting --project projelerim-8fecd
firebase hosting:channel:deploy release-review --only tarimsal-cbs-preview --project projelerim-8fecd --expires 1d
# Yetkili yayın onayı, testler ve geri alma kaydı sonrasında:
firebase deploy --only hosting:tarimsal-cbs-preview --project projelerim-8fecd
```

Yukarıdaki değerler hesap üzerinden doğrulanması gereken mevcut runbook değerleridir; bu doküman yayın yetkisi veya Firebase kimlik doğrulaması sağlamaz. `firebase.json` içinde `dist` yayınlanır; .NET handler'lar dağıtılmaz.

## Doğrulama sınırları

Başarılı GitHub CI, kaynak kodu ve izole tarayıcı fixture testlerini doğrular; gerçek ABB saha verisi, sağlayıcı lisansı, canlı backend, Firebase üretim sürümü veya fiziksel cihaz testi yerine geçmez. Tahmin/yeniden analiz/uydu modelini istasyon gözlemi gibi sunmayın. SoilGrids 250 m model tahminlerini laboratuvar ölçümü, sabit nokta örneklerini parsel zonal ortalaması, basit yağış oranını SPI/SPEI, referans ET açığını otomatik sulama reçetesi olarak adlandırmayın.

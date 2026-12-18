# R3 — birleşik önizleme

R1 frontend + R2 JSON istemcisi aynı ağaçta. IIS proxy kimlik bilgisi değişiklikleri PR #10'da ayrı tutulur; ona ait altıncı test orijinal dalda korunur. Ana dalda eski kimlik bilgileri bulunabileceğinden yetkili sahip rotasyon yapmalıdır. Bu paket IIS yapılandırmasını değiştirmez veya kurumsal dağıtım yapmaz. Firebase hedefi ve kurumun veri/marka yayın izni doğrulanmadı.

Statik dist paketinde provider-client.js bulunur, preview işareti yalnız dist'e eklenir. Sentinel tile/nokta, FIRMS ve ASKİ proxy'leri önizlemede kapalıdır; geri yüklenen Sentinel katmanları da toggle geçidinden geçer. 429 eşzamanlı başarıyla kaldırılmaz. Testler dış verileri gerçek sanmaz. Chromium testleri dış veri bağlantısını keser; gerçek sağlayıcı ve fiziksel cihaz testi değildir. Firefox/WebKit, tam tile telemetrisi, bilimsel analiz ve diğer R3 işleri bekler.

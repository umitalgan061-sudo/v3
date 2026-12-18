# R2 — Merkezi veri istemcisi

Bağımsız dal; PR #10 güvenlik/IIS ve Firebase çalışmaları bekler. Kurumsal yayına dokunulmaz. Merkezi JSON taşıma: Open-Meteo, SoilGrids, ASKİ, FIRMS, Sentinel nokta sorgusu. Sınırlı bellek TTL (64 kayıt), dedup, eşzamanlılık, 429 Retry-After, zaman aşımı, devre kesici, kısmi veri sözleşmesi ve durum ekranı. Canlı sağlayıcı erişimi doğrulanmadı; tile ve diğer doğrudan çağrılar kapsam dışı. Başarı zamanı gözlem tarihi değildir. Firebase paketinde provider-client.js izin listesine eklenmeli ve body data-tarimsal-preview=true ayarlanmalı. PR #10 ile birleştirme sırasında iki dalın testleri korunmalı. Kurumsal izin ve Firebase erişimi olmadan yayın yok.

Test: node --test tests/provider-client.test.mjs (fixture tabanlı).

R3: paket izin listesi ve preview bayrağı eklendi; eşzamanlı 429 blokaj koruması eklendi.

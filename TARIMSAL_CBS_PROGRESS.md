# R3 — birleşik önizleme

R1 frontend + R2 JSON istemcisi aynı ağaçta. IIS proxy kimlik bilgisi değişiklikleri PR #10'da ayrı tutulur; ona ait altıncı test orijinal dalda korunur. Ana dalda eski kimlik bilgileri bulunabileceğinden yetkili sahip rotasyon yapmalıdır. Bu paket IIS yapılandırmasını değiştirmez veya kurumsal dağıtım yapmaz. Firebase hedefi ve kurumun veri/marka yayın izni doğrulanmadı.

Statik dist paketinde provider-client.js bulunur, preview işareti yalnız dist'e eklenir. Sentinel tile/nokta, FIRMS ve ASKİ proxy'leri önizlemede kapalıdır; geri yüklenen Sentinel katmanları da toggle geçidinden geçer. 429 eşzamanlı başarıyla kaldırılmaz. Testler dış verileri gerçek sanmaz. Chromium testleri dış veri bağlantısını keser; gerçek sağlayıcı ve fiziksel cihaz testi değildir. Firefox/WebKit, tam tile telemetrisi, bilimsel analiz ve diğer R3 işleri bekler.


# R4-A/B başlangıç paketi

Bilimsel hesap modülü, eksik yağış/ET0 kontrolü, iç geometri örneklemesi, sınırlı ölçüm motoru, SoilGrids dönüşümü, rapor uyarıları ve 11 yeni test eklendi. Test ve dağıtım sonuçları CI üzerinden doğrulanmalıdır. Tam mekânsal topoloji, arazi karnesi, uydu zaman serileri, bilimsel SPI/SPEI, tile motoru, yapay zekâ ve yetkili Firebase dağıtımı bekler. PR #10 IIS geçişi bağımsızdır.

## R8-A — parcel integrity (2026-12-18)
Starting main dc78244e8f7be6607eafd1d7a58b1ed6c015d47e, PR14 head 20865aafd57f3af62b8832b38c31b0edcf84722d. Main baseline: 54 unit/integration tests passed and preview build succeeded. PR15 gateway retained. PR10 untouched.

Implemented: standalone parcel identity and query modules; district/neighborhood/block/parcel + source layer/OID/GlobalID, Turkish normalization, distinction between physical and provider identity. Metadata-driven literal filters and bounded object-ID batches; rejects truncated, malformed, duplicate or oversized results. Explicit map selection and re-query, conservative polygon topology checks, source-linked comparison and report validation, legacy re-selection with confirmation and original record backup, stale-generation guards, bounded comparison concurrency, escaped parcel labels, popup handler binding after render and .mjs hosting cache policy.

Evidence: 66 node tests; fixture Chromium 1366x900 and 390x844 exercised preview isolation, select/save/reopen and legacy verification blocked; preview build. These do not establish real provider access or scientific validation. Real ABB metadata request returned HTTP 403 from this execution environment. No cloud credentials, institutional rights, or Firebase deployment proved. PR14 stays draft until authoritative service field schema (including GlobalID availability), real candidate selection/analysis, scientific validation and release gates are confirmed. String parcel identifiers preserve leading zeros; numeric identifiers follow field metadata. Province is configured ABB service scope, not independently verified. Missing GlobalID deliberately blocks analysis. Topology is conservative planar WGS84 and bounded at 2,000 coordinates; may reject otherwise valid detailed/touching geometries; independent GIS tolerance and actual coverage tests remain pending. No external provider access, additional paid infrastructure, deployment or IIS modification.

Remaining R8-B–I: authorized real hybrid deployment and provider access, full shared analysis model, broader GIS/scientific/raster/water modules, reports and district platform, live validation. PR10 requires separate authorized credential handling. Reproduce: node --test tests/*.test.mjs; node scripts/build-preview.mjs (fresh dist); install pinned browser dependencies as in workflow; node tests/browser-smoke.mjs.

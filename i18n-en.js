/* English UI localization for Ankara Agricultural GIS. */
(() => {
  'use strict';
  const translations = [
    ["Coğrafi Bilgi Sistemleri Şube Müdürlüğü", "Geographic Information Systems Branch Directorate"],
    ["Tarımsal CBS & Hava Platformu", "Agricultural GIS & Weather Platform"],
    ["Ankara Tarımsal CBS", "Ankara Agricultural GIS"],
    ["CBS BAŞKENT", "GIS CAPITAL"],
    ["Tarımsal CBS'yi yükle", "Install Agricultural GIS"],
    ["Ana ekrandan tek dokunuşla aç", "Open with one tap from your home screen"],
    ["Tarımsal CBS", "Agricultural GIS"],
    ["İlçeye Git", "Go to District"],
    ["Ada / Parsel Sorgula", "Block / Parcel Search"],
    ["Ada No", "Block No."],
    ["Parsel No", "Parcel No."],
    ["Mahalle adı (isteğe bağlı)", "Neighborhood (optional)"],
    ["Parseli Bul", "Find Parcel"],
    ["Canlı Animasyonlar", "Live Animations"],
    ["48H Grid Tahmin", "48-Hour Grid Forecast"],
    ["Open-Meteo saatlik sıcaklık/yağış", "Open-Meteo hourly temperature/precipitation"],
    ["Rüzgar Akışı", "Wind Flow"],
    ["Open-Meteo – küresel", "Open-Meteo – global"],
    ["Yağış Radarı", "Precipitation Radar"],
    ["RainViewer canlı radar", "RainViewer live radar"],
    ["Uydu Turu – Son 10 Gün", "Satellite Tour – Last 10 Days"],
    ["VIIRS gerçek renk, günlük kareler", "VIIRS true color, daily frames"],
    ["NDVI Sezon Animasyonu", "NDVI Seasonal Animation"],
    ["Son 12 ayın bitki örtüsü döngüsü", "Vegetation cycle over the last 12 months"],
    ["CBS Katmanları", "GIS Layers"],
    ["İlçe Sınırları", "District Boundaries"],
    ["Mahalle Sınırları", "Neighborhood Boundaries"],
    ["Tarla Alanları", "Agricultural Fields"],
    ["Mera / Çayır", "Pastures / Grasslands"],
    ["Orman Alanları", "Forest Areas"],
    ["Uydu & Çevresel", "Satellite & Environment"],
    ["HLS Uydu Görüntüsü", "HLS Satellite Imagery"],
    ["Sentinel-2 Cloudless 2024 mozaiği (10 m)", "Sentinel-2 Cloudless 2024 mosaic (10 m)"],
    ["Karbon Stoğu", "Carbon Stock"],
    ["GEDI L4B + ASTER GDEM – orman karbon", "GEDI L4B + ASTER GDEM – forest carbon"],
    ["Aktif Yangın Noktaları (Tıklanabilir)", "Active Fire Locations (Clickable)"],
    ["son 24 saat, gerçek nokta verisi", "last 24 hours, actual point data"],
    ["Analiz Katmanları", "Analysis Layers"],
    ["Katman ara...", "Search layers..."],
    ["Arazi Örtüsü (CORINE)", "Land Cover (CORINE)"],
    ["CLC+ Backbone 2023 – 10 m, sabit (güncellenmiyor)", "CLC+ Backbone 2023 – 10 m, static (not updated)"],
    ["Yükseklik Kabartması", "Elevation Relief"],
    ["ASTER GDEM – 30 m, sabit arazi verisi", "ASTER GDEM – 30 m, static terrain data"],
    ["Aerosol Yoğunluğu (AOD)", "Aerosol Optical Depth (AOD)"],
    ["MODIS MAIAC – toz/duman, ~4 gün gecikmeli", "MODIS MAIAC – dust/smoke, ~4-day delay"],
    ["Aktif Yangın (FIRMS)", "Active Fires (FIRMS)"],
    ["NASA VIIRS (3 uydu) – en güncel gün", "NASA VIIRS (3 satellites) – latest available day"],
    ["Favori Konumlar", "Favorite Locations"],
    ["Bu Görünümü Kaydet", "Save This View"],
    ["Henüz kayıtlı konum yok.", "No saved locations yet."],
    ["Tarımsal Takvim", "Agricultural Calendar"],
    ["Buğday ekimi", "Wheat sowing"],
    ["Nohut ekimi", "Chickpea sowing"],
    ["Şeker pancarı", "Sugar beet"],
    ["Ayçiçeği ekimi", "Sunflower sowing"],
    ["Buğday hasadı", "Wheat harvest"],
    ["Arpa hasadı", "Barley harvest"],
    ["Aktif", "Active"],
    ["Bugün ET₀ & Sulama Açığı", "Today's ET₀ & Irrigation Deficit"],
    ["Yağış:", "Precipitation:"],
    ["Açık:", "Deficit:"],
    ["Don Takvimi", "Frost Calendar"],
    ["Son ilkbahar donu", "Last spring frost"],
    ["İlk sonbahar donu", "First autumn frost"],
    ["Donsuz dönem", "Frost-free period"],
    ["Tmin ≤ 0°C esas alınır", "Based on Tmin ≤ 0°C"],
    ["Soğuklama Saatleri", "Chilling Hours"],
    ["Kasım", "November"],
    ["Mart", "March"],
    ["Üzüm", "Grapes"],
    ["Çilek", "Strawberry"],
    ["Badem", "Almond"],
    ["Ayva", "Quince"],
    ["Erik", "Plum"],
    ["Şeftali", "Peach"],
    ["Kayısı", "Apricot"],
    ["Armut", "Pear"],
    ["Ceviz", "Walnut"],
    ["Elma", "Apple"],
    ["Kiraz", "Sweet cherry"],
    ["Vişne", "Sour cherry"],
    ["ihtiyaç karşılandı", "requirement met"],
    ["tipik çeşit ortalamaları", "typical cultivar averages"],
    ["Bitki Su Tüketimi (ETc)", "Crop Water Consumption (ETc)"],
    ["Tarımsal Uyarılar", "Agricultural Alerts"],
    ["72 saat içinde", "within 72 hours"],
    ["saat don bekleniyor", "hours of frost expected"],
    ["ilk:", "first:"],
    ["Bildirim Geçmişi", "Alert History"],
    ["göster/gizle", "show/hide"],
    ["Kaynak", "Sources"],
    ["ABB CBS Portal – FeatureServer", "ABB GIS Portal – FeatureServer"],
    ["Open-Meteo Tahmin API", "Open-Meteo Forecast API"],
    ["Open-Meteo Hava Kalitesi API", "Open-Meteo Air Quality API"],
    ["ERA5 Arşiv (Open-Meteo)", "ERA5 Archive (Open-Meteo)"],
    ["GloFAS Nehir Debisi", "GloFAS River Discharge"],
    ["CAMS Polen Tahmini", "CAMS Pollen Forecast"],
    ["CMIP6 İklim Projeksiyonu", "CMIP6 Climate Projection"],
    ["Adres, mahalle veya yer ara...", "Search address, neighborhood, or place..."],
    ["Harita yükleniyor…", "Loading map…"],
    ["Saatlik Detay", "Hourly Details"],
    ["Sıcaklık", "Temperature"],
    ["Yağış", "Precipitation"],
    ["ET₀ & Nem", "ET₀ & Humidity"],
    ["Rüzgar", "Wind"],
    ["Hamle", "Gust"],
    ["Yön", "Direction"],
    ["Dolu Riski", "Hail Risk"],
    ["Radyasyon", "Radiation"],
    ["Toprak", "Soil"],
    ["Sulama", "Irrigation"],
    ["Soğuklama", "Chilling"],
    ["Debi", "Discharge"],
    ["İklim 2050", "Climate 2050"],
    ["Geçmiş 30 Gün", "Past 30 Days"],
    ["Saat", "Time"],
    ["Durum", "Conditions"],
    ["Bugün", "Today"],
    ["Çarşamba", "Wednesday"],
    ["Perşembe", "Thursday"],
    ["Cuma", "Friday"],
    ["Cumartesi", "Saturday"],
    ["Pazartesi", "Monday"],
    ["Salı", "Tuesday"],
    ["Ankara – Anlık", "Ankara – Current"],
    ["24s Yağış Tahmini", "24-hour Precipitation Forecast"],
    ["Bağıl Nem", "Relative Humidity"],
    ["Rüzgar Gustu", "Wind Gust"],
    ["Toprak Nemi (0-7cm)", "Soil Moisture (0–7 cm)"],
    ["Fırtına Potansiyeli", "Storm Potential"],
    ["Dolu Riski (Tahminî)", "Estimated Hail Risk"],
    ["UV İndeksi", "UV Index"],
    ["ET₀ Bugün (FAO-56)", "Today's ET₀ (FAO-56)"],
    ["Gün Doğumu / Batımı", "Sunrise / Sunset"],
    ["Önümüzdeki 2 Saat – Yağış", "Precipitation – Next 2 Hours"],
    ["2 saatte toplam", "Total expected in 2 hours"],
    ["bekleniyor", "expected"],
    ["Tarımsal Göstergeler", "Agricultural Indicators"],
    ["Çiy Noktası", "Dew Point"],
    ["Çok Nemli", "Very Humid"],
    ["Sınırda — dikkatli", "Borderline — use caution"],
    ["Toprak İşleme / Tarla Trafiği", "Soil Workability / Field Traffic"],
    ["Toprak Sıcaklığı (yüzey / 6 cm)", "Soil Temperature (surface / 6 cm)"],
    ["Düşük", "Low"],
    ["Yangın Riski (Angström)", "Fire Risk (Angström)"],
    ["7 Günlük Sulama İhtiyacı (ET₀−Yağış)", "7-Day Irrigation Requirement (ET₀−Precipitation)"],
    ["Nehir Debisi", "River Discharge"],
    ["Hava Kalitesi", "Air Quality"],
    ["Hassas", "Sensitive"],
    ["Avrupa AQI", "European AQI"],
    ["Toz Taşınımı", "Dust Transport"],
    ["Polen (Anlık)", "Pollen (Current)"],
    ["Çim", "Grass"],
    ["Huş", "Birch"],
    ["Zeytin", "Olive"],
    ["Kızılağaç", "Alder"],
    ["Pelin", "Mugwort"],
    ["Ambrosya", "Ragweed"],
    ["tane/m³ · CAMS Avrupa modeli", "grains/m³ · CAMS European model"],
    ["Haftalık Tahmin", "Weekly Forecast"],
    ["10 Günlük Detay", "10-Day Forecast"],
    ["Yükle", "Install"],
    ["Kapat", "Close"],
    ["Ara", "Search"],
    ["Bilgi", "Information"],
    ["Veri yok", "No data"],
    ["Bilinmiyor", "Unknown"],
    ["Veri alınamadı", "Data unavailable"],
    ["Rapor hazırlanıyor…", "Preparing report…"],
    ["Rapor", "Report"],
    ["Parsel Bilgileri", "Parcel Information"],
    ["Parsel Raporu", "Parcel Report"],
    ["Oluşturulma:", "Generated:"],
    ["İlçe / Mahalle", "District / Neighborhood"],
    ["Nitelik", "Land Classification"],
    ["Kaynakta belirtilen alan", "Area stated in source"],
    ["Koordinat", "Coordinates"],
    ["Analiz kimliği", "Analysis ID"],
    ["Geometri SHA-256", "Geometry SHA-256"],
    ["Toprak örnek noktası", "Soil Sample Points"],
    ["Tahmin dönemi", "Forecast Period"],
    ["Veri durumu", "Data Status"],
    ["Toprak Özellikleri", "Soil Properties"],
    ["Doku Sınıfı", "Texture Class"],
    ["Organik Karbon", "Organic Carbon"],
    ["Azot İçeriği", "Nitrogen Content"],
    ["Katyon Değişim Kapasitesi", "Cation Exchange Capacity"],
    ["İklim Özeti", "Climate Summary"],
    ["önümüzdeki 7 gün", "next 7 days"],
    ["Sıcaklık Aralığı", "Temperature Range"],
    ["Toplam Yağış Beklentisi", "Total Expected Precipitation"],
    ["Toplam Referans Buharlaşma-Terleme", "Total Reference Evapotranspiration"],
    ["Deneysel ürün toprak eşikleri", "Experimental Crop Soil Thresholds"],
    ["Toprak verisi alınamadığı için ürün sıralaması hesaplanamadı.", "Crop ranking could not be calculated because soil data was unavailable."],
    ["Bu rapor bilgilendirme amaçlıdır", "This report is for informational purposes"],
    ["resmi bir toprak analiz raporunun yerini tutmaz", "it does not replace an official soil analysis report"],
    ["Toprak verileri", "Soil data"],
    ["iklim verileri", "climate data"],
    ["doğrudan saha ölçümü değildir", "are not direct field measurements"],
    ["yerinde toprak tahlili", "on-site soil testing"],
    ["önerilir", "is recommended"],
    ["kurumsal veri kapsamı/yayın yetkisi ayrıca doğrulanmalıdır", "institutional data scope/publication authority should be verified separately"],
    ["bağımsız önizleme", "independent preview"],
    ["Kurumsal sahiplik ve yayın yetkisi doğrulanmamıştır", "Institutional ownership and publication authority have not been verified"],
    ["İlçeler Arası Hava Karşılaştırması", "Inter-District Weather Comparison"],
    ["Çoklu Parsel Karşılaştırma", "Multi-Parcel Comparison"],
    ["Tümünü Göster", "Show All"],
    ["Yazdır", "Print"],
    ["CSV İndir", "Download CSV"],
    ["Tümünü Temizle", "Clear All"],
    ["Listeden çıkar", "Remove from list"],
    ["Henüz karşılaştırmaya eklenmiş parsel yok.", "No parcels have been added to the comparison yet."],
    ["Karşılaştırmaya Ekle", "Add to Comparison"],
    ["Parsel", "Parcel"],
    ["Kaynak alan", "Source Area"],
    ["Toprak pH", "Soil pH"],
    ["Deneysel eşik", "Experimental Threshold"],
    ["Toprak eşik sıralaması", "Soil Threshold Ranking"],
    ["Ekilen Ürün", "Planted Crop"],
    ["7g Sıcaklık", "7-Day Temperature"],
    ["7g Toplam Yağış", "7-Day Total Precipitation"],
    ["7g Don Durumu", "7-Day Frost Status"],
    ["Önce karşılaştırma tablosunun yüklenmesini bekleyin.", "Wait for the comparison table to finish loading first."],
    ["CSV dışa aktarılamadı.", "Could not export CSV."],
    ["Parsel doğrulanamadı", "Parcel could not be verified"],
    ["Parsel analizi yapılamadı", "Parcel analysis could not be completed"],
    ["Tam", "Complete"],
    ["Kısmi", "Partial"],
    ["Alınamadı", "Unavailable"],
    ["Seçiniz", "Select"],
    ["İptal", "Cancel"],
    ["Onayla", "Confirm"],
    ["Kaydet", "Save"],
    ["Sil", "Delete"],
    ["Temizle", "Clear"],
    ["Düzenle", "Edit"],
    ["Detaylar", "Details"],
    ["Geri", "Back"],
    ["İleri", "Next"],
    ["Önceki", "Previous"],
    ["Sonraki", "Next"],
    ["Aç", "Open"],
    ["Yenile", "Refresh"],
    ["Yükleniyor...", "Loading..."],
    ["Yükleniyor…", "Loading…"],
    ["Başarılı", "Successful"],
    ["Başarısız", "Failed"],
    ["Uyarı", "Warning"],
    ["Hata", "Error"],
    ["Dikkat", "Caution"],
    ["Harita", "Map"],
    ["Katman", "Layer"],
    ["Katmanlar", "Layers"],
    ["Konum", "Location"],
    ["Konum ara", "Search location"],
    ["Konum bulunamadı", "Location not found"],
    ["Parsel bulunamadı", "Parcel not found"],
    ["İlçe", "District"],
    ["Mahalle", "Neighborhood"],
    ["Mahalle adı", "Neighborhood name"],
    ["Ada", "Block"],
    ["Alan", "Area"],
    ["Mesafe", "Distance"],
    ["Ölçüm", "Measurement"],
    ["Yol Tarifi", "Directions"],
    ["Paylaş", "Share"],
    ["İndir", "Download"],
    ["Yazdır / PDF", "Print / PDF"],
    ["Veri Kaynağı", "Data Source"],
    ["Veri kaynakları", "Data Sources"],
    ["Son güncelleme", "Last Updated"],
    ["Güncelleme tarihi", "Update Date"],
    ["Sabit veri", "Static Data"],
    ["Canlı veri", "Live Data"],
    ["Tahmin", "Forecast"],
    ["Gözlem", "Observation"],
    ["Orta", "Moderate"],
    ["Yüksek", "High"],
    ["Çok yüksek", "Very High"],
    ["Çok düşük", "Very Low"],
    ["Yağmurlu", "Rainy"],
    ["Hafif yağmur", "Light rain"],
    ["Parçalı bulutlu", "Partly cloudy"],
    ["Bulutlu", "Cloudy"],
    ["Açık", "Clear"],
    ["Sisli", "Foggy"],
    ["Karlı", "Snowy"],
    ["Fırtınalı", "Stormy"],
    ["Çarşamba", "Wednesday"],
    ["Perşembe", "Thursday"],
    ["Cuma", "Friday"],
    ["Cumartesi", "Saturday"],
    ["Pazar", "Sunday"],
    ["Pazartesi", "Monday"],
    ["Salı", "Tuesday"],
    ["Oca", "Jan"],
    ["Şub", "Feb"],
    ["Nis", "Apr"],
    ["Haz", "Jun"],
    ["Tem", "Jul"],
    ["Ağu", "Aug"],
    ["Eyl", "Sep"],
    ["Eki", "Oct"],
    ["Kas", "Nov"],
    ["Ara", "Dec"],
    ["saat", "hours"],
    ["gün", "days"],
    ["maks", "max"],
    ["sa", "h"],
    ["D", "E"],
    ["K", "N"],
    ["G", "S"],
    ["B", "W"],
    ["Pzt", "Mon"],
    ["Sal", "Tue"],
    ["Çar", "Wed"],
    ["Per", "Thu"],
    ["Cum", "Fri"],
    ["Cmt", "Sat"],
    ["Paz", "Sun"],
    ["DKD", "ENE"],
    ["KKD", "NNE"],
    ["KBD", "WNW"],
    ["BGD", "WSW"],
    ["GGD", "SSE"],
    ["GGB", "SSW"],
    ["KD", "NE"],
    ["KB", "NW"],
    ["GD", "SE"],
    ["GB", "SW"]
  ];

    ["ABB", "Ankara Metropolitan Municipality (ABB)"],
    ["CBS BAŞKENT", "GIS CAPITAL"],
    ["Adres, mahalle veya yer ara…", "Search for an address, neighborhood, or place…"],
    ["birikimi", "accumulation"],
    ["Ocak", "January"],
    ["Şubat", "February"],
    ["Mart", "March"],
    ["Nisan", "April"],
    ["Mayıs", "May"],
    ["Haziran", "June"],
    ["Temmuz", "July"],
    ["Ağustos", "August"],
    ["Eylül", "September"],
    ["Ekim", "October"],
    ["Kasım", "November"],
    ["Aralık", "December"],
    ["KKB", "NNW"],

  const exact = new Map(translations);
  const phrases = translations
    .filter(([from]) => from.length > 2 && /\s|[–—/&₀≤°]/u.test(from))
    .sort((a, b) => b[0].length - a[0].length);
  const tokens = translations
    .filter(([from]) => from.length > 1 && !/\s/u.test(from))
    .sort((a, b) => b[0].length - a[0].length);

  const escapeRegExp = value => value.replace(/[.*+?^$()|[\]\\]/g, '\\$&');
  const replacePhrase = (value, from, to) => {
    const pattern = from.trim().split(/\s+/u).map(escapeRegExp).join('\\s+');
    return value.replace(new RegExp(pattern, 'gu'), to);
  };
  const replaceToken = (value, from, to) => {
    const pattern = new RegExp('(^|[^\\p{L}\\p{N}])' + escapeRegExp(from) + '(?=$|[^\\p{L}\\p{N}])', 'gu');
    return value.replace(pattern, (_match, prefix) => prefix + to);
  };

  function translate(value) {
    if (typeof value !== 'string' || !value.trim()) return value;
    const leading = value.match(/^\s*/u)?.[0] || '';
    const trailing = value.match(/\s*$/u)?.[0] || '';
    const core = value.slice(leading.length, value.length - trailing.length || value.length);
    if (exact.has(core)) return leading + exact.get(core) + trailing;
    let output = core.replace(
      /(\d+)\s+saat içinde\s*(\d+)\s+saat don bekleniyor\s+\(ilk:\s*([^)]+)\)/u,
      (_match, windowHours, frostHours, first) =>
        frostHours + ' hours of frost are expected within the next ' + windowHours + ' hours (first: ' + first + ')'
    );
    for (const [from, to] of phrases) output = replacePhrase(output, from, to);
    for (const [from, to] of tokens) output = replaceToken(output, from, to);
    return leading + output + trailing;
  }

  const skipTags = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE', 'PRE', 'NOSCRIPT']);
  const translatedAttributes = ['title', 'aria-label', 'aria-description', 'placeholder', 'alt'];

  function translateNode(node) {
    if (!node) return;
    if (node.nodeType === Node.TEXT_NODE) {
      const parent = node.parentElement;
      if (!parent || skipTags.has(parent.tagName) || parent.isContentEditable) return;
      const next = translate(node.nodeValue);
      if (next !== node.nodeValue) node.nodeValue = next;
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const el = node;
    if (skipTags.has(el.tagName)) return;
    for (const attr of translatedAttributes) {
      if (el.hasAttribute(attr)) {
        const current = el.getAttribute(attr);
        const next = translate(current);
        if (next !== current) el.setAttribute(attr, next);
      }
    }
    if (el instanceof HTMLInputElement && ['button', 'submit', 'reset'].includes(el.type)) {
      const next = translate(el.value);
      if (next !== el.value) el.value = next;
    }
    for (const child of el.childNodes) translateNode(child);
  }

  // Convert the app's explicit tr-TR date formatting calls to English.
  for (const method of ['toLocaleDateString', 'toLocaleString', 'toLocaleTimeString']) {
    const original = Date.prototype[method];
    if (typeof original !== 'function' || original.__englishGIS) continue;
    const localized = function(locales, options) {
      const requested = Array.isArray(locales) ? locales : [locales];
      const useEnglish = requested.some(locale => typeof locale === 'string' && locale.toLowerCase().startsWith('tr'));
      return original.call(this, useEnglish ? 'en-GB' : locales, options);
    };
    localized.__englishGIS = true;
    Date.prototype[method] = localized;
  }

  function applyEnglish() {
    document.documentElement.lang = 'en';
    document.querySelectorAll('title').forEach(el => { el.textContent = translate(el.textContent); });
    translateNode(document.body);
    if (window.Chart) {
      try {
        window.Chart.defaults.locale = 'en-GB';
        if (window.Chart.instances) {
          Object.values(window.Chart.instances).forEach(chart => {
            if (chart.options) {
              chart.options.locale = 'en-US';
              if (chart.options.plugins) {
                Object.values(chart.options.plugins).forEach(plugin => {
                  if (plugin && typeof plugin.text === 'string') plugin.text = translate(plugin.text);
                });
              }
              if (chart.options.scales) {
                Object.values(chart.options.scales).forEach(scale => {
                  if (scale && scale.title && typeof scale.title.text === 'string') {
                    scale.title.text = translate(scale.title.text);
                  }
                });
              }
            }
            if (chart.data) {
              if (Array.isArray(chart.data.labels)) {
                chart.data.labels = chart.data.labels.map(label => typeof label === 'string' ? translate(label) : label);
              }
              if (Array.isArray(chart.data.datasets)) {
                chart.data.datasets.forEach(dataset => {
                  if (dataset && typeof dataset.label === 'string') dataset.label = translate(dataset.label);
                });
              }
            }
            chart.update('none');
          });
        }
      } catch (_) {}
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyEnglish, { once: true });
  } else {
    applyEnglish();
  }

  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'characterData') {
        translateNode(record.target);
      } else if (record.type === 'attributes') {
        const target = record.target;
        const attr = record.attributeName;
        if (attr && translatedAttributes.includes(attr) && target.hasAttribute(attr)) {
          const current = target.getAttribute(attr);
          const next = translate(current);
          if (next !== current) target.setAttribute(attr, next);
        }
      } else {
        for (const added of record.addedNodes) translateNode(added);
      }
    }
  });
  observer.observe(document.documentElement, {
    subtree: true, childList: true, characterData: true,
    attributes: true, attributeFilter: translatedAttributes
  });
})();
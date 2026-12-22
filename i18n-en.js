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
    ["GB", "SW"],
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
["Bağımsız Tarımsal CBS önizlemesi", "Independent Agricultural GIS preview"],
    ["Bağımsız harita & agrometeoroloji önizlemesi", "Independent map & agrometeorology preview"],
    ["ABB Resmî Sitesi ↗", "ABB Official Website ↗"],
    ["Ankara Büyükşehir Belediyesi", "Ankara Metropolitan Municipality"],
    ["resmî web sitesi — ayrı site", "official website — external site"],
    ["Uygulama JavaScript gerektirir.", "This application requires JavaScript."],
    ["Lütfen tarayıcınızda JavaScript'i etkinleştirip sayfayı yenileyin.", "Please enable JavaScript in your browser and refresh the page."],
    ["Sol panel (kaydır)", "Left panel (swipe)"],
    ["Sağ panel (kaydır)", "Right panel (swipe)"],
    ["Araç menüsü", "Tools menu"],
    ["Harita araçları menüsü", "Map tools menu"],
    ["Altlık Harita", "Basemap"],
    ["Uydu, topo, OSM…", "Satellite, terrain, OSM…"],
    ["Genel Görünüm", "Overview"],
    ["Ankara'ya dön", "Return to Ankara"],
    ["Ölçüm Aracı", "Measurement Tool"],
    ["Mesafe / alan", "Distance / area"],
    ["Haritayı dışa aktar", "Export map"],
    ["Konumum", "My Location"],
    ["Konumumu canlı takip et (GPS)", "Track my location live (GPS)"],
    ["Canlı takip (aç/kapa)", "Live tracking (toggle)"],
    ["Katman Lejantı", "Layer Legend"],
    ["Renk anahtarı", "Legend"],
    ["İlçe Karşılaştırma", "District Comparison"],
    ["İlçeler arası hava karşılaştırması", "Inter-district weather comparison"],
    ["Hava durumu tablosu", "Weather table"],
    ["Baraj Doluluk", "Reservoir Levels"],
    ["ASKİ su kaynakları", "ASKİ water resources"],
    ["Parsel Karşılaştırma", "Parcel Comparison"],
    ["Toprak / iklim / ürün", "Soil / climate / crop"],
    ["Ürün seçin", "Select a crop"],
    ["Ürün seçin", "Select a crop"],
    ["Yapılaşmış Alan", "Built-up Areas"],
    ["İğne Yapraklı Ağaçlar", "Coniferous Trees"],
    ["Yaprak Döken Geniş Yapraklı Ağaçlar", "Deciduous Broadleaf Trees"],
    ["Herdem Yeşil Geniş Yapraklı Ağaçlar", "Evergreen Broadleaf Trees"],
    ["Alçak Boylu Odunsu Bitkiler", "Low-Growing Woody Vegetation"],
    ["Kalıcı Otsu Bitki Örtüsü", "Permanent Herbaceous Cover"],
    ["Mevsimsel Otsu Bitki Örtüsü", "Seasonal Herbaceous Cover"],
    ["Liken ve Yosunlar", "Lichens and Mosses"],
    ["Bitkisiz / Seyrek Bitkili Alan", "Bare / Sparsely Vegetated Areas"],
    ["Su Yüzeyi", "Water Bodies"],
    ["Kar ve Buz", "Snow and Ice"],
    ["Kıyı Tampon Bölgesi", "Coastal Buffer Zone"],
    ["Kapsama Alanı Dışı", "Outside Coverage Area"],
    ["Bina, yol, beton/asfalt kaplı yapay yüzeyler", "Buildings, roads, and other sealed artificial surfaces"],
    ["Çam, ladin, köknar gibi iğne yapraklı orman", "Coniferous forests such as pine, spruce, and fir"],
    ["Meşe, kayın gibi mevsimlik yaprak döken orman", "Deciduous forests such as oak and beech"],
    ["Zeytin, çınar gibi yıl boyu yeşil kalan ağaçlar", "Evergreen trees such as olive and plane trees"],
    ["Çalılık, maki, fundalık örtüsü", "Shrubland, maquis, and heathland"],
    ["Çayır, mera gibi yıl boyu kalıcı ot örtüsü", "Permanent grass cover such as meadows and pastures"],
    ["Ekili tarla, mevsimsel tarım bitkisi örtüsü", "Cropland and seasonal crop cover"],
    ["Kayalık/tundra tipi liken-yosun örtüsü", "Lichen and moss cover on rocky or tundra-like terrain"],
    ["Çıplak toprak, kayalık, kumul, tuzla gibi bitki örtüsü çok az/yok", "Bare soil, rocks, dunes, and salt flats with little or no vegetation"],
    ["Göl, nehir, baraj, deniz gibi su kütlesi", "Bodies of water such as lakes, rivers, reservoirs, and seas"],
    ["Kalıcı kar veya buzul örtüsü", "Permanent snow or glacier cover"],
    ["Bu katmanın veri kapsama alanının dışında", "Outside this layer's data coverage"],
    ["Su / Çıplak Zemin", "Water / Bare Ground"],
    ["Seyrek Bitki Örtüsü", "Sparse Vegetation"],
    ["Orta Yoğunluk", "Moderate Density"],
    ["İyi Bitki Örtüsü", "Healthy Vegetation Cover"],
    ["Yoğun Bitki Örtüsü", "Dense Vegetation Cover"],
    ["Düşük geri saçılım", "Low backscatter"],
    ["Yüksek geri saçılım", "High backscatter"],
    ["bitkisiz / çıplak zemin", "bare / unvegetated ground"],
    ["çok yoğun bitki örtüsü", "very dense vegetation"],
    ["çıplak zemin", "bare ground"],
    ["0.00 (bare / çıplak zemin)", "0.00 (bare ground)"],
    ["Çıplak Zemin", "Bare Ground"],
    ["Katman Bilgisi", "Layer Information"],
    ["Katman:", "Layer:"],
    ["Tür:", "Type:"],
    ["Kaynak:", "Source:"],
    ["Açıklama", "Description"],
    ["Bu katmanı tıklayarak ek bilgi alabilirsiniz. Harita üzerindeki öğeler hakkında detaylı veri için katman seçeneklerini kullanın.", "Click this layer for more information. Use the layer options to view detailed data about map features."],
    ["📏 Haritada noktalara tıklayarak ölçüm yapın. Bitirmek için çift tıklayın.", "📏 Click points on the map to measure. Double-click to finish."],
    ["Ölçüm aracını kapat", "Close measurement tool"],
    ["Tarayıcınız konum servisini desteklemiyor.", "Your browser does not support geolocation."],
    ["Konum alınamadı:", "Could not get location:"],
    ["Konumunuz alınamadı. Tarayıcı izinlerini kontrol edin.", "Your location could not be retrieved. Check your browser permissions."],
    ["Canlı konum takibi açıldı — en hassas GPS sabitlemesi bekleniyor…", "Live location tracking started — waiting for the most accurate GPS fix…"],
    ["Canlı konum takibi kapatıldı.", "Live location tracking stopped."],
    ["Buradasınız", "You are here"],
    ["Hassasiyet:", "Accuracy:"],
    ["Konum bulundu", "Location found"],
    ["hassasiyet", "accuracy"],
    ["canlı takip sürüyor", "live tracking is active"],
    ["Konum bulundu (±", "Location found (±"],
    ["Bir tarla parseline tıklayıp açılan popup'tan", "Click a field parcel and use the popup's"],
    ["Henüz karşılaştırmaya eklenmiş parsel yok. Bir tarla parseline tıklayıp açılan popup'tan", "No parcels have been added to the comparison yet. Click a field parcel and use the popup's"],
    ["Sıc.", "Temp."],
    ["Rüzg.", "Wind"],
    ["Kimlik doğrulaması gerekli.", "Identity verification is required."],
    ["Haritada yeniden seç", "Reselect on the map"],
    ["Çıkar", "Remove"],
    ["Parsel kimliği doğrulanamadı. Haritada yeniden seçin; yalnızca kayıtlı konuma gidildi.", "Parcel identity could not be verified. Reselect it on the map; only the saved location was opened."],
    ["Arşiv verisi yükleniyor…", "Loading archive data…"],
    ["Sol panel", "Left panel"],
    ["Sağ panel", "Right panel"],
    ["kaydır", "swipe"],
    ["ölçüm yapın", "measure"],
    ["çift tıklayın", "double-click"],
    ["Buradasınız", "You are here"],
    ["Hassasiyet", "Accuracy"],
    ["KKB", "NNW"],
["butonunu kullanın.", "button."],
    ["Başlık", "Title"],
    ["Hava durumu", "Weather"],
    ["Sıc.", "Temp."],
    ["Rüzg.", "Wind"],
    ["İşlem tamamlandı", "Operation completed"],
    ["İşlem başarısız", "Operation failed"],
    ["Katman seçenekleri", "Layer options"],
    ["Harita üzerindeki öğeler", "Map features"],
    ["Veri kapsamı", "Data coverage"],
    ["Önizleme", "Preview"],
    ["resmî", "official"],
    ["Ayrı site", "External site"],
    ["Çalışma alanı", "Workspace"],
    ["Yapılaşmış Area", "Built-up Areas"],
    ["Herdem Yeşil", "Evergreen"],
    ["İğne Yapraklı", "Coniferous"],
    ["Yaprak Döken", "Deciduous"],
    ["Bitki Örtüsü", "Vegetation Cover"],
    ["Otsu", "Herbaceous"],
    ["Odunsu", "Woody"],
    ["Mera", "Pasture"],
    ["Çayır", "Meadow"],
    ["Çıplak", "Bare"],
    ["Seyrek", "Sparse"],
    ["Tuzla", "Salt flat"],
    ["Kum", "Sand"],
    ["Kayalık", "Rocky"],
    ["Buzul", "Glacier"],
    ["Nehir", "River"],
    ["Göl", "Lake"],
    ["Baraj", "Reservoir"],
    ["Deniz", "Sea"],
    ["Haritada noktalara tıklayarak ölçüm yapın. Bitirmek için çift tıklayın.", "Click points on the map to measure. Double-click to finish."],
    ["ASKİ Baraj Doluluk Oranları", "ASKİ Reservoir Levels"],
    ["°K", "°N"],
    ["°D", "°E"],
    ["Konum bulundu", "Location found"],
    ["Kaydedilmiş konum", "Saved location"],
    ["Kayıtlı konum", "Saved location"],
    ["Parsel Karşılaştırması", "Parcel Comparison"],
    ["İlçe Karşılaştırması", "District Comparison"]
  ];


  // Complete English labels for the Analysis Layers panel and its sublayers.
  translations.push(
    ["Çevre & Kuraklık", "Environment & Land"],
    ["Çevre & Arazi", "Environment & Land"],
    ["Bitki Örtüsü", "Vegetation Cover"],
    ["Toprak Özellikleri", "Soil Properties"],
    ["İklim & Sıcaklık", "Climate & Temperature"],
    ["Su & Nem", "Water & Moisture"],
    ["Arazi Örtüsü (CORINE)", "Land Cover (CORINE)"],
    ["Yükseklik Kabartması", "Elevation Relief"],
    ["Aerosol Yoğunluğu (AOD)", "Aerosol Optical Depth (AOD)"],
    ["VIIRS Termal Anomalileri (NASA GIBS)", "VIIRS Thermal Anomalies (NASA GIBS)"],
    ["Kuraklık İndeksi (EDO)", "Drought Index (EDO)"],
    ["NDVI Bitki Örtüsü", "NDVI Vegetation Index"],
    ["EVI Gelişmiş Bitki İndeksi", "EVI Enhanced Vegetation Index"],
    ["Yaprak Alan İndeksi (LAI)", "Leaf Area Index (LAI)"],
    ["FPAR Işık Soğurumu", "FPAR Light Absorption"],
    ["Net Fotosentez", "Net Photosynthesis"],
    ["Organik Karbon (0–5 cm)", "Organic Carbon (0–5 cm)"],
    ["Kil Oranı (0–5 cm)", "Clay Content (0–5 cm)"],
    ["Kum Oranı (0–5 cm)", "Sand Content (0–5 cm)"],
    ["Silt (ince toprak fraksiyonu, 0–5 cm)", "Silt (fine soil fraction, 0–5 cm)"],
    ["Azot İçeriği (0–5 cm)", "Nitrogen Content (0–5 cm)"],
    ["Katyon Değişim Kapasitesi (CEC)", "Cation Exchange Capacity (CEC)"],
    ["Hacim Ağırlığı (0–5 cm)", "Bulk Density (0–5 cm)"],
    ["WRB Toprak Sınıfı", "WRB Soil Classification"],
    ["Yüzey Sıcaklığı (LST)", "Land Surface Temperature (LST)"],
    ["Kar Örtüsü (NDSI)", "Snow Cover (NDSI)"],
    ["Kök Bölgesi Toprak Nemi", "Root Zone Soil Moisture"],
    ["Gerçek Renkli", "True Color"],
    ["Gerçek NDVI", "True NDVI"],
    ["Sentinel-3 Yüzey Sıcaklığı", "Sentinel-3 Surface Temperature"],
    ["Sentinel-5P Atmosfer", "Sentinel-5P Atmosphere"],
    ["Ankara ili içinde arama yapılmaktadır", "Searching within Ankara Province"],
    ["ÇEVRE & ARAZİ", "ENVIRONMENT & LAND"],
    ["BİTKİ ÖRTÜSÜ", "VEGETATION COVER"],
    ["İKLİM & SICAKLIK", "CLIMATE & TEMPERATURE"],
    ["SU & NEM", "WATER & MOISTURE"],
    ["ÇEVRE & ARAZI", "ENVIRONMENT & LAND"],
    ["ÇEVRE & ARAZİ", "ENVIRONMENT & LAND"],
    ["BITKI ÖRTÜSÜ", "VEGETATION COVER"],
    ["BİTKİ ÖRTÜSÜ", "VEGETATION COVER"],
    ["İKLIM & TEMPERATURE", "CLIMATE & TEMPERATURE"],
    ["İKLİM & TEMPERATURE", "CLIMATE & TEMPERATURE"],
    ["İKLİM & SICAKLIK", "CLIMATE & TEMPERATURE"],
    ["Mahalle sınırları zoom", "Neighborhood boundaries are visible at zoom"],
    ["ve üzerinde görünür.", "and above."]
  );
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

    output = output.replace(/°K/gu, '°N').replace(/°D/gu, '°E');    for (const [from, to] of phrases) output = replacePhrase(output, from, to);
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

  // Keep numeric output (coordinates, volumes and measurements) in English format too.
  const originalNumberLocale = Number.prototype.toLocaleString;
  if (typeof originalNumberLocale === 'function' && !originalNumberLocale.__englishGIS) {
    const localizedNumber = function(locales, options) {
      const requested = Array.isArray(locales) ? locales : [locales];
      const useEnglish = requested.some(locale => typeof locale === 'string' && locale.toLowerCase().startsWith('tr'));
      return originalNumberLocale.call(this, useEnglish ? 'en-GB' : locales, options);
    };
    localizedNumber.__englishGIS = true;
    Number.prototype.toLocaleString = localizedNumber;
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
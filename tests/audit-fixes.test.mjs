import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {dirname,join} from 'node:path';
const root=join(dirname(fileURLToPath(import.meta.url)),'..');
const read=path=>readFile(join(root,path),'utf8');

test('preview identity is independent and explicit',async()=>{
 const html=await read('index.html'),build=await read('scripts/build-preview.mjs'),manifest=JSON.parse(await read('manifest.json'));
 assert.ok(html.includes('Bağımsız harita &amp; agrometeoroloji önizlemesi'));
 assert.ok(!html.includes('Coğrafi Bilgi Sistemleri Şube Müdürlüğü'));
 assert.ok(!html.includes('alt="ABB logosu"'));
 assert.ok(build.includes('resmî ABB hizmeti değildir'));
 assert.ok(build.includes('preview-notice-close'));
 assert.equal(manifest.orientation,'any');
 assert.ok(manifest.description.includes('resmî ABB hizmeti değildir'));
});

test('EOX Cloudless is not presented as HLS',async()=>{
 const html=await read('index.html'),module=await read('gibs-imerg-hls-carbon.js');
 assert.ok(html.includes('EOX Sentinel-2 Cloudless (2024)'));
 assert.ok(html.includes('HLS ürünü değildir'));
 assert.ok(module.includes('bu katman HLS ürünü değildir'));
 assert.ok(module.includes('EOX Sentinel-2 Cloudless 2024 arşiv mozaiği'));
});

test('carbon demo discloses synthetic fixture data',async()=>{
 const html=await read('index.html'),module=await read('gibs-imerg-hls-carbon.js');
 assert.ok(html.includes('Karbon Senaryosu (Demo)'));
 assert.ok(html.includes('GEDI L4B ürünü değildir'));
 assert.ok(module.includes('sentetik noktalar'));
 assert.ok(module.includes('GEDI L4B ürünü, saha ölçümü veya resmî karbon envanteri değildir'));
 assert.ok(!module.includes('<small>GEDI L4B Verisi</small>'));
});

test('EDO is moved to environment group and counts updated',async()=>{
 const html=await read('index.html'),environment=html.indexOf('<!-- KATEGORİ 5: ÇEVRE -->'),vegetation=html.indexOf('<!-- KATEGORİ 1: BİTKİ ÖRTÜSÜ -->'),drought=html.indexOf('id="tog-edo"');
 assert.ok(drought>environment&&drought<vegetation);
 assert.ok(html.includes('Çevre &amp; Kuraklık</span>\n      <span class="cat-count">5'));
 assert.ok(html.includes('Toprak Özellikleri</span>\n      <span class="cat-count">9'));
});

test('dynamic Leaflet attributions are visible',async()=>{
 const html=await read('index.html');
 assert.ok(!html.includes('.leaflet-control-attribution{display:none!important;}'));
 assert.ok(html.includes('map.attributionControl?.setPrefix(false)'));
 assert.ok(!html.includes('© ABB CBS &nbsp;|&nbsp; © OpenStreetMap'));
 assert.ok(html.includes('RainViewer radar karoları'));
});

test('weather tabs use native buttons and ARIA keyboard tab semantics',async()=>{
 const html=await read('index.html');
 assert.ok(html.includes('class="btabs" role="tablist"'));
 assert.equal((html.match(/role="tab" id="weather-tab-/g)||[]).length,15);
 assert.ok(html.includes('id="saatlik-wrap" role="tabpanel"'));
 assert.ok(html.includes('id="chart-wrap" role="tabpanel"'));
 assert.ok(html.includes("event.key === 'ArrowRight'"));
 assert.ok(html.includes("event.key === 'ArrowLeft'"));
});

test('hosting headers include HSTS and restricted browser permissions',async()=>{
 const config=JSON.parse(await read('firebase.json')),headers=config.hosting.headers[0].headers;
 assert.ok(headers.some(h=>h.key==='Strict-Transport-Security'&&h.value.includes('max-age=')));
 assert.ok(headers.some(h=>h.key==='Permissions-Policy'&&h.value.includes('geolocation=(self)')));
});

test('preview metadata prevents indexing and adds social cards',async()=>{
 const html=await read('index.html');
 assert.ok(html.includes('<meta name="robots" content="noindex,nofollow">'));
 assert.ok(html.includes('<meta property="og:title"'));
 assert.ok(html.includes('<meta name="twitter:card"'));
});

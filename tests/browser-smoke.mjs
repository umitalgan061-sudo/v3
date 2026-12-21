import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
import assert from 'node:assert/strict';
import S from '../scientific-engine.js';
const dist=resolve('dist'), mime={'.html':'text/html; charset=utf-8','.js':'application/javascript','.mjs':'application/javascript','.json':'application/json','.png':'image/png','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{try{const url=new URL(req.url,'http://localhost'),p=resolve(dist,'.'+(url.pathname==='/'?'/index.html':url.pathname));if(!p.startsWith(dist+'/'))throw Error('path');const data=await readFile(p);res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream'});res.end(data);}catch{res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port;
const parcelFixture={type:'Feature',properties:{OBJECTID:7,GlobalID:'c806fb0f-ff55-412e-bba8-3f9d1d9f9ff0',ada:5,parsel:3,ilce:'Çankaya',mahalleadi:'Fixture',nitelik:'Tarla'},geometry:{type:'Polygon',coordinates:[[[32.8,39.9],[32.81,39.9],[32.81,39.91],[32.8,39.91],[32.8,39.9]]]}};
const fixtureSchema={geometryType:'esriGeometryPolygon',currentVersion:11,maxRecordCount:10,fields:[{name:'OBJECTID',type:'esriFieldTypeOID'},{name:'GlobalID',type:'esriFieldTypeGlobalID'},{name:'ada',type:'esriFieldTypeInteger'},{name:'parsel',type:'esriFieldTypeInteger'},{name:'mahalleadi',type:'esriFieldTypeString'}]};
const nowDay=S.localDay(),startDay=Date.parse(nowDay+'T00:00:00Z');
const weatherFixture={timezone:'Europe/Istanbul',daily_units:{temperature_2m_min:'°C',temperature_2m_max:'°C',precipitation_sum:'mm',et0_fao_evapotranspiration:'mm'},daily:{time:Array.from({length:10},(_,i)=>new Date(startDay+(i-3)*86400000).toISOString().slice(0,10)),temperature_2m_min:[-99,-99,-99,1,1,1,1,1,1,1],temperature_2m_max:[-98,-98,-98,5,5,5,5,5,5,5],precipitation_sum:[99,99,99,2,2,2,2,2,2,2],et0_fao_evapotranspiration:[99,99,99,3,3,3,3,3,3,3]}};
const libs={
 '/leaflet@1.9.4/dist/leaflet.js':'leaflet/dist/leaflet.js',
 '/esri-leaflet@3.0.10/dist/esri-leaflet.js':'esri-leaflet/dist/esri-leaflet.js',
 '/npm/chart.js@3.9.1/dist/chart.min.js':'chart.js/dist/chart.min.js',
 '/leaflet-velocity@1.9.1/dist/leaflet-velocity.min.js':'leaflet-velocity/dist/leaflet-velocity.min.js',
 '/leaflet@1.9.4/dist/leaflet.css':'leaflet/dist/leaflet.css',
 '/leaflet-velocity@1.9.1/dist/leaflet-velocity.min.css':'leaflet-velocity/dist/leaflet-velocity.min.css'
};
let browser;
try{
 browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
 for(const viewport of [{width:1366,height:900},{width:390,height:844}]){
  const context=await browser.newContext({viewport,serviceWorkers:'block'});
  const page=await context.newPage(),proxy=[],errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',async route=>{
   const u=new URL(route.request().url());
   if(u.pathname.endsWith('.ashx')){proxy.push(u.pathname);return route.abort();}
   if(u.origin===origin)return route.continue();
   if(libs[u.pathname]&&['unpkg.com','cdn.jsdelivr.net'].includes(u.hostname)){
    return route.fulfill({path:resolve('node_modules',libs[u.pathname]),contentType:u.pathname.endsWith('.css')?'text/css':'application/javascript'});
   }
   if(u.hostname==='baskentcbs.ankara.bel.tr'&&/FeatureServer\/[0-3](?:\/query)?$/.test(u.pathname)){
    const p=u.searchParams;
    if(!u.pathname.endsWith('/query')&&p.get('f')==='json')return route.fulfill({json:fixtureSchema});
    if(p.get('returnIdsOnly')==='true')return route.fulfill({json:{objectIdFieldName:'OBJECTID',objectIds:u.pathname.includes('/2/query')&&['OBJECTID=7','ada=5 AND parsel=3'].includes(p.get('where'))?[7]:null}});
    if(p.get('objectIds')==='7'&&p.get('f')==='geojson')return route.fulfill({json:{type:'FeatureCollection',features:[parcelFixture]}});
   }
   if(u.hostname==='api.open-meteo.com'&&u.pathname==='/v1/elevation')return route.fulfill({json:{elevation:[900]}});
   if(u.hostname==='api.open-meteo.com'&&u.searchParams.get('past_days')==='3')return route.fulfill({json:weatherFixture});
   if(u.hostname==='maps.isric.org'&&u.searchParams.get('REQUEST')==='GetFeatureInfo'){
    const layer=u.searchParams.get('LAYERS')||'';
    const val=layer.startsWith('phh2o')?70:layer.startsWith('nitrogen')?200:layer.startsWith('soc')?200:layer.startsWith('cec')?250:layer.startsWith('silt')?400:300;
    return route.fulfill({json:{features:[{properties:{pixel_value:val}}]}});
   }
   // No live external data, credentials or private provider calls in CI.
   return route.abort();
  });
  await page.addInitScript(()=>{localStorage.setItem('abb_tarim_ui',JSON.stringify({overlays:{ndvi10:true,s2rgb:true}}));window.print=()=>{};});
  await page.goto(origin+'/',{waitUntil:'load'});
  await page.waitForFunction(()=>window.map&&window.tarimsalProviderClient,{},{timeout:15000});
  assert.equal(await page.locator('body').getAttribute('data-tarimsal-preview'),'true');
  assert.equal(await page.locator('#preview-notice').count(),1);
  await page.locator('#preview-notice-close').click();
  await page.locator('#preview-notice').waitFor({state:'hidden'});
  await page.evaluate(()=>{window.toggleOverlay('ndvi10',document.getElementById('tog-ndvi10'));window.toggleFirmsPoints();openAskiPanel();});
  assert.match(await page.locator('#aski-content').textContent(),/yapılandırılmamıştır/);
  await page.evaluate(()=>closeAskiPanel());
  assert.equal(await page.locator('#tog-ndvi10').getAttribute('aria-disabled'),'true');
  await page.evaluate(()=>{document.getElementById('ap-ada').value='5';document.getElementById('ap-parsel').value='3';});
  await page.evaluate(()=>searchParsel());
  assert.equal(await page.evaluate(()=>parselHighlight?.getLayers().length),1);
  await page.evaluate(()=>{document.getElementById('ap-ada').value='99';});
  await page.evaluate(()=>searchParsel());
  assert.match(await page.locator('#ap-result').textContent(),/bulunamadı/);
  assert.equal(await page.evaluate(()=>parselHighlight===null),true);
  await page.evaluate(async fixture=>{await showFeaturePopup({...fixture,parcelSource:{service:ABB_BASE,layerId:2}},{label:'Tarla'},L.latLng(39.905,32.805));},parcelFixture);
  await page.locator('#parcel-compare-action').waitFor({state:'visible'});
  await page.locator('#parcel-compare-action').click();
  const records=await page.evaluate(()=>getParselCompareList());
  assert.equal(records.length,1);
  assert.equal(records[0].identity.district,'çankaya');
  assert.equal(await page.evaluate(async()=>!!(await findParselGeometry(getParselCompareList()[0]))),true);
  const analyzed=await page.evaluate(async()=>{const r=await fetchParselCompareRow(getParselCompareList()[0]);return {rain:r.totalRain,min:r.minTemp,hash:r.analysis.context.geometryHash,status:r.analysis.status,points:r.analysis.context.points.length};});
  assert.equal(analyzed.rain,14);
  assert.equal(analyzed.min,1);
  assert.equal(analyzed.status,'complete');
  await page.locator('#tarla-crop-select').selectOption('bugday');
  await page.locator('#water-scenario-panel').waitFor({state:'visible',timeout:15000});
  await page.locator('#water-scenario-panel summary').click();
  await page.locator('#wb-calc').click();
  assert.match(await page.locator('#wb-result').textContent(),/tamamını girin/);
  await page.evaluate(()=>{for(const [id,val] of Object.entries({root:1,capacity:100,initial:40,rain:100,efficiency:50,depletion:50,kc:1}))document.getElementById('wb-'+id).value=val;});
  await page.locator('#wb-calc').click();
  assert.match(await page.locator('#wb-result').textContent(),/Senaryo toplamı/);
  assert.equal(await page.locator('#wb-result tbody tr').count(),7);
  await page.locator('#parcel-report-action').click();
  await page.waitForFunction(hash=>document.getElementById('parcel-report').textContent.includes(hash),analyzed.hash);
  assert.match(await page.locator('#parcel-report').textContent(),/14\.0 mm/);
  await page.waitForFunction(()=>!document.body.classList.contains('print-report-mode'));
  await page.evaluate(()=>{closePopup();openParselCompare();});
  await page.waitForFunction(()=>lastParselCompareResults.length===1&&!!lastParselCompareResults[0]?.analysis);
  const downloadPromise=page.waitForEvent('download',{timeout:10000});
  await page.getByRole('button',{name:'CSV İndir'}).click();
  const download=await downloadPromise;
  assert.equal(download.suggestedFilename(),'tarimsal-parsel-karsilastirma.csv');
  const csv=await readFile(await download.path(),'utf8');
  assert.ok(csv.includes(analyzed.hash));assert.ok(csv.includes('"14"'));
  await page.evaluate(()=>closeParselCompare());
  await page.evaluate(()=>{closePopup();localStorage.setItem(PARSEL_COMPARE_KEY,JSON.stringify([{ada:5,parsel:3,mahalle:'Fixture',lat:39.905,lon:32.805,ekilenUrun:'bugday',not:'koru'}]));openParselCompare();});
  await page.getByRole('button',{name:'Haritada yeniden seç'}).waitFor({state:'visible'});
  assert.equal(await page.evaluate(async()=>!!(await findParselGeometry(getParselCompareList()[0]))),false);
  assert.equal(await page.evaluate(()=>getParselCompareList()[0].not),'koru');
  assert.deepEqual(proxy,[]);
  assert.deepEqual(errors,[]);
  console.log('Chromium fixture smoke PASS '+viewport.width+'x'+viewport.height);
  await context.close();
 }
}finally{await browser?.close();await new Promise(r=>server.close(r));}

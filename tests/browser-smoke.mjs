import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
import assert from 'node:assert/strict';
const dist=resolve('dist'), mime={'.html':'text/html; charset=utf-8','.js':'application/javascript','.mjs':'application/javascript','.json':'application/json','.png':'image/png','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{try{const url=new URL(req.url,'http://localhost'),p=resolve(dist,'.'+(url.pathname==='/'?'/index.html':url.pathname));if(!p.startsWith(dist+'/'))throw Error('path');const data=await readFile(p);res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream'});res.end(data);}catch{res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port;
const parcelFixture={type:'Feature',properties:{OBJECTID:7,GlobalID:'c806fb0f-ff55-412e-bba8-3f9d1d9f9ff0',ada:5,parsel:3,ilce:'Çankaya',mahalleadi:'Fixture',nitelik:'Tarla'},geometry:{type:'Polygon',coordinates:[[[32.8,39.9],[32.81,39.9],[32.81,39.91],[32.8,39.91],[32.8,39.9]]]}};
const fixtureSchema={geometryType:'esriGeometryPolygon',currentVersion:11,maxRecordCount:10,fields:[{name:'OBJECTID',type:'esriFieldTypeOID'},{name:'GlobalID',type:'esriFieldTypeGlobalID'},{name:'ada',type:'esriFieldTypeInteger'},{name:'parsel',type:'esriFieldTypeInteger'},{name:'mahalleadi',type:'esriFieldTypeString'}]};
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
   // No live external data, credentials or private provider calls in CI.
   return route.abort();
  });
  await page.addInitScript(()=>localStorage.setItem('abb_tarim_ui',JSON.stringify({overlays:{ndvi10:true,s2rgb:true}})));
  await page.goto(origin+'/',{waitUntil:'load'});
  await page.waitForFunction(()=>window.map&&window.tarimsalProviderClient,{},{timeout:15000});
  assert.equal(await page.locator('body').getAttribute('data-tarimsal-preview'),'true');
  assert.equal(await page.locator('#preview-notice').count(),1);
  await page.evaluate(()=>{window.toggleOverlay('ndvi10',document.getElementById('tog-ndvi10'));window.toggleFirmsPoints();openAskiPanel();});
  assert.match(await page.locator('#aski-content').textContent(),/yapılandırılmamıştır/);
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

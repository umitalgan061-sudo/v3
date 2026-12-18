/* R8-C: shared verified parcel analysis, explicit dates and source lineage.
 * This module does not contact a provider itself. Data adapters are injected. */
(function(root){
'use strict';
const P=typeof module==='object'&&module.exports?require('./parcel-identity.js'):root.TarimsalParcel;
const S=typeof module==='object'&&module.exports?require('./scientific-engine.js'):root.TarimsalScience;
const DAY=86400000,fields=Object.freeze({temperature_2m_min:'°C',temperature_2m_max:'°C',precipitation_sum:'mm',et0_fao_evapotranspiration:'mm'});
const soilUnits=Object.freeze({ph:'pH',clay:'%',sand:'%',silt:'%',soc:'g/kg',nitrogen:'g/kg',cec:'cmol/kg'});
function dateKey(n){return new Date(n).toISOString().slice(0,10);}
function sevenDays(raw,today){
 const date=Date.parse(today+'T00:00:00Z');
 if(!Number.isFinite(date)||dateKey(date)!==today)throw Error('invalid-day');
 const days=Array.from({length:7},(_,i)=>dateKey(date+i*DAY));
 const result={time:days};const coverage={};
 const daily=raw?.daily,units=raw?.daily_units;
 const eligible=raw?.timezone==='Europe/Istanbul'&&Array.isArray(daily?.time);
 for(const [key,unit] of Object.entries(fields)){
  result[key]=days.map(day=>{
   if(!eligible||units?.[key]!==unit||!Array.isArray(daily[key]))return null;
   const i=daily.time.indexOf(day);if(i<0||daily.time.lastIndexOf(day)!==i)return null;
   const x=daily[key][i];return typeof x==='number'&&Number.isFinite(x)&&(!['precipitation_sum','et0_fao_evapotranspiration'].includes(key)||x>=0)?x:null;
  });
 }
 for(let i=0;i<7;i++)if(result.temperature_2m_min[i]!==null&&result.temperature_2m_max[i]!==null&&result.temperature_2m_min[i]>result.temperature_2m_max[i]){
  result.temperature_2m_min[i]=null;result.temperature_2m_max[i]=null;
 }
 for(const key of Object.keys(fields))coverage[key]=result[key].filter(x=>x!==null).length;
 return {daily:result,coverage,units:fields,from:days[0],to:days[6],status:Object.values(coverage).every(v=>v===7)?'complete':Object.values(coverage).some(v=>v>0)?'partial':'unavailable'};
}
function localHour(now){
 const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'}).formatToParts(now);
 const get=k=>p.find(x=>x.type===k).value;
 return get('year')+'-'+get('month')+'-'+get('day')+'T'+get('hour')+':00';
}
function recentHourly(raw,now,n){
 const h=raw?.hourly,u=raw?.hourly_units;
 if(raw?.timezone!=='Europe/Istanbul'||!Array.isArray(h?.time)||u?.temperature_2m!=='°C'||u?.precipitation!=='mm'||u?.relative_humidity_2m!=='%')return null;
 const hour=localHour(now),end=Date.parse(hour+':00Z');
 const keys=Array.from({length:n},(_,i)=>new Date(end-(n-i)*3600000).toISOString().slice(0,16));
 const out={time:keys,temperature_2m:[],precipitation:[],relative_humidity_2m:[]};
 for(const k of keys){
  const i=h.time.indexOf(k);if(i<0||h.time.lastIndexOf(k)!==i)return null;
  for(const name of ['temperature_2m','precipitation','relative_humidity_2m']){
   const v=h[name]?.[i];if(!Number.isFinite(v)||name==='precipitation'&&v<0||name==='relative_humidity_2m'&&(v<0||v>100))return null;
   out[name].push(v);
  }
 }
 return out;
}
function soilResult(raw){
 const values={};
 for(const k of Object.keys(soilUnits)){
  const v=raw?.[k];values[k]=Number.isFinite(v)&&v>=0&&(k!=='ph'||v>0&&v<=14)&&(!['clay','sand','silt'].includes(k)||v<=100)?v:null;
 }
 const count=Object.values(values).filter(v=>v!==null).length;
 return {values,units:soilUnits,coverage:{validFields:count,expectedFields:7}, status:count===7?'complete':count?'partial':'unavailable'};
}
function freeze(obj){if(obj&&typeof obj==='object'&&!Object.isFrozen(obj)){for(const v of Object.values(obj))freeze(v);Object.freeze(obj);}return obj;}
async function context(feature,expected,service,layers,now=new Date()){
 const identity=P.identity(feature,service,layers);
 if(!P.validIdentity(expected,service,layers)||!P.matches(expected,identity)||!P.validateAnkaraGeometry(feature.geometry))throw Error('parcel-unverified');
 const b=S.bounds(feature.geometry);
 // Fixed geometry-derived point selection (not click location) keeps report and comparison comparable.
 const points=S.sample(feature.geometry,(b.minLat+b.maxLat)/2,(b.minLon+b.maxLon)/2);
 if(!points.length)throw Error('no-interior-sample');
 const hash=await root.crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify({type:feature.geometry.type,coordinates:feature.geometry.coordinates})));
 return freeze({schemaVersion:1,identity,geometryHash:Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join(''),crs:'EPSG:4326',points,details:P.currentDetails(feature),verifiedAt:now.toISOString(),verification:'source-linked'});
}
async function analyze(feature,expected,options){
 const {service,layers,soil,weather,now=()=>new Date(),signal}=options;
 const start=now(),ctx=await context(feature,expected,service,layers,start);
 if(signal?.aborted)throw Error('aborted');
 const [lat,lon]=ctx.points[0];
 const settled=await Promise.allSettled([Promise.resolve().then(()=>soil(ctx.points)),Promise.resolve().then(()=>weather(lat,lon))]);
 if(signal?.aborted)throw Error('aborted');
 const completed=now(),rawSoil=settled[0].status==='fulfilled'?settled[0].value:null,rawWeather=settled[1].status==='fulfilled'?settled[1].value:null;
 const soilData=soilResult(rawSoil),wx=sevenDays(rawWeather,S.localDay(start));
 const soilMeta={provider:'ISRIC SoilGrids',sourceVersion:null,method:'0–5 cm WMS point mean',methodVersion:'1',spatialResolutionM:250,observedAt:null,fetchedAt:null,retrievedAt:completed.toISOString(),limitations:['Model point samples, not an area-weighted raster statistic or laboratory observation.','Provider version and uncertainty unavailable in WMS response.']};
 const weatherMeta={provider:'Open-Meteo',sourceVersion:null,method:'daily forecast, valid dates aligned to local calendar',methodVersion:'1',spatialResolutionM:null,observedAt:null,fetchedAt:null,retrievedAt:completed.toISOString(),limitations:['Grid forecast; not a station observation.','Model issuance and exact resolution not returned by this adapter.']};
 return freeze({schemaVersion:1,requestId:root.crypto.randomUUID(),context:ctx,computedAt:completed.toISOString(),timezone:'Europe/Istanbul',
 status:soilData.status==='complete'&&wx.status==='complete'?'complete':soilData.status==='unavailable'&&wx.status==='unavailable'?'unavailable':'partial',
 soil:{...soilData,...soilMeta},weather:{...wx,...weatherMeta,recent48:recentHourly(rawWeather,start,48),recent72:recentHourly(rawWeather,start,72)}});
}
function csvCell(v){
 if(v===null||v===undefined)return '""';
 let text=String(v);
 // Protect spreadsheet imports from formula injection, never emit formulas.
 if(typeof v==='string'&&/^[\s]*[=+@-]|^[\t\r\n]/.test(text))text="'"+text;
 return '"'+text.replace(/"/g,'""')+'"';
}
function comparisonCsv(rows){
 if(!Array.isArray(rows)||rows.length===0||rows.some(r=>!r))throw Error('incomplete-comparison');
 const header=['İlçe','Mahalle','Ada','Parsel','Kaynak alan (m²)','Analiz durumu','Geometri SHA-256','Tahmin başlangıç','Tahmin bitiş','Yağış (mm)','pH','Analiz zamanı'];
 const output=[header];
 for(const r of rows){
  const a=r.analysis,p=a?.context.details||{};
  output.push([p.district,p.mahalle,p.ada,p.parsel,p.alanM2,a?.status??(r.verificationRequired?'verification_required':'unavailable'),a?.context.geometryHash,a?.weather.from,a?.weather.to,a?S.completeSum(a.weather.daily.precipitation_sum):null,a?.soil.values.ph,a?.computedAt]);
 }
 return '\uFEFF'+output.map(row=>row.map(csvCell).join(';')).join('\r\n')+'\r\n';
}
const api={context,analyze,sevenDays,recentHourly,soilResult,localHour,comparisonCsv};
if(typeof module==='object'&&module.exports)module.exports=api;else root.TarimsalAnalysis=Object.freeze(api);
})(globalThis);

import test from 'node:test';
import assert from 'node:assert/strict';
import A from '../parcel-analysis.js';
import P from '../parcel-identity.js';
const fixed=new Date('2026-12-18T21:05:00Z'),today='2026-12-19';
const dates=Array.from({length:10},(_,i)=>new Date(Date.UTC(2026,11,16+i)).toISOString().slice(0,10));
const raw={timezone:'Europe/Istanbul',daily_units:{temperature_2m_min:'°C',temperature_2m_max:'°C',precipitation_sum:'mm',et0_fao_evapotranspiration:'mm'},daily:{time:dates,temperature_2m_min:[-100,-100,-100,1,2,3,4,5,6,7],temperature_2m_max:[-90,-90,-90,8,8,8,8,8,8,8],precipitation_sum:[99,99,99,0,1,2,3,4,5,6],et0_fao_evapotranspiration:[99,99,99,1,1,1,1,1,1,1]}};
const service='https://fixture.invalid/FeatureServer',layers=[2];
const feature={parcelSource:{service,layerId:2,serviceVersion:11.4,sourceRevision:null},properties:{ada:'01',parsel:'003',ilce:'Çankaya',mahalleadi:'Fixture',objectid:7,globalid:'e8d6240c-4e0b-4abc-b752-c26b9a60e349'},geometry:{type:'Polygon',coordinates:[[[32.8,39.9],[32.81,39.9],[32.81,39.91],[32.8,39.91],[32.8,39.9]]]}};
const identity=P.identity(feature,service,layers);
const deps={service,layers,now:()=>fixed,soil:async()=>({ph:7,clay:30,sand:30,silt:40,soc:20,nitrogen:2,cec:25}),weather:async()=>raw};
test('past days excluded and Istanbul midnight selects next civil day',()=>{const r=A.sevenDays(raw,today);assert.equal(r.status,'complete');assert.deepEqual(r.daily.precipitation_sum,[0,1,2,3,4,5,6]);assert.equal(r.from,today);assert.equal(r.to,'2026-12-25');assert.equal(r.daily.temperature_2m_min[0],1);});
test('duplicates, missing dates, unknown units, reversed temperature and negative rainfall become missing, not zero',()=>{
 const a=structuredClone(raw);a.daily.time[4]=today;a.daily.temperature_2m_min[5]=99;a.daily.precipitation_sum[6]=-1;a.daily_units.et0_fao_evapotranspiration='in';
 const r=A.sevenDays(a,today);
 assert.equal(r.status,'partial');assert.equal(r.daily.precipitation_sum[0],null);assert.equal(r.daily.temperature_2m_min[2],null);assert.equal(r.daily.precipitation_sum[3],null);assert.equal(r.coverage.et0_fao_evapotranspiration,0);
 assert.equal(A.sevenDays({...raw,timezone:'UTC'},today).status,'unavailable');
});
test('72 recent Istanbul hours exclude current and future, require complete valid units',()=>{
 const end=Date.parse('2026-12-19T00:00:00Z'),time=Array.from({length:73},(_,i)=>new Date(end-(72-i)*3600000).toISOString().slice(0,16));
 const h={timezone:'Europe/Istanbul',hourly_units:{temperature_2m:'°C',precipitation:'mm',relative_humidity_2m:'%'},hourly:{time,temperature_2m:Array(73).fill(8),precipitation:Array(73).fill(0),relative_humidity_2m:Array(73).fill(80)}};
 const result=A.recentHourly(h,fixed,72);assert.equal(result.time.length,72);assert.equal(result.time.at(-1),'2026-12-18T23:00');h.hourly.precipitation[0]=null;assert.equal(A.recentHourly(h,fixed,72),null);assert.equal(A.recentHourly(h,fixed,48).time.length,48);
});
test('verified shared result has stable geometry hash, different request IDs, fixed interior sampling and unknown observation time',async()=>{
 const a=await A.analyze(feature,identity,deps),b=await A.analyze(feature,identity,deps);assert.equal(a.status,'complete');assert.equal(a.context.geometryHash,b.context.geometryHash);assert.match(a.context.geometryHash,/^[a-f0-9]{64}$/);assert.deepEqual(a.context.points,b.context.points);assert.notEqual(a.requestId,b.requestId);assert.equal(a.weather.observedAt,null);assert.equal(a.soil.fetchedAt,null);assert.equal(a.weather.from,today);assert.ok(Object.isFrozen(a.weather.daily.time));
});
test('unverified or changed parcel never invokes providers',async()=>{
 let calls=0;const d={...deps,soil:async()=>{calls++;},weather:async()=>{calls++;}};
 await assert.rejects(A.analyze(feature,{...identity,parcel:'other'},d),/parcel-unverified/);assert.equal(calls,0);
 const bad={...feature,geometry:{type:'Polygon',coordinates:[]}};await assert.rejects(A.analyze(bad,identity,d),/parcel-unverified/);assert.equal(calls,0);
});
test('partial provider failure retains source status, zero valid rainfall and no fabricated source time',async()=>{
 const a=await A.analyze(feature,identity,{...deps,soil:async()=>{throw Error('offline')}});
 assert.equal(a.status,'partial');assert.equal(a.soil.status,'unavailable');assert.equal(a.soil.values.ph,null);assert.equal(a.weather.daily.precipitation_sum[0],0);
});
test('abort blocks adapter use or prevents returned result',async()=>{
 const c=new AbortController();c.abort();let calls=0;await assert.rejects(A.analyze(feature,identity,{...deps,signal:c.signal,soil:async()=>{calls++;}}),/aborted/);assert.equal(calls,0);
 const c2=new AbortController();await assert.rejects(A.analyze(feature,identity,{...deps,signal:c2.signal,soil:async()=>{c2.abort();return null;}}),/aborted/);
});
test('CSV export uses source results, Turkish UTF-8 BOM, missing states, no formula injection or private notes',async()=>{
 const a=await A.analyze({...feature,properties:{...feature.properties,mahalleadi:'=1+1'}},P.identity({...feature,properties:{...feature.properties,mahalleadi:'=1+1'}},service,layers),deps);
 const csv=A.comparisonCsv([{analysis:a,p:{not:'private note'}},{verificationRequired:true}]);
 assert.ok(csv.startsWith('\uFEFF'));assert.match(csv,/"'=1\+1"/);assert.match(csv,/"verification_required"/);assert.doesNotMatch(csv,/private note/);assert.throws(()=>A.comparisonCsv([null]));
});

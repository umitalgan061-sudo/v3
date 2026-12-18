import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFile} from 'node:fs/promises';
const {createClient}=createRequire(import.meta.url)('../provider-client.js');
const BASE='https://test.example/tarimsalcbs/index.html', W='https://api.open-meteo.com/v1/forecast?latitude=40', payload={daily:{time:['2026-12-18'],temperature_2m_max:[8]}};
const res=(d=payload,status=200,headers={})=>({ok:status===200,status,headers:{get:k=>headers[k]},json:async()=>d});
const make=(fetch,extra={})=>createClient({base:BASE,fetch,sleep:async()=>{},...extra});
test('registered host only',async()=>{let n=0;const c=make(async()=>{n++;return res()});for(const u of ['https://api.open-meteo.com.evil.test/a','https://user:pass@api.open-meteo.com/a','/private','http://api.open-meteo.com/a'])await assert.rejects(c.get(u),/unregistered-provider|invalid-url/);assert.equal(n,0);});
test('deduplication, TTL and no stale fallback',async()=>{let n=0,t=1000;const c=make(async()=>++n===1?res():res({},500),{now:()=>t});assert.deepEqual(await Promise.all([c.get(W,100),c.get(W,100)]),[payload,payload]);await c.get(W,100);assert.equal(n,1);t+=101;await assert.rejects(c.get(W,100),/http-500/);assert.equal(n,2);});
test('transient retry and authentication error',async()=>{let n=0;const c=make(async()=>++n===1?res({},503):res());await c.get(W);assert.equal(n,2);const d=make(async()=>res({},403));await assert.rejects(d.get(W),/http-403/);assert.equal(d.status().find(s=>s.id==='weather').status,'auth-required');});
test('429 retry-after blocks requests',async()=>{let n=0,t=1000;const c=make(async()=>++n===1?res({},429,{'Retry-After':'5'}):res(),{now:()=>t});await assert.rejects(c.get(W),/http-429/);await assert.rejects(c.get(W),/rate-limited/);assert.equal(n,1);t+=5001;await c.get(W);assert.equal(n,2);});
test('circuit opens after terminal failures',async()=>{let n=0;const c=make(async()=>{n++;return res({},500)});for(let i=0;i<3;i++)await assert.rejects(c.get(W),/http-500/);await assert.rejects(c.get(W),/circuit-open/);assert.equal(n,3);});
test('timeout includes JSON read',async()=>{let n=0;const c=make(async()=>{n++;return {ok:true,json:()=>new Promise(()=>{})}},{timeoutMs:5});await assert.rejects(c.get(W),/timeout/);assert.equal(n,2);});
test('invalid JSON and error response',async()=>{const c=make(async()=>({ok:true,json:async()=>{throw Error('parse')}}));await assert.rejects(c.get(W),/invalid-json/);await assert.rejects(make(async()=>res({error:true})).get(W),/invalid-data/);});
test('preview blocks unconfigured proxies without network',async()=>{let n=0;const c=make(async()=>{n++;return res()},{preview:true});for(const p of ['aski-proxy.ashx','sentinelhub-proxy.ashx','firms-proxy.ashx'])await assert.rejects(c.get(p),/not-configured/);assert.equal(n,0);assert.equal(c.status().filter(s=>s.status==='not-configured').length,3);});
test('proxy schema and redacted status',async()=>{const c=make(async()=>res({ok:true,value:0.4}));assert.equal((await c.get('sentinelhub-proxy.ashx?action=point&lat=40')).value,0.4);assert.doesNotMatch(JSON.stringify(c.status()),/lat=40|https:/);await assert.rejects(make(async()=>res({ok:true,barajlar:[]})).get('aski-proxy.ashx'),/invalid-data/);const f=make(async()=>res({type:'FeatureCollection',features:[],count:0}));assert.equal((await f.get('firms-proxy.ashx')).count,0);});
test('concurrency is bounded',async()=>{let a=0,m=0;const c=make(async()=>{a++;m=Math.max(m,a);await new Promise(r=>setTimeout(r,5));a--;return res();},{concurrency:2});await Promise.all(Array.from({length:7},(_,i)=>c.get(W+'&i='+i)));assert.equal(m,2);});
test('page and FIRMS use shared client',async()=>{const h=await readFile(new URL('../index.html',import.meta.url),'utf8'),f=await readFile(new URL('../firms-active-fire.js',import.meta.url),'utf8');assert.match(h,/provider-client\.js/);assert.match(h,/return providerClient\.get\(url,ttlMs\)/);assert.doesNotMatch(h,/if\(hit\) return hit\.d/);assert.match(f,/tarimsalProviderClient\.get/);});
test('per-browser shared Open-Meteo budget counts retries and blocks calls without contacting network',async()=>{
 let n=0,t=1000;const c=make(async()=>{n++;return res();},{now:()=>t,perMinute:2,perDay:4});
 await c.get(W);await c.get('https://archive-api.open-meteo.com/v1/archive?x=1');
 await assert.rejects(c.get('https://api.open-meteo.com/v1/forecast?x=2'),/local-budget-exhausted/);assert.equal(n,2);
 assert.equal(c.status().find(s=>s.id==='weather').localBudget.minuteUsed,2);
 t+=60001;await c.get(W);assert.equal(n,3);
});
test('stream and declared response size caps reject oversized provider payloads',async()=>{
 const c=make(async()=>new Response('x'.repeat(60)),{maxBytes:40});
 await assert.rejects(c.get(W),/response-too-large/);
 const d=make(async()=>new Response('{"daily":{}}',{headers:{'Content-Length':'900'}}),{maxBytes:20});
 await assert.rejects(d.get(W),/response-too-large/);
});
test('elevation is validated by the same weather provider gate',async()=>{
 const c=make(async()=>res({elevation:[938]}));assert.equal((await c.get('https://api.open-meteo.com/v1/elevation?latitude=40')).elevation[0],938);
});

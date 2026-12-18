(function(root){
'use strict';
const hosts=Object.freeze({'api.open-meteo.com':'weather','archive-api.open-meteo.com':'archive','air-quality-api.open-meteo.com':'air-quality','flood-api.open-meteo.com':'flood','climate-api.open-meteo.com':'climate','maps.isric.org':'soil'});
const proxies=Object.freeze({'aski-proxy.ashx':'aski','firms-proxy.ashx':'firms','sentinelhub-proxy.ashx':'sentinel'});
const labels=Object.freeze({weather:'Open-Meteo tahmin',archive:'Open-Meteo arşiv','air-quality':'Hava kalitesi',flood:'Nehir debisi',climate:'İklim projeksiyonu',soil:'ISRIC SoilGrids',aski:'ASKİ',firms:'NASA FIRMS',sentinel:'Sentinel Hub'});
class ProviderError extends Error {constructor(code){super(code);this.code=code;}}
function createClient(o={}){
 const scope=new URL('./',o.base||root.location.href),fetcher=o.fetch||root.fetch.bind(root),now=o.now||Date.now,sleep=o.sleep||(ms=>new Promise(r=>setTimeout(r,ms)));
 const cache=new Map(),pending=new Map(),states=new Map(),queues=new Map(),budgets=new Map();
 const proxyIds=Object.values(proxies), limit=o.concurrency??3, timeout=o.timeoutMs??12000;
 const perMinute=o.perMinute??60,perDay=o.perDay??600,maxBytes=o.maxBytes??4_000_000;
 if(![perMinute,perDay,maxBytes].every(n=>Number.isSafeInteger(n)&&n>0))throw new ProviderError('invalid-budget');
 for(const id of Object.keys(labels))states.set(id,{id,label:labels[id],status:o.preview&&proxyIds.includes(id)?'not-configured':'untested',lastSuccess:null,lastError:null,latencyMs:null,failures:0,blockedUntil:0});
 function resolve(raw){
  const u=new URL(raw,scope);let id;
  if(u.username||u.password||u.hash)throw new ProviderError('invalid-url');
  if(u.origin===scope.origin&&u.pathname.startsWith(scope.pathname)){const file=u.pathname.slice(scope.pathname.length);if(Object.hasOwn(proxies,file))id=proxies[file];}
  else if(u.protocol==='https:'&&!u.port&&Object.hasOwn(hosts,u.hostname))id=hosts[u.hostname];
  if(!id)throw new ProviderError('unregistered-provider');return {u,id};
 }
 function validate(id,d){
  if(!d||typeof d!=='object'||Array.isArray(d)||d.error||d.ok===false)throw new ProviderError('invalid-data');
  if(id==='weather'&&Array.isArray(d.elevation)&&d.elevation.length===1&&Number.isFinite(d.elevation[0]))return d;
  if(id==='soil'&&!Array.isArray(d.features))throw new ProviderError('invalid-data');
  if(id==='aski'&&(!d.ok||!Array.isArray(d.barajlar)||!d.barajlar.length))throw new ProviderError('invalid-data');
  if(id==='firms'&&(d.type!=='FeatureCollection'||!Array.isArray(d.features)||!Number.isFinite(d.count)))throw new ProviderError('invalid-data');
  if(id==='sentinel'&&(!d.ok||!(d.value===null||Number.isFinite(d.value))))throw new ProviderError('invalid-data');
  if(['weather','archive','air-quality','flood','climate'].includes(id)&&!['current','current_weather','hourly','daily'].some(k=>d[k]&&typeof d[k]==='object'))throw new ProviderError('invalid-data');
  return d;
 }
 async function acquire(id){let q=queues.get(id);if(!q){q={active:0,wait:[]};queues.set(id,q);}if(q.active<limit)q.active++;else{if(q.wait.length>=32)throw new ProviderError('busy');await new Promise(r=>q.wait.push(r));}return ()=>{const next=q.wait.shift();if(next)next();else q.active--;};}
 function retryAfter(v){if(!v)return 60000;const n=Number(v);return Number.isFinite(n)?Math.max(1000,n*1000):Math.max(1000,Date.parse(v)-now()||60000);}
 function budgetGroup(id){return ['weather','archive','air-quality','flood','climate'].includes(id)?'open-meteo':id;}
 function spend(id){
  const k=budgetGroup(id),t=now(),a=(budgets.get(k)||[]).filter(n=>n>t-86400000);
  if(a.length>=perDay||a.filter(n=>n>t-60000).length>=perMinute)throw new ProviderError('local-budget-exhausted');
  a.push(t);budgets.set(k,a);
 }
 async function decode(r){
  const claimed=Number(r.headers?.get('Content-Length'));
  if(Number.isFinite(claimed)&&claimed>maxBytes)throw new ProviderError('response-too-large');
  if(!r.body?.getReader)return r.json(); // injected test adapters only
  const reader=r.body.getReader(),decoder=new TextDecoder();let bytes=0,str='';
  try{for(;;){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>maxBytes){await reader.cancel();throw new ProviderError('response-too-large');}str+=decoder.decode(value,{stream:true});}return JSON.parse(str+decoder.decode());}
  finally{reader.releaseLock();}
 }
 async function attempt(u,id){
  const ctrl=new AbortController();let timer;
  try{return await Promise.race([(async()=>{
   spend(id);
   let r;try{r=await fetcher(u.href,{signal:ctrl.signal,cache:'no-store',credentials:'same-origin',redirect:'error'});}catch{throw new ProviderError(ctrl.signal.aborted?'timeout':'network');}
   if(!r.ok){const e=new ProviderError('http-'+r.status);if(r.status===429)e.wait=retryAfter(r.headers?.get('Retry-After'));throw e;}
   try{return await decode(r);}catch(e){if(e instanceof ProviderError)throw e;throw new ProviderError(ctrl.signal.aborted?'timeout':'invalid-json');}
  })(),new Promise((_,reject)=>{timer=setTimeout(()=>{ctrl.abort();reject(new ProviderError('timeout'));},timeout);})]);}finally{clearTimeout(timer);}
 }
 async function load(u,id,ttl){
  const s=states.get(id);if(s.blockedUntil>now())throw new ProviderError(s.status==='rate-limited'?'rate-limited':'circuit-open');
  const release=await acquire(id),start=now();
  try{
   if(s.blockedUntil>now())throw new ProviderError(s.status==='rate-limited'?'rate-limited':'circuit-open');
   let d;for(let i=0;;i++){try{d=validate(id,await attempt(u,id));break;}catch(e){if(i===0&&['network','timeout','http-502','http-503','http-504'].includes(e.code)){await sleep(300);if(s.blockedUntil>now())throw new ProviderError(s.status==='rate-limited'?'rate-limited':'circuit-open');continue;}throw e;}}
   s.lastSuccess=now();s.latencyMs=now()-start;
   // A concurrent success must not lift an active rate/auth/circuit block.
   if(s.blockedUntil<=now()){s.status=s.latencyMs>5000?'slow':'ok';s.lastError=null;s.failures=0;s.blockedUntil=0;}
   if(ttl>0){cache.delete(u.href);cache.set(u.href,{at:now(),ttl,d});while(cache.size>64)cache.delete(cache.keys().next().value);}return d;
  }catch(e){if(['circuit-open','rate-limited'].includes(e.code))throw e;
   if(s.blockedUntil>now()&&s.status==='rate-limited'&&e.code!=='http-429')throw e;
   s.lastError=e.code||'unknown';s.failures++;s.status=e.code==='http-429'?'rate-limited':['http-401','http-403'].includes(e.code)?'auth-required':'unavailable';if(e.code==='http-429')s.blockedUntil=Math.max(s.blockedUntil,now()+e.wait);else if(s.status==='auth-required')s.blockedUntil=now()+60000;else if(s.failures>=3)s.blockedUntil=now()+30000;throw e;}finally{release();}
 }
 async function get(raw,ttl=0){
  const {u,id}=resolve(raw),key=u.href;if(o.preview&&proxyIds.includes(id))throw new ProviderError('not-configured');
  ttl=Math.min(30*86400000,Math.max(0,Number(ttl)||0));const hit=cache.get(key);
  if(ttl>0&&hit&&now()-hit.at<Math.min(ttl,hit.ttl))return hit.d;if(hit)cache.delete(key);
  if(pending.has(key))return pending.get(key);const p=load(u,id,ttl);pending.set(key,p);try{return await p;}finally{pending.delete(key);}
 }
 function status(){return Array.from(states.values(),s=>({...s,localBudget:{scope:'browser-session',group:budgetGroup(s.id),minuteLimit:perMinute,dayLimit:perDay,minuteUsed:(budgets.get(budgetGroup(s.id))||[]).filter(n=>n>now()-60000).length,dayUsed:(budgets.get(budgetGroup(s.id))||[]).filter(n=>n>now()-86400000).length},status:s.lastSuccess!==null&&['ok','slow'].includes(s.status)&&now()-s.lastSuccess>3600000?'not-recently-checked':s.status}));}
 return Object.freeze({get,status});
}
const api={createClient,ProviderError};if(typeof module==='object'&&module.exports)module.exports=api;else root.TarimsalProviders=Object.freeze(api);
})(globalThis);

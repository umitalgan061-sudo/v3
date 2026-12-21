import {runtimeConfig} from './runtime-config.mjs';
export async function readBackendStatus(config, fetcher=globalThis.fetch) {
  const cfg=runtimeConfig(config);
  if(!cfg.backendConfigured) return {state:'configuration_required',providers:[]};
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),5000);
  try {
    const results=await Promise.all(['/api/v1/health','/api/v1/capabilities','/api/v1/providers/status'].map(async path=>{
      const r=await fetcher(cfg.backendOrigin+path,{signal:controller.signal,credentials:'omit',redirect:'error',cache:'no-store'});
      if(!r.ok) throw new Error('http_error');
      return r.json();
    }));
    const [health,caps,status]=results;
    if(health.gateway!=='ready'||!Array.isArray(caps.providers)||!Array.isArray(status.providers)) throw new Error('invalid_contract');
    const providers=['aski','sentinel-hub','firms'].map(id=>{
      const a=caps.providers.find(p=>p?.id===id),b=status.providers.find(p=>p?.id===id);
      return {id,status:a?.status==='configuration_required'&&b?.status==='configuration_required'?'configuration_required':'unverified'};
    });
    return {state:'gateway_reachable',providers};
  } catch {return {state:controller.signal.aborted?'timeout':'unavailable',providers:[]};}
  finally {clearTimeout(timer);controller.abort();}
}
export async function renderBackendStatus(element,config,fetcher){
  if(!element)return;
  // Update only the notice text. Replacing the aside's textContent would
  // destroy its accessible dismiss control and other interactive children.
  const textTarget=typeof element.querySelector==='function' ? (element.querySelector('[data-preview-status-text]')||element) : element;
  textTarget.textContent='Geliştirme önizlemesi — resmî üretim ortamı değildir. Backend durumu kontrol ediliyor.';
  let result;
  try {result=await readBackendStatus(config,fetcher);}catch{result={state:'configuration_required',providers:[]};}
  const messages={configuration_required:'ASKİ, Sentinel Hub ve FIRMS sunucu servisleri bu statik pakette yapılandırılmamıştır.',gateway_reachable:'Gateway erişilebilir; sağlayıcı veri erişimi henüz doğrulanmadı.',timeout:'Backend zaman aşımına uğradı.',unavailable:'Backend erişilemiyor.'};
  textTarget.textContent='Geliştirme önizlemesi — resmî üretim ortamı değildir. '+messages[result.state];
  return result;
}
if(typeof document!=='undefined'){
  const element=document.getElementById('preview-notice');
  const origin=document.body?.dataset.backendOrigin;
  if(element) renderBackendStatus(element,{environment:'firebase-preview',backendOrigin:origin,approvedOrigins:origin?[origin]:[]});
}

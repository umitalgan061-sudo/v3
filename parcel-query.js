/* ArcGIS bounded, metadata-driven parcel query; all pages or error. */
(function(root){
'use strict';
const id=v=>typeof v==='number'&&Number.isSafeInteger(v)&&v>=0?String(v):typeof v==='string'&&/^\d+$/.test(v)&&Number.isSafeInteger(Number(v))?String(Number(v)):'';
const safeName=v=>typeof v==='string'&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(v);
function schema(m){
 if(m?.geometryType!=='esriGeometryPolygon'||!Array.isArray(m.fields))throw Error('invalid-layer-schema');
 const byType=t=>m.fields.find(f=>f.type===t&&safeName(f.name))?.name;
 const objectIdField=byType('esriFieldTypeOID'),globalIdField=byType('esriFieldTypeGlobalID');
 if(!objectIdField)throw Error('missing-oid');
 return {objectIdField,globalIdField:globalIdField??null,fields:m.fields,serviceVersion:m.currentVersion??null,sourceRevision:m.editingInfo?.lastEditDate??null,pageSize:Math.max(1,Math.min(50,Number.isSafeInteger(m.maxRecordCount)?m.maxRecordCount:50))};
}
function filters(s,input){
 const out=[];
 for(const [key,value] of Object.entries(input)){
  if(value===''||value==null)continue;
  if(key==='objectId'){if(!id(value))throw Error('invalid-oid');out.push(s.objectIdField+'='+id(value));continue;}
  if(!['ada','parsel','mahalleadi','ilce'].includes(key))throw Error('invalid-filter');
  const f=s.fields.find(x=>safeName(x.name)&&x.name.toLowerCase()===key);
  if(!f)throw Error('missing-field');
  if(f.type==='esriFieldTypeString'){const v=String(value);if(v.length>100||/[\u0000-\u001f]/.test(v))throw Error('invalid-input');out.push(f.name+"='"+v.replace(/'/g,"''")+"'");}
  else if(['esriFieldTypeInteger','esriFieldTypeSmallInteger','esriFieldTypeBigInteger','esriFieldTypeDouble','esriFieldTypeSingle'].includes(f.type)&&/^\d{1,15}$/.test(String(value)))out.push(f.name+'='+Number(value));
  else throw Error('invalid-field-type');
 }
 if(!out.length)throw Error('empty-filter');return out.join(' AND ');
}
// Don't trust a returned row solely because its object ID appeared in the result list.
function matchesFilter(s,input,props){
 const norm=v=>String(v).normalize('NFC').trim().toLocaleLowerCase('tr-TR');
 for(const [key,value] of Object.entries(input)){
  if(value===''||value==null)continue;
  const name=key==='objectId'?s.objectIdField:s.fields.find(f=>f.name.toLowerCase()===key)?.name;
  const actual=Object.keys(props||{}).find(k=>k.toLowerCase()===name?.toLowerCase());
  if(!actual||props[actual]==null)return false;
  if(key==='objectId'){if(id(props[actual])!==id(value))return false;continue;}
  const field=s.fields.find(f=>f.name===name);
  if(field.type==='esriFieldTypeString'){if(norm(props[actual])!==norm(value))return false;}
  else if(!/^\d{1,15}$/.test(String(props[actual]))||Number(props[actual])!==Number(value))return false;
 }
 return true;
}
async function json(url,fetcher,signal){
 const ctl=new AbortController(), abort=()=>ctl.abort();if(signal?.aborted)throw Error('aborted');
 signal?.addEventListener('abort',abort,{once:true});const timer=setTimeout(abort,10000);
 try{const r=await fetcher(url,{signal:ctl.signal});if(!r.ok)throw Error('http-'+r.status);
 const reader=r.body?.getReader();if(!reader)throw Error('missing-body');
 const decoder=new TextDecoder();let bytes=0,str='';
 for(;;){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>4_000_000){await reader.cancel();throw Error('response-too-large');}str+=decoder.decode(value,{stream:true});}
 const d=JSON.parse(str+decoder.decode());if(d.error||d.exceededTransferLimit||d.properties?.exceededTransferLimit)throw Error('arcgis-incomplete');return d;
 }finally{clearTimeout(timer);signal?.removeEventListener('abort',abort);}
}
async function query(service,layerId,input,{fetcher=fetch,signal}={}){
 if(![0,1,2,3].includes(layerId))throw Error('invalid-layer');
 const base=service+'/'+layerId;
 const meta=schema(await json(base+'?f=json',fetcher,signal));
 const call=params=>json(base+'/query?'+new URLSearchParams(params),fetcher,signal);
 const where=filters(meta,input);
 const ids=await call({where,returnIdsOnly:'true',f:'json'});
 if(ids.objectIdFieldName?.toLowerCase()!==meta.objectIdField.toLowerCase())throw Error('id-field-mismatch');
 // Observed ArcGIS 11.4 returns null rather than [] for no matching rows.
 if(ids.objectIds===null)return [];
 if(!Array.isArray(ids.objectIds)||ids.objectIds.length>500)throw Error('id-list-invalid-or-too-large');
 const requested=ids.objectIds.map(id);if(requested.some(v=>!v)||new Set(requested).size!==requested.length)throw Error('invalid-id-list');
 const features=[];
 const allowed=new Set([meta.objectIdField.toLowerCase(),meta.globalIdField?.toLowerCase(),'ilce','ilceadi','mahalleadi','mahalle','ada','parsel','nitelik','tapuyuzolcumu','tapuyuzolc']);
 const outFields=meta.fields.filter(f=>safeName(f.name)&&allowed.has(f.name.toLowerCase())).map(f=>f.name).join(',');
 for(let i=0;i<requested.length;i+=meta.pageSize){
  const batch=requested.slice(i,i+meta.pageSize),d=await call({where,objectIds:batch.join(','),outFields,outSR:'4326',returnGeometry:'true',f:'geojson'});
  if(d.type!=='FeatureCollection'||(d.crs&&!['urn:ogc:def:crs:EPSG::4326','EPSG:4326','urn:ogc:def:crs:OGC:1.3:CRS84','OGC:CRS84'].includes(d.crs?.properties?.name))||!Array.isArray(d.features)||d.features.length!==batch.length)throw Error('partial-or-invalid-page');
  const seen=new Set();
  for(const f of d.features){const k=Object.keys(f.properties||{}).find(k=>k.toLowerCase()===meta.objectIdField.toLowerCase()),oid=id(f.properties?.[k]);if(!batch.includes(oid)||seen.has(oid)||!matchesFilter(meta,input,f.properties))throw Error('unexpected-object-id');seen.add(oid);features.push({...f,parcelSource:{service,layerId,objectIdField:meta.objectIdField,globalIdField:meta.globalIdField,serviceVersion:meta.serviceVersion,sourceRevision:meta.sourceRevision}});}
 }
 return features;
}
const api={schema,filters,query};
if(typeof module==='object'&&module.exports)module.exports=api;else root.TarimsalParcelQuery=Object.freeze(api);
})(globalThis);

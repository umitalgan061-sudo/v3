/* R8-A: conservative cadastral identity and planar WGS84 topology checks.
 * GlobalID + full physical identity required; no proximity inference. */
(function(root){
'use strict';
const norm=v=>typeof v==='string'||typeof v==='number'?String(v).normalize('NFC').trim().toLocaleLowerCase('tr-TR'):'';
const oid=v=>typeof v==='number'&&Number.isSafeInteger(v)&&v>=0?String(v):typeof v==='string'&&/^\d{1,16}$/.test(v)&&Number.isSafeInteger(Number(v))?String(Number(v)):'';
const guid=v=>typeof v==='string'&&/^\{?[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}\}?$/i.test(v.trim())?v.trim().replace(/[{}]/g,'').toLowerCase():'';
function field(p,names){const keys=Object.keys(p||{});for(const name of names){const k=keys.find(k=>k.toLowerCase()===name.toLowerCase());if(k!==undefined&&p[k]!==null&&p[k]!==undefined)return p[k];}return null;}
function identity(feature,service,layers){
 const p=feature?.properties||{},s=feature?.parcelSource;
 if(!s||s.service!==service||!layers.includes(s.layerId)||s.globalIdField===null)return null;
 const objectId=oid(field(p,[s.objectIdField||'objectid'])),globalId=guid(field(p,[s.globalIdField||'globalid']));
 const district=norm(field(p,['ilce','ilceadi'])),neighborhood=norm(field(p,['mahalleadi','mahalle'])),block=norm(field(p,['ada'])),parcel=norm(field(p,['parsel']));
 if(!objectId||!globalId||![district,neighborhood,block,parcel].every(v=>v&&v!=='—'))return null;
 return {schemaVersion:2,province:'ankara',district,neighborhood,block,parcel,service,layerId:s.layerId,objectId,globalId,serviceVersion:s.serviceVersion??null,sourceRevision:s.sourceRevision??null};
}
const physicalKey=i=>JSON.stringify([i?.province,i?.district,i?.neighborhood,i?.block,i?.parcel]);
const recordKey=i=>JSON.stringify([i?.service,i?.layerId,i?.objectId,i?.globalId]);
function validIdentity(i,service,layers){return i?.schemaVersion===2&&i.province==='ankara'&&i.service===service&&layers.includes(i.layerId)&&oid(i.objectId)===i.objectId&&!!guid(i.globalId)&&[i.district,i.neighborhood,i.block,i.parcel].every(v=>typeof v==='string'&&v&&v!=='—'&&norm(v)===v);}
function matches(a,b){return !!a&&!!b&&physicalKey(a)===physicalKey(b)&&recordKey(a)===recordKey(b)&&a.serviceVersion===b.serviceVersion&&a.sourceRevision===b.sourceRevision;}
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function intersects(a,b,c,d){return !(Math.max(a[0],b[0])<Math.min(c[0],d[0])||Math.max(c[0],d[0])<Math.min(a[0],b[0])||Math.max(a[1],b[1])<Math.min(c[1],d[1])||Math.max(c[1],d[1])<Math.min(a[1],b[1]))&&cross(a,b,c)*cross(a,b,d)<=0&&cross(c,d,a)*cross(c,d,b)<=0;}
function inside(p,r){let yes=false;for(let i=0,j=r.length-2;i<r.length-1;j=i++){const a=r[i],b=r[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])yes=!yes;}return yes;}
function ringCross(a,b){for(let i=0;i<a.length-1;i++)for(let j=0;j<b.length-1;j++)if(intersects(a[i],a[i+1],b[j],b[j+1]))return true;return false;}
// Broad guard derived from published ABB service extent, padded to permit boundary updates.
// It detects reversed axes or foreign coordinates; it is not a legal district boundary.
const ankaraBounds=Object.freeze([30,38,35,42]);
function validateGeometry(g,bounds=null){
 const polys=g?.type==='Polygon'?[g.coordinates]:g?.type==='MultiPolygon'?g.coordinates:null;
 if(!Array.isArray(polys)||!polys.length)return false;
 let count=0;
 for(const p of polys){if(!Array.isArray(p)||!p.length)return false;for(const r of p){if(!Array.isArray(r)||r.length<4||(count+=r.length)>2000||!r.every(v=>Array.isArray(v)&&v.length===2&&v.every(Number.isFinite)&&Math.abs(v[0])<=180&&Math.abs(v[1])<=90&&(!bounds||(v[0]>=bounds[0]&&v[0]<=bounds[2]&&v[1]>=bounds[1]&&v[1]<=bounds[3])))||!eq(r[0],r.at(-1)))return false;}}
 for(const p of polys){for(const r of p){const n=r.length-1;let area=0;for(let i=0;i<n;i++){const a=r[i],b=r[i+1];if(eq(a,b)||Math.abs(a[0]-b[0])>180)return false;const c=r[(i+2)%n];if(cross(a,b,c)===0&&(a[0]-b[0])*(c[0]-b[0])+(a[1]-b[1])*(c[1]-b[1])>0)return false;area+=cross(r[0],a,b);for(let j=i+1;j<n;j++){if(j===i+1||(i===0&&j===n-1))continue;if(intersects(a,b,r[j],r[j+1]))return false;}}if(!Number.isFinite(area)||area===0)return false;}
 for(let i=1;i<p.length;i++){if(!inside(p[i][0],p[0])||ringCross(p[i],p[0]))return false;for(let j=1;j<i;j++)if(ringCross(p[i],p[j])||inside(p[i][0],p[j])||inside(p[j][0],p[i]))return false;}}
 const inPoly=(point,p)=>inside(point,p[0])&&!p.slice(1).some(r=>inside(point,r));
 for(let i=0;i<polys.length;i++)for(let j=0;j<i;j++){const a=polys[i],b=polys[j];if(a.some(r=>b.some(s=>ringCross(r,s)))||inPoly(a[0][0],b)||inPoly(b[0][0],a))return false;}
 return true;
}
function validateAnkaraGeometry(g){return validateGeometry(g,ankaraBounds);}
function currentDetails(feature){
 const p=feature?.properties||{}; const raw=field(p,['tapuyuzolcumu','tapuyuzolc']);
 const area=typeof raw==='number'||typeof raw==='string'&&raw.trim()!==''?Number(raw):NaN;
 return {ada:field(p,['ada']),parsel:field(p,['parsel']),mahalle:field(p,['mahalleadi','mahalle']),district:field(p,['ilce','ilceadi']),nitelik:field(p,['nitelik']),alanM2:Number.isFinite(area)&&area>0?area:null};
}
function readRecords(storage,key,service,layers){const raw=storage.getItem(key);if(raw===null)return [];const records=JSON.parse(raw);if(!Array.isArray(records)||!records.every(p=>p&&typeof p==='object'&&!Array.isArray(p)))throw Error('invalid-storage');return records.map(p=>({...p,identityStatus:validIdentity(p.identity,service,layers)?'source-linked':'verification_required'}));}
function saveRecords(storage,key,list){const raw=storage.getItem(key);if(raw!==null){const records=JSON.parse(raw);if(!Array.isArray(records)||!records.every(p=>p&&typeof p==='object'&&!Array.isArray(p)))throw Error('invalid-storage');const backup=key+'_before_identity_v2';if(storage.getItem(backup)===null){storage.setItem(backup,raw);if(storage.getItem(backup)!==raw)throw Error('backup-failed');}}const next=JSON.stringify(list);storage.setItem(key,next);if(storage.getItem(key)!==next)throw Error('storage-write-failed');return true;}
const api={norm,oid,identity,validIdentity,physicalKey,recordKey,matches,validateGeometry,validateAnkaraGeometry,currentDetails,readRecords,saveRecords};
if(typeof module==='object'&&module.exports)module.exports=api;else root.TarimsalParcel=Object.freeze(api);
})(globalThis);

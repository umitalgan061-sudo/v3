import test from 'node:test';
import assert from 'node:assert/strict';
import Q from '../parcel-query.js';
const service='https://example.invalid/FeatureServer';
const meta={geometryType:'esriGeometryPolygon',currentVersion:11,maxRecordCount:2,fields:[{name:'OBJECTID',type:'esriFieldTypeOID'},{name:'GlobalID',type:'esriFieldTypeGlobalID'},{name:'ada',type:'esriFieldTypeInteger'},{name:'parsel',type:'esriFieldTypeString'},{name:'mahalleadi',type:'esriFieldTypeString'}]};
function fake(change){const calls=[];return {calls,fetcher:async url=>{const u=new URL(url),p=u.searchParams;calls.push(p);let value= u.pathname.endsWith('/query')?(p.has('returnIdsOnly')?{objectIds:[1,2,3],objectIdFieldName:'OBJECTID'}:{type:'FeatureCollection',features:p.get('objectIds').split(',').map(i=>({properties:{OBJECTID:Number(i),ada:3}}))}):meta;return Response.json(change?change(value,p):value);}};}
test('field type and apostrophe escaping preserve leading zeros for strings',()=>assert.equal(Q.filters(Q.schema(meta),{ada:'003',parsel:'003',mahalleadi:"A'B"}),"ada=3 AND parsel='003' AND mahalleadi='A''B'"));
test('object IDs are paged within metadata limit',async()=>{const f=fake(),r=await Q.query(service,2,{ada:'3'},f);assert.equal(r.length,3);assert.equal(f.calls.length,4);assert.equal(f.calls[2].get('objectIds'),'1,2');assert.equal(r[0].parcelSource.globalIdField,'GlobalID');});
test('partial and duplicate pages fail closed',async()=>{for(const mod of [v=>({...v,exceededTransferLimit:true}),v=>({...v,features:v.features.slice(0,1)}),v=>({...v,features:v.features.map(()=>({properties:{OBJECTID:1}}))})]){const f=fake((v,p)=>p.has('objectIds')?mod(v):v);await assert.rejects(Q.query(service,2,{ada:'3'},f));}});
test('aborted request and malformed layer schema fail closed',async()=>{const ac=new AbortController();ac.abort();await assert.rejects(Q.query(service,2,{ada:'3'},{...fake(),signal:ac.signal}));assert.throws(()=>Q.schema({fields:[]}));});

test('observed ArcGIS 11.4 null objectIds means empty results; no page requests',async()=>{const f=fake((v,p)=>p.has('returnIdsOnly')?{objectIdFieldName:'OBJECTID',objectIds:null}:v);assert.deepEqual(await Q.query(service,2,{ada:'3'},f),[]);assert.equal(f.calls.length,2);});

test('data minimization: request only cadastral fields, not arbitrary attributes',async()=>{const f=fake((v,p)=>p.size===1?{...v,fields:[...v.fields,{name:'personal',type:'esriFieldTypeString'}]}:v);await Q.query(service,2,{ada:'3'},f);assert.ok(!f.calls[2].get('outFields').includes('personal'));assert.ok(f.calls[2].get('outFields').includes('GlobalID'));});

test('rejects rows whose object IDs match but cadastral filters do not',async()=>{const f=fake((v,p)=>p.has('objectIds')?{...v,features:v.features.map(x=>({...x,properties:{...x.properties,ada:4}}))}:v);await assert.rejects(Q.query(service,2,{ada:'3'},f));});
test('string parcel identifiers preserve leading zeros in returned records',async()=>{const f=fake((v,p)=>p.has('objectIds')?{...v,features:v.features.map(x=>({...x,properties:{...x.properties,parsel:'3'}}))}:v);await assert.rejects(Q.query(service,2,{parsel:'003'},f));});

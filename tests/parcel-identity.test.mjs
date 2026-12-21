import test from 'node:test';
import assert from 'node:assert/strict';
import P from '../parcel-identity.js';
const service='https://example.invalid/FeatureServer',layers=[0,1,2,3];
const g1='c806fb0f-ff55-412e-bba8-3f9d1d9f9ff0';
const ring=[[32,39],[32.01,39],[32.01,39.01],[32,39.01],[32,39]], polygon={type:'Polygon',coordinates:[ring]};
const feature={parcelSource:{service,layerId:1,serviceVersion:11},properties:{objectid:7,globalid:g1,ilce:'ÇANKAYA',mahalleadi:'A',ada:2,parsel:'003'},geometry:polygon};
const identity=f=>P.identity(f,service,layers);
test('complete Turkish identity preserves string leading zero and separates source',()=>{
 const i=identity(feature);assert.equal(i.district,'çankaya');assert.equal(i.parcel,'003');assert.ok(P.validIdentity(i,service,layers));
 const b=identity({...feature,parcelSource:{...feature.parcelSource,layerId:2}});
 assert.equal(P.physicalKey(i),P.physicalKey(b));assert.notEqual(P.recordKey(i),P.recordKey(b));assert.equal(P.matches(i,b),false);
});
test('missing district, mahalle, GlobalID, foreign service or unsafe object ID fails closed',()=>{
 for(const key of ['ilce','mahalleadi','globalid','ada','parsel'])assert.equal(identity({...feature,properties:{...feature.properties,[key]:null}}),null);
 assert.equal(identity({...feature,parcelSource:{service:'different',layerId:1}}),null);
 assert.equal(identity({...feature,properties:{...feature.properties,objectid:'7 OR 1=1'}}),null);
});
test('same source ID with changed physical identity, version or globalID does not match',()=>{
 const i=identity(feature);assert.equal(P.matches(i,identity(feature)),true);
 for(const [k,v] of [['ilce','Mamak'],['mahalleadi','B'],['parsel',3],['globalid','ab06fb0f-ff55-412e-bba8-3f9d1d9f9ff0']])assert.equal(P.matches(i,identity({...feature,properties:{...feature.properties,[k]:v}})),false);
 assert.equal(P.matches(i,{...i,serviceVersion:12}),false);
});
test('valid polygon, hole and disjoint multipolygon',()=>{
 assert.equal(P.validateGeometry(polygon),true);
 const hole=[[32.002,39.002],[32.004,39.002],[32.004,39.004],[32.002,39.004],[32.002,39.002]];
 assert.equal(P.validateGeometry({type:'Polygon',coordinates:[ring,hole]}),true);
 assert.equal(P.validateGeometry({type:'MultiPolygon',coordinates:[[ring],[ring.map(([x,y])=>[x+1,y])]]}),true);
});
test('invalid rings, self intersection, holes outside, crossing and overlapping parts rejected',()=>{
 for(const r of [[],ring.slice(0,-1),[[32,39],[32.01,39.01],[32,39.01],[32.01,39],[32,39]],[[32,39],[32.01,39],[32.02,39],[32,39]],[[32,39],[Infinity,39],[32,39.01],[32,39]]])assert.equal(P.validateGeometry({type:'Polygon',coordinates:[r]}),false);
 assert.equal(P.validateGeometry({type:'Polygon',coordinates:[ring,ring.map(([x,y])=>[x+1,y])]}),false);
 assert.equal(P.validateGeometry({type:'MultiPolygon',coordinates:[[ring],[ring]]}),false);
});

test('ABB scope rejects reversed axes and foreign longitude/latitude',()=>{assert.equal(P.validateAnkaraGeometry(polygon),true);assert.equal(P.validateAnkaraGeometry({type:'Polygon',coordinates:[ring.map(([x,y])=>[y,x])]}),false);assert.equal(P.validateAnkaraGeometry({type:'Polygon',coordinates:[ring.map(([x,y])=>[x-10,y])]}),false);});
test('current details use case-independent fresh source fields, never stale area',()=>{assert.deepEqual(P.currentDetails({properties:{ADA:5,PARSEL:'003',MAHALLEADI:'A',ILCE:'B',TAPUYUZOLCUMU:'1250'}}),{ada:5,parsel:'003',mahalle:'A',district:'B',nitelik:null,alanM2:1250});for(const v of [null,0,-1,'','abc'])assert.equal(P.currentDetails({properties:{tapuyuzolcumu:v}}).alanM2,null);});

test('six topology fixtures independently verified using GDAL/GEOS 3.13.1',async()=>{
 const {readFile}=await import('node:fs/promises');
 const fixtures=JSON.parse(await readFile(new URL('./fixtures/parcel-topology-geos.json',import.meta.url),'utf8'));
 for(const f of fixtures)assert.equal(P.validateAnkaraGeometry(f.geometry),f.valid,f.label);
});

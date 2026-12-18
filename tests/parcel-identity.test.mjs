import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const html=await readFile(new URL('../index.html',import.meta.url),'utf8');
const service='https://example.invalid/FeatureServer';
const feature={parcelSource:{service,layerId:1},properties:{objectid:7,globalid:'abc',ilce:'Çankaya',mahalleadi:'A',ada:2,parsel:3},geometry:{type:'Polygon',coordinates:[[[32,39],[32.001,39],[32.001,39.001],[32,39]]]}};
function setup(results){
 const context=vm.createContext({ABB_BASE:service,PARSEL_SEARCH_LAYERS:[0,1,2,3],queryParselLayer:async()=>results});
 for(const [start,end] of [['function parcelSourceIdentity(','function addToParselCompare('],['async function findParselGeometry(','function ensureParselHighlightPane(']]){
  const a=html.indexOf(start),b=html.indexOf(end,a);assert.ok(a>=0&&b>a);vm.runInContext(html.slice(a,b),context);
 }
 return context;
}
test('source identity retains district and rejects missing global id',()=>{
 const c=setup([]);assert.equal(c.parcelSourceIdentity(feature).district,'Çankaya');
 assert.equal(c.parcelSourceIdentity({...feature,properties:{objectid:7}}),null);
});
test('resolution rejects legacy and ambiguous records',async()=>{
 const c=setup([feature,feature]);assert.equal(await c.findParselGeometry({ada:2,parsel:3}),null);
 assert.equal(await c.findParselGeometry({identity:c.parcelSourceIdentity(feature),ada:2,parsel:3,mahalle:'A'}),null);
});
test('resolution checks district and source record',async()=>{
 const c=setup([feature]);const p={identity:c.parcelSourceIdentity(feature),ada:2,parsel:3,mahalle:'A'};
 assert.equal(await c.findParselGeometry(p),feature);
 assert.equal(await c.findParselGeometry({...p,identity:{...p.identity,district:'Mamak'}}),null);
 assert.equal(await c.findParselGeometry({...p,identity:{...p.identity,globalId:'other'}}),null);
});

test('unsupported identity version and empty geometry are rejected',async()=>{
 const c=setup([feature]);const p={identity:c.parcelSourceIdentity(feature),ada:2,parsel:3,mahalle:'A'};
 assert.equal(await c.findParselGeometry({...p,identity:{...p.identity,schemaVersion:99}}),null);
 const empty=setup([{...feature,geometry:{type:'Polygon',coordinates:[]}}]);
 assert.equal(await empty.findParselGeometry(p),null);
});

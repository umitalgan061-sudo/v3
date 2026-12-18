import test from 'node:test';
import assert from 'node:assert/strict';
import P from '../parcel-identity.js';
const key='records',service='https://example.invalid',layers=[1];
function setup(raw,fail=false){const data=new Map([[key,raw]]);return {data,storage:{getItem:k=>data.get(k)??null,setItem:(k,v)=>{if(fail)throw Error('quota');data.set(k,v);}}};}
test('migration preserves all user metadata, marks incomplete, backs up once',()=>{
 const raw='[{"ada":1,"ekilenUrun":"Buğday","not":"x","ekimTarihi":"2026-10-01"}]',s=setup(raw);
 const list=P.readRecords(s.storage,key,service,layers);
 assert.equal(list[0].identityStatus,'verification_required');assert.equal(list[0].not,'x');assert.equal(list[0].ekimTarihi,'2026-10-01');
 P.saveRecords(s.storage,key,list);P.saveRecords(s.storage,key,list);
 assert.equal(s.data.get(key+'_before_identity_v2'),raw);
});
test('quota failure protects original',()=>{const raw='[{"ada":1}]',s=setup(raw,true);assert.throws(()=>P.saveRecords(s.storage,key,[]));assert.equal(s.data.get(key),raw);});
test('malformed data is not overwritten',()=>{for(const raw of ['{broken','[null]']){const s=setup(raw);assert.throws(()=>P.readRecords(s.storage,key,service,layers));assert.throws(()=>P.saveRecords(s.storage,key,[]));assert.equal(s.data.get(key),raw);}});

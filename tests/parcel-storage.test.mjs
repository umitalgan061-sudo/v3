import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
const html=await readFile(new URL('../index.html',import.meta.url),'utf8');
const code=html.slice(html.indexOf('function saveParselCompareList('),html.indexOf('function parcelSourceIdentity('));
function setup(raw,fail=false){
 const data=new Map([['records',raw]]), notices=[];
 const c=vm.createContext({PARSEL_COMPARE_KEY:'records',showToast:(...args)=>notices.push(args),localStorage:{getItem:k=>data.get(k)??null,setItem:(k,v)=>{if(fail&&k.endsWith('_v1'))throw Error('quota');data.set(k,v);}}});
 vm.runInContext(code,c);return {data,notices,save:c.saveParselCompareList};
}
test('original records are backed up once',()=>{
 const raw='[{"ada":1,"ekilenUrun":"Buğday"}]',s=setup(raw);
 assert.equal(s.save([{ada:1,identityStatus:'incomplete'}]),true);
 assert.equal(s.save([]),true);
 assert.equal(s.data.get('records_before_identity_v1'),raw);
});
test('backup failure preserves original records',()=>{
 const s=setup('[{"ada":1}]',true);
 assert.equal(s.save([]),false);assert.equal(s.data.get('records'),'[{"ada":1}]');assert.equal(s.notices.length,1);
});
test('malformed legacy storage is not overwritten',()=>{
 const s=setup('{broken');
 assert.equal(s.save([]),false);assert.equal(s.data.get('records'),'{broken');
});

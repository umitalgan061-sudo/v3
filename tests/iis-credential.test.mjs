import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read = p => readFile(new URL('../'+p, import.meta.url), 'utf8');
test('server credentials use environment rather than literal secrets',async()=>{
  for(const [path,names] of [['sentinelhub-proxy.ashx',['CLIENT_ID','CLIENT_SECRET']],['firms-proxy.ashx',['MAP_KEY']]]){
    const s=await read(path);
    for(const name of names){assert.doesNotMatch(s,new RegExp('const string '+name+'\\s*='));assert.match(s,new RegExp('Environment\\.GetEnvironmentVariable\\("TARIMSAL_[A-Z_]*'+name+'"\\)'));}
  }
});

test('empty IIS secrets fail closed and setup guidance never asks to hardcode them',async()=>{
  const sentinel=await read('sentinelhub-proxy.ashx');
  const firms=await read('firms-proxy.ashx');
  assert.match(sentinel,/String\.IsNullOrWhiteSpace\(CLIENT_ID\)/);
  assert.match(sentinel,/String\.IsNullOrWhiteSpace\(CLIENT_SECRET\)/);
  assert.match(firms,/String\.IsNullOrWhiteSpace\(MAP_KEY\)/);
  assert.doesNotMatch(sentinel,/SADECE BU İKİ SATIRI DOLDUR|CLIENT_ID \/ CLIENT_SECRET satırlarını doldur/);
  assert.doesNotMatch(firms,/SADECE BU SATIRI DOLDUR|MAP_KEY satırını doldurun/);
});

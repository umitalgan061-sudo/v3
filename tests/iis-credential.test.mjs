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

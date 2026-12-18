import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, mkdtemp, mkdir, writeFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import vm from 'node:vm';
import { ASSETS, buildPreview } from '../scripts/build-preview.mjs';
const read = p => readFile(new URL('../'+p, import.meta.url), 'utf8');
test('main HTML is complete and MapTiler loads once', async () => {
  const h=await read('index.html');
  assert.match(h, /<\/body>\s*<\/html>/i);
  assert.equal((h.match(/<script src="maptiler-integration\.js"><\/script>/g)||[]).length,1);
  assert.match(h,/reg\.scope === scope/);
  assert.doesNotMatch(h,/regs\.forEach\(reg => reg\.unregister/);
});
test('migration worker deletes only its own legacy cache and never intercepts fetch', async () => {
  const callbacks={}, deleted=[]; let claimed=false, unregistered=false, skipped=false;
  vm.runInNewContext(await read('sw.js'),{self:{addEventListener:(n,f)=>callbacks[n]=f,skipWaiting:async()=>{skipped=true},clients:{claim:async()=>{claimed=true}},registration:{unregister:async()=>{unregistered=true}}},caches:{delete:async name=>deleted.push(name)}});
  let pending;
  callbacks.install({waitUntil:p=>{pending=p}}); await pending;
  callbacks.activate({waitUntil:p=>{pending=p}}); await pending;
  assert.equal(skipped,true); assert.equal(claimed,true); assert.equal(unregistered,true);
  assert.deepEqual(deleted,['tarimsal-cbs-v1']); assert.equal(callbacks.fetch,undefined);
});
test('PWA start does not register a cache worker', async()=>assert.doesNotMatch(await read('pwa-start.html'),/serviceWorker\.register/));
test('server credentials use environment rather than literal secrets',async()=>{
  for(const [path,names] of [['sentinelhub-proxy.ashx',['CLIENT_ID','CLIENT_SECRET']],['firms-proxy.ashx',['MAP_KEY']]]){
    const s=await read(path);
    for(const name of names){assert.doesNotMatch(s,new RegExp('const string '+name+'\\s*='));assert.match(s,new RegExp('Environment\\.GetEnvironmentVariable\\("TARIMSAL_[A-Z_]*'+name+'"\\)'));}
  }
});
test('preview allowlist excludes server, dependency and configuration files',async()=>{
  const root=await mkdtemp(join(tmpdir(),'tarimsal-test-'));
  try{
    for(const f of ASSETS) await writeFile(join(root,f),f==='index.html'?'<html><body>test</body></html>':'fixture');
    await writeFile(join(root,'secret.ashx'),'not publishable');
    await mkdir(join(root,'node_modules'));
    await assert.rejects(buildPreview(root,join(root,'wrong')));
    await buildPreview(root,join(root,'dist'));
    assert.deepEqual((await readdir(join(root,'dist'))).sort(),[...ASSETS].sort());
    assert.match(await readFile(join(root,'dist','index.html'),'utf8'),/resmî üretim ortamı değildir/);
    await assert.rejects(buildPreview(root,join(root,'dist')));
  }finally{await rm(root,{recursive:true,force:true});}
});
test('hosting targets dedicated dist with no catch-all proxy rewrite',async()=>{
  const {hosting}=JSON.parse(await read('firebase.json'));
  assert.equal(hosting.public,'dist'); assert.equal(hosting.target,'tarimsal-cbs-preview');
  assert.equal(hosting.rewrites,undefined);
});

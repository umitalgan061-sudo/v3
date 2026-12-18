import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mkdtemp,writeFile,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {ASSETS,buildPreview} from '../scripts/build-preview.mjs';
const {createClient}=createRequire(import.meta.url)('../provider-client.js');
const W='https://api.open-meteo.com/v1/forecast?latitude=40';
const res=(status,data={daily:{time:['2026-12-18'],temperature_2m_max:[8]}})=>({ok:status===200,status,headers:{get:()=> '5'},json:async()=>data});
test('parallel success cannot clear 429 block',async()=>{
 let finish,started,n=0;const ready=new Promise(r=>started=r);
 const c=createClient({base:'https://example.test/',now:()=>1000,fetch:async u=>{n++;if(u.includes('slow')){started();return new Promise(r=>finish=r);}return res(429);}});
 const p=c.get(W+'&slow=1');await ready;await assert.rejects(c.get(W+'&fast=1'),/http-429/);finish(res(200));await p;
 await assert.rejects(c.get(W+'&new=1'),/rate-limited/);assert.equal(n,2);assert.equal(c.status().find(s=>s.id==='weather').status,'rate-limited');
});
test('build marks static preview and contains shared client, source untouched',async()=>{
 const root=await mkdtemp(join(tmpdir(),'tarimsal-r3-'));
 try{for(const f of ASSETS)await writeFile(join(root,f),f==='index.html'?'<html><body><script src="provider-client.js"></script></body></html>':'fixture');
 await buildPreview(root,join(root,'dist'));
 assert.match(await readFile(join(root,'dist','index.html'),'utf8'),/data-tarimsal-preview="true"/);
 assert.equal(await readFile(join(root,'dist','provider-client.js'),'utf8'),'fixture');assert.doesNotMatch(await readFile(join(root,'index.html'),'utf8'),/data-tarimsal-preview/);
 }finally{await rm(root,{recursive:true,force:true});}
});
test('missing local script fails packaging before creating output',async()=>{
 const root=await mkdtemp(join(tmpdir(),'tarimsal-r3-'));
 try{await writeFile(join(root,'index.html'),'<html><body><script src="missing.js"></script></body></html>');await assert.rejects(buildPreview(root,join(root,'dist')),/missing from allowlist/);}
 finally{await rm(root,{recursive:true,force:true});}
});
test('preview guards tile, layer restore and FIRMS before network',async()=>{
 const h=await readFile(new URL('../index.html',import.meta.url),'utf8'),f=await readFile(new URL('../firms-active-fire.js',import.meta.url),'utf8');
 assert.match(h,/if\(tarimsalPreview\) return L\.layerGroup\(\)/);assert.match(h,/if\(tarimsalPreview && disabledPreviewOverlays\.has\(key\)\)/);assert.match(h,/toggleOverlay\(k, document\.getElementById/);assert.match(f,/if\(document\.body\.dataset\.tarimsalPreview==='true'\)/);
});

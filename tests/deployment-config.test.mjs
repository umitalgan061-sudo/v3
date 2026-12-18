import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,writeFile,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {ASSETS,buildPreview} from '../scripts/build-preview.mjs';
test('build embeds only approved public backend origin',async t=>{
 const root=await mkdtemp(join(tmpdir(),'tarimsal-deploy-'));
 t.after(()=>rm(root,{recursive:true,force:true}));
 for(const name of ASSETS) await writeFile(join(root,name),name==='index.html'?'<html><body></body></html>':'fixture');
 const origin='https://gateway.example';
 await assert.rejects(buildPreview(root,join(root,'dist'),{backendOrigin:origin,approvedOrigins:[]}));
 await buildPreview(root,join(root,'dist'),{backendOrigin:origin,approvedOrigins:[origin]});
 const html=await readFile(join(root,'dist','index.html'),'utf8');
 assert.ok(html.includes('data-backend-origin="https://gateway.example"'));
 assert.ok(html.includes('resmî üretim ortamı değildir'));
 await assert.rejects(readFile(join(root,'dist','backend','server.mjs')));
});

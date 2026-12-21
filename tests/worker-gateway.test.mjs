import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../backend/worker.mjs';
import {handleRequest} from '../backend/gateway.mjs';
const req=(path,init)=>new Request('https://worker.example'+path,init);
const metadata={id:'e8d6240c-4e0b-4abc-b752-c26b9a60e349',tag:'a'.repeat(40),timestamp:'2026-12-18T12:00:00Z'};
test('version reports only platform binding metadata, exact commit tag, no secrets',async()=>{
 const r=await worker.fetch(req('/api/v1/version'),{CF_VERSION_METADATA:metadata,API_KEY:'private-test-value'});
 const data=await r.json();
 assert.equal(r.headers.get('Cache-Control'),'no-store');
 assert.deepEqual(data,{apiVersion:'1',release:{platform:'cloudflare-workers',versionId:metadata.id,commit:metadata.tag,deployedAt:'2026-12-18T12:00:00.000Z'}});
 assert.ok(!JSON.stringify(data).includes('private-test-value'));
});
test('missing version metadata stays unverified and arbitrary tag never displayed',async()=>{
 assert.equal((await (await worker.fetch(req('/api/v1/version'),{})).json()).release,null);
 const r=await worker.fetch(req('/api/v1/version'),{CF_VERSION_METADATA:{...metadata,tag:'arbitrary-value'}});
 assert.equal((await r.json()).release.commit,null);
});
test('worker public metadata does not imply provider access or license verification',async()=>{
 const r=await worker.fetch(req('/api/v1/providers/metadata'),{CF_VERSION_METADATA:metadata});
 assert.ok((await r.json()).providers.every(p=>!p.enabled&&p.verifiedAt===null&&p.licenseStatus==='unverified'));
});
test('worker rejects bodies, oversized URL, public query and untrusted origin',async()=>{
 assert.equal((await worker.fetch(req('/api/v1/health',{method:'POST',body:'x'}),{})).status,413);
 assert.equal((await worker.fetch(req('/api/v1/health?url=http://127.0.0.1'),{})).status,400);
 assert.equal((await worker.fetch(req('/'+ 'x'.repeat(4096)),{})).status,400);
 assert.equal((await worker.fetch(req('/api/v1/version',{headers:{Origin:'https://bad.example'}}),{})).status,403);
 assert.equal(handleRequest(req('/api/v1/satellite/indices')).status,503);
});

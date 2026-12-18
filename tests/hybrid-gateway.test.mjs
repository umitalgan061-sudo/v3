import test from 'node:test';
import assert from 'node:assert/strict';
import {handleRequest} from '../backend/gateway.mjs';
const req=(path,init)=>new Request('https://gateway.example'+path,init);
test('health does not claim upstream readiness',async()=>{const r=handleRequest(req('/api/v1/health'));assert.equal(r.status,200);assert.equal((await r.json()).status,'degraded');});
test('all unconfigured providers are disabled',async()=>{const r=handleRequest(req('/api/v1/capabilities'));assert.ok((await r.json()).providers.every(p=>!p.enabled));});
test('unknown routes cannot proxy arbitrary URLs',()=>assert.equal(handleRequest(req('/proxy?url=http://127.0.0.1')).status,404));
test('untrusted origins rejected',()=>assert.equal(handleRequest(req('/api/v1/health',{headers:{Origin:'https://evil.example'}})).status,403));
test('authorized frontend gets CORS header',()=>assert.equal(handleRequest(req('/api/v1/health',{headers:{Origin:'https://tarimsalcbs.web.app'}})).headers.get('Access-Control-Allow-Origin'),'https://tarimsalcbs.web.app'));
test('write methods rejected',()=>assert.equal(handleRequest(req('/api/v1/health',{method:'POST'})).status,405));

test('approved read-only preflight',()=>assert.equal(handleRequest(req('/api/v1/health',{method:'OPTIONS',headers:{Origin:'https://tarimsalcbs.web.app','Access-Control-Request-Method':'GET'}})).status,204));
test('preflight cannot enable protected routes',()=>assert.equal(handleRequest(req('/api/v1/aski/query',{method:'OPTIONS',headers:{Origin:'https://tarimsalcbs.web.app','Access-Control-Request-Method':'GET'}})).status,403));
test('disabled provider returns configuration error',async()=>{const r=handleRequest(req('/api/v1/firms/hotspots'));assert.equal(r.status,503);assert.equal((await r.json()).error,'configuration_required');});

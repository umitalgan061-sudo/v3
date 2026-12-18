import test from 'node:test';
import assert from 'node:assert/strict';
import {readBackendStatus,renderBackendStatus} from '../backend-status.mjs';
import {handleRequest} from '../backend/gateway.mjs';
const origin='https://gateway.example';
const config={environment:'test',backendOrigin:origin,approvedOrigins:[origin]};
test('unconfigured frontend makes no requests',async()=>{
  assert.deepEqual(await readBackendStatus({},()=>{throw Error('unexpected request')}),{state:'configuration_required',providers:[]});
});
test('unapproved gateway rejected',async()=>assert.rejects(readBackendStatus({...config,approvedOrigins:[]})));
test('frontend reads actual gateway contract without claiming provider readiness',async()=>{
  const result=await readBackendStatus(config,(url,init)=>handleRequest(new Request(url,init)));
  assert.equal(result.state,'gateway_reachable');
  assert.equal(result.providers.length,3);
  assert.ok(result.providers.every(p=>p.status==='configuration_required'));
});
test('gateway failure does not claim readiness',async()=>{
  assert.equal((await readBackendStatus(config,async()=>new Response('',{status:503}))).state,'unavailable');
});
test('invalid response fails closed',async()=>{
  assert.equal((await readBackendStatus(config,async()=>Response.json({}))).state,'unavailable');
});
test('status UI preserves unofficial preview notice',async()=>{
  const element={textContent:''};
  await renderBackendStatus(element,{});
  assert.match(element.textContent,/resmî üretim ortamı değildir/);
  assert.match(element.textContent,/yapılandırılmamıştır/);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {runtimeConfig} from '../backend/runtime-config.mjs';
test('default remains preview without backend',()=>assert.equal(runtimeConfig().backendConfigured,false));
test('unknown environment rejected',()=>assert.throws(()=>runtimeConfig({environment:'unknown'})));
test('unapproved backend rejected',()=>assert.throws(()=>runtimeConfig({backendOrigin:'https://example.com'})));
test('approved HTTPS origin accepted',()=>assert.equal(runtimeConfig({backendOrigin:'https://example.com',approvedOrigins:['https://example.com']}).backendOrigin,'https://example.com'));
test('credentials, query, paths and HTTP rejected',()=>{for(const backendOrigin of ['https://a:b@example.com','https://example.com/?x=1','https://example.com/path','http://example.com'])assert.throws(()=>runtimeConfig({backendOrigin,approvedOrigins:['https://example.com']}));});
test('production environment does not imply institutional approval',()=>assert.equal(runtimeConfig({environment:'firebase-production'}).officialInstitutional,false));

// Cloudflare Workers adapter; no credentials, upstream access or paid bindings.
import {handleRequest} from './gateway.mjs';
export function workerRelease(metadata){
  if(!metadata||typeof metadata!=='object')return null;
  const {id,tag,timestamp}=metadata;
  // Only platform-supplied deployment metadata is visible, never env secrets.
  if(typeof id!=='string'||!/^[-a-f0-9]{1,64}$/i.test(id))return null;
  return {platform:'cloudflare-workers',versionId:id,commit:typeof tag==='string'&&/^[a-f0-9]{40}$/i.test(tag)?tag.toLowerCase():null,
    deployedAt:typeof timestamp==='string'&&timestamp.length<=40&&Number.isFinite(Date.parse(timestamp))?new Date(timestamp).toISOString():null};
}
export default {fetch(request,env){return handleRequest(request,workerRelease(env?.CF_VERSION_METADATA));}};

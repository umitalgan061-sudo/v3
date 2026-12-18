const environments = new Set(['local-development','test','firebase-preview','firebase-production','institutional-iis']);
export function runtimeConfig(input={}) {
  const environment=input.environment ?? 'firebase-preview';
  if (!environments.has(environment)) throw new Error('invalid_environment');
  let backendOrigin=null;
  if(input.backendOrigin){
    const url=new URL(input.backendOrigin);
    if(url.protocol!=='https:' || url.username || url.password || url.pathname!=='/' || url.search || url.hash || url.port) throw new Error('invalid_backend_origin');
    // Origin must come from a trusted deployment configuration, never user input.
    if(!Array.isArray(input.approvedOrigins) || !input.approvedOrigins.includes(url.origin)) throw new Error('unapproved_backend_origin');
    backendOrigin=url.origin;
  }
  return Object.freeze({environment,backendOrigin,backendConfigured:backendOrigin!==null,officialInstitutional:false});
}

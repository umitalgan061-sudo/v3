// Portable, fail-closed gateway foundation. No upstream access is enabled.
const origins = new Set(['https://tarimsalcbs.web.app','https://tarimsalcbs.firebaseapp.com']);
const providers = ['aski','sentinel-hub','firms'];
const protectedRoutes = new Set(['/api/v1/aski/layers','/api/v1/aski/query','/api/v1/satellite/catalog','/api/v1/satellite/imagery','/api/v1/satellite/indices','/api/v1/firms/hotspots']);
const publicRoutes = new Set(['/api/v1/health','/api/v1/capabilities','/api/v1/providers/status']);
export function handleRequest(request) {
  const origin = request.headers.get('Origin');
  const headers = {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Vary':'Origin'};
  if (origins.has(origin)) headers['Access-Control-Allow-Origin'] = origin;
  const reply = (status, data) => new Response(JSON.stringify(data), {status,headers});
  if (origin && !origins.has(origin)) return reply(403,{error:'origin_not_allowed'});
  const path = new URL(request.url).pathname;
  if (request.method === 'OPTIONS') {
    if (!origins.has(origin) || !publicRoutes.has(path) || request.headers.get('Access-Control-Request-Method') !== 'GET' || request.headers.get('Access-Control-Request-Headers')) return reply(403,{error:'preflight_not_allowed'});
    return new Response(null,{status:204,headers:{...headers,'Access-Control-Allow-Methods':'GET','Vary':'Origin, Access-Control-Request-Method, Access-Control-Request-Headers'}});
  }
  if (request.method !== 'GET') return reply(405,{error:'method_not_allowed'});
  if (path === '/api/v1/health') return reply(200,{status:'degraded',gateway:'ready',upstream:'not_configured'});
  if (path === '/api/v1/capabilities' || path === '/api/v1/providers/status') return reply(200,{providers:providers.map(id=>({id,status:'configuration_required',enabled:false}))});
  if (protectedRoutes.has(path)) return reply(503,{error:'configuration_required'});
  return reply(404,{error:'endpoint_not_available'});
}
export default {fetch:handleRequest};

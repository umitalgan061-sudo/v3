// Portable, fail-closed gateway foundation. No upstream access is enabled.
const origins = new Set(['https://tarimsalcbs.web.app','https://tarimsalcbs.firebaseapp.com']);
const providers = ['aski','sentinel-hub','firms'];
export function handleRequest(request) {
  const origin = request.headers.get('Origin');
  const headers = {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Vary':'Origin'};
  if (origins.has(origin)) headers['Access-Control-Allow-Origin'] = origin;
  const reply = (status, data) => new Response(JSON.stringify(data), {status,headers});
  if (origin && !origins.has(origin)) return reply(403,{error:'origin_not_allowed'});
  const path = new URL(request.url).pathname;
  if (request.method !== 'GET') return reply(405,{error:'method_not_allowed'});
  if (path === '/api/v1/health') return reply(200,{status:'degraded',gateway:'ready',upstream:'not_configured'});
  if (path === '/api/v1/capabilities' || path === '/api/v1/providers/status') return reply(200,{providers:providers.map(id=>({id,status:'configuration_required',enabled:false}))});
  return reply(404,{error:'endpoint_not_available'});
}
export default {fetch:handleRequest};

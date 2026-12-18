import {createServer} from 'node:http';
import {pathToFileURL} from 'node:url';
import {handleRequest} from './gateway.mjs';

export function createGatewayServer() {
  const server=createServer({maxHeaderSize:8192,requestTimeout:10000,headersTimeout:5000},async(req,res)=>{
    const fail=(status,error)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store','Connection':'close'});res.end(JSON.stringify({error}));};
    try {
      if(!req.url?.startsWith('/') || req.url.startsWith('//') || req.url.length>4096) return fail(400,'invalid_target');
      if(req.headers['transfer-encoding'] || (req.headers['content-length'] && req.headers['content-length']!=='0')) return fail(413,'body_not_allowed');
      if(!['GET','OPTIONS'].includes(req.method)) return fail(405,'method_not_allowed');
      const headers=new Headers();
      for(const [key,value] of Object.entries(req.headers)) if(typeof value==='string') headers.set(key,value);
      const response=await handleRequest(new Request('http://localhost'+req.url,{method:req.method,headers}));
      res.writeHead(response.status,Object.fromEntries(response.headers));
      res.end(Buffer.from(await response.arrayBuffer()));
    } catch {if(!res.headersSent) fail(500,'internal_error');else res.destroy();}
  });
  server.keepAliveTimeout=3000;
  server.maxRequestsPerSocket=100;
  return server;
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  const port=Number(process.env.PORT??8787);
  if(!Number.isInteger(port)||port<1||port>65535) throw new Error('invalid_port');
  const server=createGatewayServer();
  server.listen(port,'127.0.0.1',()=>console.log(JSON.stringify({event:'gateway_listening',port})));
  for(const signal of ['SIGINT','SIGTERM']) process.once(signal,()=>{server.close();server.closeAllConnections();});
}

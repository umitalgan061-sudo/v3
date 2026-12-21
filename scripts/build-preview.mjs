import { mkdir, copyFile, readFile, writeFile, lstat, readdir } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {runtimeConfig} from '../runtime-config.mjs';
export const ASSETS = Object.freeze([
  "index.html",
  "pwa-start.html",
  "manifest.json",
  "sw.js",
  "gibs-imerg-hls-carbon.js",
  "maptiler-integration.js",
  "firms-active-fire.js",
  "provider-client.js",
  "scientific-engine.js",
  "parcel-identity.js",
  "parcel-analysis.js",
  "water-balance.js",
  "parcel-query.js",
  "runtime-config.mjs",
  "backend-status.mjs",
  "abb-logo.png",
  "abblogo.png",
  "abblogo.svg",
  "cbsbaskent.png",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-192.png",
  "icon-maskable-512.png",
  "logo.png",
  "pin.png",
  "pin2.png",
  "colorblind-check.html"
]);
export const MANIFEST='build-manifest.json';
const digest=b=>createHash('sha256').update(b).digest('hex');
function sourceCommit(root){
  try{
    const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim();
    if(resolve(git('rev-parse','--show-toplevel'))!==root||git('status','--porcelain','--untracked-files=no')!==''||git('ls-files','--error-unmatch',...ASSETS).split('\n').length!==ASSETS.length)return null;
    const sha=git('rev-parse','HEAD');return /^[a-f0-9]{40}$/.test(sha)?sha:null;
  }catch{return null;}
}
export async function verifyPreview(output){
 const dir=resolve(output),record=JSON.parse(await readFile(join(dir,MANIFEST),'utf8'));
 if(!(record?.schemaVersion===1&&record.environment==='firebase-preview'&&Array.isArray(record.assets)&&record.assets.length===ASSETS.length&&(record.commit===null||/^[a-f0-9]{40}$/.test(record.commit))))throw Error('Invalid build manifest');
 const names=(await readdir(dir)).sort();
 if(JSON.stringify(names)!==JSON.stringify([...ASSETS,MANIFEST].sort()))throw Error('Unexpected preview files');
 for(const name of ASSETS){
   const matches=record.assets.filter(a=>a.path===name);
   if(matches.length!==1||!(await lstat(join(dir,name))).isFile())throw Error('Invalid asset '+name);
   const bytes=await readFile(join(dir,name));const entry=matches[0];
   if(entry.bytes!==bytes.length||entry.sha256!==digest(bytes))throw Error('Preview integrity mismatch: '+name);
 }
 return record;
}
export async function buildPreview(root, output, deployment={}) {
  const cfg=runtimeConfig(deployment);
  const source = resolve(root), dest = resolve(output);
  if (dest !== join(source, 'dist')) throw new Error('Only the dedicated dist directory is allowed');
  // Never delete existing user files. Refuse a dirty/pre-existing deployment directory.
  // Validate the local executable dependencies before writing the output.
  const sourceHtml=await readFile(join(source,'index.html'),'utf8');
  for(const match of sourceHtml.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)=["']([^"']+)["'][^>]*>/gi)){
    const ref=match[1];if(['https:','http:','data:','//','#'].some(prefix=>ref.toLowerCase().startsWith(prefix)))continue;
    const raw=ref.split(/[?#]/)[0];const name=raw.startsWith('./')?raw.slice(2):raw;
    if(!ASSETS.includes(name))throw new Error('Local HTML dependency missing from allowlist: '+name);
  }
  await mkdir(dest);
  for (const asset of ASSETS) {
    const file = join(source, asset);
    if (!(await lstat(file)).isFile()) throw new Error('Not a regular asset: ' + asset);
    await copyFile(file, join(dest, asset));
  }
  const path = join(dest, 'index.html');
  const html = await readFile(path, 'utf8');
  const marker = '<body>';
  if (html.split(marker).length !== 2) throw new Error('Unexpected HTML body');
  const notice = '<aside role="status" aria-label="Uygulama yayın durumu" id="preview-notice" style="position:fixed;top:calc(env(safe-area-inset-top,0px) + 54px);right:8px;left:auto;bottom:auto;display:flex;align-items:flex-start;gap:10px;max-width:min(440px,calc(100% - 16px));z-index:99999;padding:10px 12px;background:#202b36;color:#fff;border:1px solid #94a3b8;border-radius:8px;font:12px/1.45 system-ui;box-shadow:0 4px 18px rgba(0,0,0,.3)"><span data-preview-status-text>Bağımsız geliştirme önizlemesi — resmî üretim ortamı değildir; resmî ABB hizmeti değildir ve ABB adına temsil yapmaz. ASKİ, Sentinel Hub ve FIRMS sunucu servisleri bu statik pakette yapılandırılmamıştır.</span><button type="button" id="preview-notice-close" aria-label="Önizleme uyarısını bu sekme için kapat" style="flex:0 0 auto;min-width:32px;min-height:32px;border:1px solid #94a3b8;border-radius:5px;background:transparent;color:#fff;cursor:pointer">✕</button></aside>\n<script>(function(){var n=document.getElementById("preview-notice"),b=document.getElementById("preview-notice-close");try{if(sessionStorage.getItem("tarimsal-preview-notice-dismissed")==="1"&&n){n.hidden=true;n.style.display="none";}}catch(e){}if(b&&n)b.addEventListener("click",function(){n.hidden=true;n.style.display="none";try{sessionStorage.setItem("tarimsal-preview-notice-dismissed","1");}catch(e){}});})();</script>';
  const configAttribute=cfg.backendOrigin ? ' data-backend-origin="'+cfg.backendOrigin.replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'"' : '';
  await writeFile(path, html.replace(marker, '<body data-tarimsal-preview="true"'+configAttribute+'>' + notice + '<script type="module" src="./backend-status.mjs"></script>'));
  const assets=await Promise.all(ASSETS.map(async name=>{const bytes=await readFile(join(dest,name));return {path:name,bytes:bytes.length,sha256:digest(bytes)};}));
  await writeFile(join(dest,MANIFEST),JSON.stringify({schemaVersion:1,environment:'firebase-preview',commit:sourceCommit(source),assets},null,2)+'\n');
  await verifyPreview(dest);
}
if (process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url))) {
  await buildPreview(process.cwd(), join(process.cwd(), 'dist'));
  console.log('Local static preview built; not authorized for deployment by this command.');
}

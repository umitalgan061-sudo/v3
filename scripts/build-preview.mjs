import { mkdir, copyFile, readFile, writeFile, lstat } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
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
export async function buildPreview(root, output) {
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
  await copyFile(join(source,"backend/runtime-config.mjs"),join(dest,"runtime-config.mjs"));
  await copyFile(join(source,"backend-status.mjs"),join(dest,"backend-status.mjs"));
  const path = join(dest, 'index.html');
  const html = await readFile(path, 'utf8');
  const marker = '<body>';
  if (html.split(marker).length !== 2) throw new Error('Unexpected HTML body');
  const notice = '<aside role="status" id="preview-notice" style="position:fixed;bottom:8px;left:8px;max-width:calc(100% - 16px);z-index:99999;padding:8px 12px;background:#202b36;color:#fff;border:1px solid #94a3b8;border-radius:6px;font:12px system-ui">Geliştirme önizlemesi — resmî üretim ortamı değildir. ASKİ, Sentinel Hub ve FIRMS sunucu servisleri bu statik pakette yapılandırılmamıştır.</aside>';
  await writeFile(path, html.replace(marker, '<body data-tarimsal-preview="true">' + notice + '<script type="module" src="./backend-status.mjs"></script>'));
}
if (process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url))) {
  await buildPreview(process.cwd(), join(process.cwd(), 'dist'));
  console.log('Local static preview built; not authorized for deployment by this command.');
}

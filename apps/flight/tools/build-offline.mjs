// Build a single file:// page without a bundler or network access.
import { readFileSync,writeFileSync,readdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { source,viewerSource } from '../src/viewer.mjs';

const dir=new URL('../',import.meta.url);
const read=name=>readFileSync(new URL(name,dir),'utf8').replaceAll('\r\n','\n');
const {html}=await viewerSource(read('../../'+source));
const imports={};
for (const file of readdirSync(new URL('src/',dir)).sort()) {
  if (!file.endsWith('.mjs')) continue;
  const js=read('src/'+file).replace(/from '\.\//g,"from 'flight/");
  imports['flight/'+file]='data:text/javascript;base64,'+Buffer.from(js).toString('base64');
}
const packed=gzipSync(html,{level:9});
packed[9]=255; // Stable gzip OS byte across operating systems.
const bootstrap=[
  '<script id="offline-viewer" type="application/octet-stream">'+packed.toString('base64')+'</script>',
  '<script type="importmap">'+JSON.stringify({imports})+'</script>',
  '<script type="module">import "flight/app.mjs";</script>'
].join('\n');
const page=read('index.html')
  .replace('<link rel="stylesheet" href="./flight.css">',()=>'<style>'+read('flight.css')+'</style>')
  .replace('../../'+source,'#')
  .replace('<script type="module" src="./src/app.mjs"></script>',()=>bootstrap);
if (!page.includes(bootstrap) || page.includes('href="./flight.css"')) throw Error('HTML template changed');
if (process.argv.includes('--check')) {
  if (read('offline.html')!==page) throw Error('Rebuild offline.html');
} else writeFileSync(new URL('offline.html',dir),page);
console.log('offline.html',Buffer.byteLength(page),'bytes');

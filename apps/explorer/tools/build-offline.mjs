// Deterministic packaging with native import maps. No dependencies or source mutation.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { source, viewerModule } from '../src/viewer.mjs';

const app=new URL('../',import.meta.url);
const read=file=>readFileSync(new URL(file,app),'utf8').replaceAll('\r\n','\n');
const encode=s=>Buffer.from(s).toString('base64');

export async function buildOffline() {
  const html=read('../../'+source);
  await viewerModule(html);
  const imports={};
  for (const name of readdirSync(new URL('src/',app)).sort()) {
    if (!name.endsWith('.mjs')) continue;
    // Relative imports have no base inside data: modules. Assign each module one shared name.
    const code=read('src/'+name).replace(/from (['"])\.\/([\w-]+\.mjs)\1/g,"from 'explorer/$2'");
    imports['explorer/'+name]='data:text/javascript;base64,'+encode(code);
  }
  const csv=encode(read('../../docs/E1_NODES.csv'));
  const scripts=[
    '<script type="application/octet-stream" id="offline-viewer">'+encode(html)+'</script>',
    '<script type="importmap">'+JSON.stringify({imports})+'</script>',
    '<script type="module">import "explorer/app.mjs";</script>'
  ].join('\n');
  const output=read('index.html')
    .replace('<link rel="stylesheet" href="./explorer.css">',()=>'<style>'+read('explorer.css')+'</style>')
    .replace('href="../../'+source+'"','href="#"')
    .replace('href="../../docs/E1_NODES.csv"','download="E1_NODES.csv" href="data:text/csv;base64,'+csv+'"')
    .replace('<script type="module" src="./src/app.mjs"></script>',()=>scripts);
  if (!output.includes(scripts)||output.includes('../../')||output.includes('href="./')) throw Error('Unexpected asset path');
  return output;
}
if (process.argv[1]===fileURLToPath(import.meta.url)) {
  const output=new URL('vulture-explorer.html',app);
  writeFileSync(output,await buildOffline());
  console.log(fileURLToPath(output));
}

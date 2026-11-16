import {readFile,access,readdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
const base=process.env.PAGES_BASE_PATH||'/';
for(const route of ['', 'product/', 'scenarios/', 'how-it-works/', 'about/', 'experience/', 'privacy/']){
 const html=await readFile(`dist/${route}index.html`,'utf8');
 for(const match of html.matchAll(/(?:src|href)="([^"]+)"/g)){
  const path=match[1];if(!path.startsWith('/'))continue;
  assert(path.startsWith(base),`Asset outside deployment base: ${path}`);
  await access(`dist/${path.slice(base.length)}`);
 }
}
await access('dist/models/brain-particles.bin');
for(const file of await readdir('dist/assets')){
 if(!file.endsWith('.css'))continue;
 const css=await readFile(`dist/assets/${file}`,'utf8');
 for(const match of css.matchAll(/url\(["']?(\/[^"')]+)["']?\)/g)){
  assert(match[1].startsWith(base),`CSS asset outside base: ${match[1]}`);
  await access(`dist/${match[1].slice(base.length)}`);
 }
}
console.log(`Verified seven routes and local build assets under ${base}`);

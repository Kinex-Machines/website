import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { render, legalPages } from '../.ssr/entry-server.js';

const output = new URL('../dist/', import.meta.url);
const template = await readFile(new URL('index.html', output), 'utf8');
await writeFile(new URL('index.html', output), template.replace('<!--app-html-->', render('/')));

for (const [pathname, page] of Object.entries(legalPages)) {
  const directory = new URL(pathname.slice(1), output);
  await mkdir(directory, { recursive: true });
  const title = `${page.title} | Kinex Machines`;
  const url = `https://kinexmachines.com${pathname}`;
  const html = template
    .replace('<!--app-html-->', render(pathname))
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${page.description}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${page.description}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
  await writeFile(new URL('index.html', directory), html);
  await writeFile(new URL(`${pathname.slice(1, -1)}.html`, output), html);
}
console.log('Prerendered homepage, Privacy, Terms and Imprint.');

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'dist');
const branch = 'codex/pages-release';
const publishingRepository = 'Kinex-Machines/kinex-machines.github.io';
const publishingRemote = `https://github.com/${publishingRepository}.git`;
const files = [
  'index.html', 'privacy/index.html', 'terms/index.html', 'imprint/index.html',
  'privacy.html', 'terms.html', 'imprint.html', 'CNAME', '.nojekyll',
  'robots.txt', 'sitemap.xml', 'brand/kinex-black.svg', 'brand/favicon.svg',
  'fonts/manrope-latin.woff2', 'fonts/OFL.txt', 'media/kinex-social-preview.png',
  'art/pixel-picking-arm.svg', 'art/pixel-sorting-arm.svg',
  'art/pixel-picking-motion.png', 'art/pixel-sorting-motion.png',
  ...readdirSync(path.join(output, 'assets')).map(name => `assets/${name}`),
];
for (const file of files) {
  if (!existsSync(path.join(output, file))) throw new Error(`Missing build file: ${file}`);
}
mkdirSync(path.join(root, 'work'), { recursive: true });
const env = { ...process.env, GIT_INDEX_FILE: path.join(root, 'work', `pages-${randomUUID()}.index`) };
const git = (...args) => execFileSync('git', [
  `--git-dir=${path.join(root, '.git')}`, `--work-tree=${output}`, ...args,
], { cwd: output, env, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }).trim();

git('read-tree', '--empty');
git('add', '--', ...files);
const tree = git('write-tree');
let parent;
if (git('ls-remote', '--heads', publishingRemote, `refs/heads/${branch}`)) {
  git('fetch', publishingRemote, `refs/heads/${branch}`);
  parent = git('rev-parse', 'FETCH_HEAD');
}
const source = git('rev-parse', '--short', 'HEAD');
const commit = git('commit-tree', tree, ...(parent ? ['-p', parent] : []), '-m', `Publish static site from ${source}`);
git('-c', 'credential.helper=', '-c', 'credential.helper=!gh auth git-credential', 'push', publishingRemote, `${commit}:refs/heads/${branch}`);
git('update-ref', `refs/heads/${branch}`, commit);
console.log(`Published ${files.length} build files to ${publishingRepository}:${branch} (${commit}).`);

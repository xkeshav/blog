import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const isPrivate = args.includes('--private');
const title = args.filter((arg) => arg !== '--private').join(' ').trim();
if (!title || args.some((arg) => arg.startsWith('--') && arg !== '--private')) {
  console.error('Usage: npm run new:post -- "Article title" [--private]');
  process.exit(1);
}
const slug = title.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');
if (!slug) {
  console.error('Use a title containing letters or numbers.');
  process.exit(1);
}
const root = fileURLToPath(new URL('..', import.meta.url));
const directory = resolve(root, isPrivate ? '.private-posts' : 'src/content/post');
const path = resolve(directory, slug + '.md');
const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const template = [
  '---',
  'title: ' + JSON.stringify(title),
  'description: "A short summary of this article."',
  'pubDate: ' + JSON.stringify(date),
  'tags: []',
  'draft: true',
  ...(isPrivate ? ['private: true'] : []),
  '---',
  '',
  '## Introduction',
  '',
  'Start writing here.',
  '',
].join('\n');
try {
  await mkdir(directory, { recursive: true });
  await writeFile(path, template, { flag: 'wx' });
  console.log('Created ' + path);
  console.log(isPrivate
    ? 'Private local file: excluded from Git and the website. Keep sensitive content out of the public repository.'
    : 'Draft ready. Edit locally and set draft: false when ready to publish.');
} catch (error) {
  if (error.code === 'EEXIST') console.error('A post with that title already exists.');
  else console.error(error);
  process.exitCode = 1;
}

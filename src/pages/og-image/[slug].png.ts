import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { getPublishedPosts } from '../../utils/posts';

const xml = (text: string) => text.replace(/[&<>"']/g, (c) => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&apos;'}[c] ?? c));

export const getStaticPaths: GetStaticPaths = async () => (await getPublishedPosts()).map((post) => ({
  params: { slug: post.id },
  props: { title: post.data.title, date: post.data.pubDate.toISOString().slice(0, 10) },
}));

export const GET: APIRoute = async ({ props }) => {
  const title = String(props.title);
  const date = String(props.date);
  const lines: string[] = [];
  let line = '';
  for (const word of title.split(/\s+/)) {
    if (line && (line + ' ' + word).length > 35) { lines.push(line); line = word; }
    else line += (line ? ' ' : '') + word;
  }
  if (line) lines.push(line);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f8f7f1"/><rect x="64" y="64" width="1072" height="502" rx="20" fill="#fffefa" stroke="#dcded3"/>
  <text x="112" y="142" font-family="sans-serif" font-size="23" fill="#39735b">WRITING · ${xml(date)}</text>
  <g font-family="sans-serif" font-weight="bold" font-size="46" fill="#23312d">${lines.slice(0,5).map((part,i) => `<text x="112" y="${228+i*60}">${xml(part)}</text>`).join('')}</g>
  <path d="M112 490H1088" stroke="#dcded3"/><text x="112" y="535" font-size="25" font-family="sans-serif" fill="#39735b">Keshav Mohta · xkeshav.com</text></svg>`;
  const buffer = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(buffer), { headers: { 'Content-Type': 'image/png' } });
};

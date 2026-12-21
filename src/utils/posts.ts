import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export function isPublished(post: Post) {
  return !post.data.draft && !post.data.private && post.data.pubDate <= new Date();
}

export async function getPublishedPosts() {
  return (await getCollection('blog', isPublished)).sort(
    (a, b) => (b.data.updatedDate ?? b.data.pubDate).valueOf() - (a.data.updatedDate ?? a.data.pubDate).valueOf()
  );
}

// Drafts can be previewed only on the local dev server. Private files outside
// the collection are never loaded, even in development.
export async function getReadablePosts() {
  if (!import.meta.env.DEV) return getPublishedPosts();
  return (await getCollection('blog')).sort(
    (a, b) => (b.data.updatedDate ?? b.data.pubDate).valueOf() - (a.data.updatedDate ?? a.data.pubDate).valueOf()
  );
}

export function tagHref(tag: string) { return '/tags/' + encodeURIComponent(tag) + '/'; }

export function postHref(post: Post) {
  return '/posts/' + post.id + '/';
}

export function readingTime(post: Post) {
  const words = (post.body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Accept the original production article frontmatter as well as new draft-first posts.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/post' }),
  schema: ({ image }) => z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    publishDate: z.coerce.date().optional(),
    pubDate: z.coerce.date().optional(),
    updatedDate: z.coerce.date().optional(),
    updateDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    coverImage: z.object({ src: image(), alt: z.string() }).optional(),
    ogImage: z.string().optional(),
    author: z.string().optional(),
    tags: z.array(z.string()).default([]).transform((tags) => [...new Set(tags.map((tag) => tag.toLowerCase()))]),
    draft: z.boolean().default(false),
    private: z.boolean().default(false),
  }).refine((data) => data.pubDate || data.publishDate, 'An article requires a pubDate or publishDate').transform((data) => ({
    ...data,
    pubDate: (data.pubDate ?? data.publishDate)!,
    updatedDate: data.updatedDate ?? data.updateDate,
  })),
});
export const collections = { blog };

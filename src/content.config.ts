import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Same frontmatter as the moesbarbershop.ca blog (the structure that earns that
// site most of its search impressions), plus `sources` and `models`, because every
// number on this site has to be traceable.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Used Cars Simi Valley'),
    tags: z.array(z.string()).default([]),
    excerpt: z.string(),
    /** Shown under the post and emitted as FAQPage JSON-LD. */
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    /** Listed under the post. Every figure in the post comes from one of these. */
    sources: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    /** Catalog model slugs; linked as "in stock" only while the feed has them. */
    models: z.array(z.string()).default([]),
  }),
});

export const collections = { blog };

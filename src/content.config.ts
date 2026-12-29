import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Text in up to four languages. Only English is required. */
const text = z.object({
  en: z.string(),
  id: z.string().optional(),
  zh: z.string().optional(),
  ja: z.string().optional(),
});

const projects = defineCollection({
  // Files that start with "_" (such as _template.yaml) are ignored.
  loader: glob({ pattern: ['*.yaml', '!_*.yaml'], base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: text,
      order: z.number(),
      summary: text,
      /** Card picture: a photo in src/assets/photos, or one of the built-in drawings. */
      cover: image().optional(),
      coverAlt: text.optional(),
      drawing: z.enum(['flow', 'pillbox', 'waves', 'website', 'regions']).optional(),
      outcome: text.optional(),
      role: text.optional(),
      when: text.optional(),
      where: text.optional(),
      team: text.optional(),
      tools: z.array(z.string()).default([]),
      problem: text.optional(),
      part: text.optional(),
      method: text.optional(),
      result: text.optional(),
      links: z.array(z.object({ label: text, url: z.url() })).default([]),
      photos: z.array(z.object({ src: image(), alt: text, caption: text })).default([]),
    }),
});

export const collections = { projects };

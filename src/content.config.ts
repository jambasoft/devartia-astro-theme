import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const imageFields = { image: z.string().min(1), imageAlt: z.string().min(1) };
const common = { title: z.string(), description: z.string(), draft: z.boolean().default(false) };
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: z.object({ ...common, ...imageFields, date: z.coerce.date(), problem: z.string(), tags: z.array(z.string()), previewUrl: z.string().url().optional(), github: z.string().url().optional(), featured: z.boolean().default(false) }),
});
const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '*.md' }),
  schema: z.object({ ...common, ...imageFields, date: z.coerce.date(), tags: z.array(z.string()).default([]) }),
});
const services = defineCollection({
  loader: glob({ base: './src/content/services', pattern: '*.md' }),
  schema: z.object({ ...common, icon: z.enum(['code', 'layers', 'database', 'rocket', 'shield', 'smartphone']), order: z.number().int().default(100) }),
});
export const collections = { projects, posts, services };

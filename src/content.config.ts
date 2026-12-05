import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every project page must have these fields; the build fails otherwise.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(160),
    status: z.enum(['live', 'in-progress', 'archived', 'completed']),
    type: z.enum(['Personal', 'Lab', 'Exercise', 'Production']),
    result: z.string().max(90).optional(), // one plain line with the number
    tags: z.array(z.string()).max(5).default([]), // chips on the card
    skills: z.array(z.string()).optional(), // shown as "entity mapping"
    query: z.object({ lang: z.string(), code: z.string().max(600) }).optional(),
    stack: z.array(z.string()).min(1),
    data_sources: z.array(z.string()).optional(),
    attack: z.array(z.string().regex(/^T\d{4}(\.\d{3})?$/)).optional(),
    repo: z.url().optional(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(200),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, writing };

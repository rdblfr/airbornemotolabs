import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string().min(25).max(60),
    description: z.string().min(70).max(160),
    heading: z.string(),
    name: z.string(),
    lead: z.string(),
    card: z.string(),
    order: z.number(),
    related: z.array(z.string()).default([]),
  }),
});

export const collections = { services };

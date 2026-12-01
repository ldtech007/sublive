import { defineCollection, z } from 'astro:content';

const guides = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    scenario: z.string(),
    category: z.string(),
    pair: z.string(),
    dek: z.string(),
    meta: z.array(z.string()),
    cardTitle: z.string(),
    cardDek: z.string(),
    updated: z.string().optional(),
  }),
});

export const collections = { guides };

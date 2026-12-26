import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories } from './site';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      role: z.string().optional(),
      client: z.string().optional(),
      // Accepts 2019 or "2015–2017", with or without quotes.
      date: z.coerce.string().optional(),
      category: z.enum(categories),
      type: z.string().optional(),
      link: z.url().optional(),
      photos: z.array(image()).default([]),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/pages' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      featured: z.array(reference('projects')).default([]),
      photo: image().optional(),
      photoDescription: z.string().default(''),
    }),
});

export const collections = { projects, pages };

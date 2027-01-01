import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories, youTubeId } from './site';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      role: z.string().optional(),
      // Who Michelle worked for, and who it was made for.
      company: z.string().optional(),
      client: z.string().optional(),
      // Accepts 2019 or "2015–2017", with or without quotes.
      date: z.coerce.string().optional(),
      category: z.enum(categories),
      type: z.string().optional(),
      link: z.url().optional(),
      linkText: z.string().default('Find out more'),
      logo: image().optional(),
      photos: z.array(image()).default([]),
      // A file in content/videos, or a YouTube link.
      video: z
        .string()
        .refine((video) => /^\.\.\/videos\/.+\.mp4$/.test(video) || youTubeId(video), 'must be a YouTube link or look like ../videos/file-name.mp4')
        .optional(),
      // The still shown before the video plays. Without one, the first photo is used.
      videoPicture: image().optional(),
      photoCredit: z.string().optional(),
    }),
});

const sections = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/sections' }),
  schema: z.object({
    title: z.string(),
    navTitle: z.string(),
    featured: z.array(reference('projects')),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/pages' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      photo: image().optional(),
      photoDescription: z.string().default(''),
    }),
});

export const collections = { projects, sections, pages };

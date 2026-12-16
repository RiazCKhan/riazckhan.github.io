// Content format (06-tech-stack.md). Every file's name is its permanent ID (D60).
// CONTENT_DIR switches between the real content and the test content (03).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const base = process.env.CONTENT_DIR ?? 'src/content';
// A date may be written with or without quotes. Unquoted, YAML reads it as midnight UTC,
// so it is turned back into the same YYYY-MM-DD text in UTC.
const isoDate = z.union([
  z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD'),
  z.date().transform((d) => d.toISOString().slice(0, 10)),
]);

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: `${base}/projects` }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      order: z.number().int().positive(), // D41: Riaz's order, strongest first
      summary: z.string(),
      icon: image(),
      launch: z.object({
        kind: z.enum(['app-store', 'website']), // D44
        url: z.string().url(),
      }),
      tools: z.array(z.string()).min(1),
      source: z.string().url().optional(),
      screenshots: z.array(z.object({ src: image(), alt: z.string().min(1) })).min(1).optional(),
      year: z.number().int().optional(),
    }),
});

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: `${base}/posts` }),
  schema: z.object({ title: z.string(), date: isoDate }), // D39, D43
});

const about = defineCollection({
  loader: glob({ pattern: 'about.md', base }),
  schema: z.object({ title: z.literal('About') }),
});

const resume = defineCollection({
  loader: glob({ pattern: 'resume.md', base }),
  schema: z.object({
    pdf: z.string().endsWith('.pdf'),
    github: z.string().startsWith('https://github.com/'),
    linkedin: z.string().startsWith('https://www.linkedin.com/').optional(), // D78: left out until set
    email: z.string().email().optional(),
  }),
});

export const collections = { projects, posts, about, resume };

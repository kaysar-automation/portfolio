import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Every .md file in /projects becomes a card + a case-study page.
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './projects' }),
  schema: z.object({
    title: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    description: z.string().min(10),
    projectType: z.string().default('Portfolio Demonstration'),
    category: z.string().min(1),
    technologies: z.array(z.string()).min(1),
    difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']).optional(),
    thumbnail: z.string().min(1),
    video: z.string().default(''),
    screenshots: z.array(z.string()).default([]),
    github: z.string().default(''),
    workflowFile: z.string().default(''),
    seoTitle: z.string().default(''),
    seoDescription: z.string().default(''),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    related: z.array(z.string()).default([]),
  }),
});

export const collections = { projects };

import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Content schemas. These mirror the fields in public/admin/config.yml
 * (the owner dashboard). If you add a field in one, add it in the other.
 * A bad value fails the build instead of breaking the live site.
 */

const url = z.url();
// Dashboard saves can leave empty strings; treat them as "not set".
const optionalDate = z.preprocess((v) => (v === '' || v == null ? undefined : v), z.coerce.date().optional());
const optionalUrl = z.union([z.url(), z.literal('')]).optional().transform((v) => v || undefined);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      summary: z.string().min(1).max(220),
      status: z.enum(['production', 'demo', 'research', 'in-progress']).default('in-progress'),
      role: z.string().default('Solo engineer'),
      startDate: z.coerce.date(),
      endDate: optionalDate,
      featured: z.boolean().default(false),
      order: z.number().default(100),
      draft: z.boolean().default(false),
      placeholder: z.boolean().default(false),
      cover: image().optional(),
      coverAlt: z.string().default(''),
      gallery: z
        .array(z.object({ image: image(), alt: z.string().default(''), caption: z.string().optional() }))
        .default([]),
      tags: z.array(z.string()).default([]),
      stack: z.array(z.string()).default([]),
      links: z
        .object({
          live: optionalUrl,
          github: optionalUrl,
          huggingface: optionalUrl,
          paper: optionalUrl,
          kaggle: optionalUrl,
          blog: optionalUrl,
        })
        .prefault({}),
      demo: z
        .object({
          url,
          poster: image().optional(),
          title: z.string().default('Live demo'),
          height: z.number().default(640),
        })
        .optional(),
      metrics: z
        .array(
          z.object({
            label: z.string(),
            value: z.number(),
            unit: z.string().default(''),
            baseline: z.number().optional(),
            baselineLabel: z.string().default('Baseline'),
            higherIsBetter: z.boolean().default(true),
            showOnCard: z.boolean().default(false),
          }),
        )
        .default([]),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      description: z.string().min(1).max(220),
      pubDate: z.coerce.date(),
      updatedDate: optionalDate,
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      cover: image().optional(),
      coverAlt: z.string().default(''),
    }),
});

const certificates = defineCollection({
  loader: glob({ pattern: '**/*.{md,yml,yaml,json}', base: './src/content/certificates' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      issuer: z.string().min(1),
      issueDate: z.coerce.date(),
      credentialUrl: optionalUrl,
      credentialId: z.string().optional(),
      image: image().optional(),
      skills: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

const profile = defineCollection({
  loader: file('./src/content/profile.json', {
    parser: (text) => [{ id: 'main', ...JSON.parse(text) }],
  }),
  schema: z.object({
    name: z.string(),
    headline: z.string(),
    tagline: z.string(),
    location: z.string(),
    availability: z.object({ open: z.boolean(), label: z.string() }),
    email: z.email(),
    resumeUrl: z.string().default(''),
    about: z.string(),
    socials: z.object({
      github: optionalUrl,
      huggingface: optionalUrl,
      kaggle: optionalUrl,
      linkedin: optionalUrl,
      medium: optionalUrl,
      x: optionalUrl,
      scholar: optionalUrl,
    }),
    mediumFeed: z.string().optional(),
    skills: z.array(
      z.object({
        group: z.string(),
        items: z.array(z.object({ name: z.string(), learning: z.boolean().default(false) })),
      }),
    ),
  }),
});

export const collections = { projects, blog, certificates, profile };

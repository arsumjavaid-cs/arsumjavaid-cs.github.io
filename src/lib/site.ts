import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export const NAV = [
  { href: '/projects/', label: 'Projects' },
  { href: '/blog/', label: 'Blog' },
  { href: '/certificates/', label: 'Certificates' },
  { href: '/about/', label: 'About' },
] as const;

export const SOCIAL_LABELS: Record<string, string> = {
  github: 'GitHub',
  huggingface: 'Hugging Face',
  kaggle: 'Kaggle',
  linkedin: 'LinkedIn',
  medium: 'Medium',
  x: 'X',
  scholar: 'Scholar',
};

export const STATUS_LABELS: Record<CollectionEntry<'projects'>['data']['status'], string> = {
  production: 'In production',
  demo: 'Live demo',
  research: 'Research',
  'in-progress': 'In progress',
};

export async function getProfile() {
  const entry = await getEntry('profile', 'main');
  if (!entry) throw new Error('src/content/profile.json is missing');
  return entry.data;
}

/** Drafts are visible in `astro dev` so you can preview them, never in production builds. */
const isVisible = (data: { draft: boolean }) => import.meta.env.DEV || !data.draft;

export async function getProjects() {
  const all = await getCollection('projects', ({ data }) => isVisible(data));
  return all.sort((a, b) => a.data.order - b.data.order || +b.data.startDate - +a.data.startDate);
}

export async function getPosts() {
  const all = await getCollection('blog', ({ data }) => isVisible(data));
  return all.sort((a, b) => +b.data.pubDate - +a.data.pubDate);
}

export async function getCertificates() {
  const all = await getCollection('certificates', ({ data }) => isVisible(data));
  return all.sort((a, b) => +b.data.issueDate - +a.data.issueDate);
}

export function formatDate(d: Date, opts: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short' }) {
  return d.toLocaleDateString('en-US', { ...opts, timeZone: 'UTC' });
}

export function readingTime(body = '') {
  const words = body.replace(/<[^>]+>|```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatMetric(value: number, unit = '') {
  const v = Number.isInteger(value) ? value.toString() : value.toFixed(value < 1 ? 2 : 1);
  if (!unit) return v;
  return unit === '%' || unit === '×' || unit === 'x' ? `${v}${unit}` : `${v} ${unit}`;
}

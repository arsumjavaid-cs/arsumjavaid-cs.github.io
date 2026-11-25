import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, getProfile } from '../lib/site';

export async function GET(context: APIContext) {
  const [posts, profile] = await Promise.all([getPosts(), getProfile()]);
  return rss({
    title: `${profile.name} — Blog`,
    description: `Technical writing by ${profile.name}`,
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      link: `/blog/${p.id}/`,
      categories: p.data.tags,
    })),
  });
}

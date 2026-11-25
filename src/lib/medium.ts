/**
 * Pulls your latest Medium posts at build time. Never throws: if Medium is
 * slow, blocks the CI runner, or changes format, the site simply builds
 * without external posts.
 */
export interface ExternalPost {
  title: string;
  url: string;
  pubDate: Date;
  source: 'Medium';
}

let cache: ExternalPost[] | null = null;

const decode = (s: string) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .trim();

const tag = (xml: string, name: string) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : '';
};

export async function getMediumPosts(feedUrl?: string, limit = 10): Promise<ExternalPost[]> {
  if (!feedUrl || process.env.SKIP_MEDIUM === '1') return [];
  if (cache) return cache;
  try {
    const res = await fetch(feedUrl, {
      signal: AbortSignal.timeout(6000),
      headers: { 'user-agent': 'portfolio-site-builder (+static site generator)' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const items = xml.split('<item>').slice(1);
    cache = items
      .map((item) => {
        const url = tag(item, 'link').split('?')[0];
        const pubDate = new Date(tag(item, 'pubDate'));
        return { title: tag(item, 'title'), url, pubDate, source: 'Medium' as const };
      })
      .filter((p) => p.title && /^https:\/\//.test(p.url) && !Number.isNaN(+p.pubDate))
      .slice(0, limit);
  } catch (err) {
    console.warn(`[medium] feed skipped: ${(err as Error).message}`);
    cache = [];
  }
  return cache;
}

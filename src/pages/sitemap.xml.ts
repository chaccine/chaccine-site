import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { posts, projects } from '../data/content';

export const GET: APIRoute = ({ site: base }) => {
  const origin = (base ?? new URL(site.url)).toString().replace(/\/$/, '');
  const urls: { loc: string; lastmod?: string }[] = [
    { loc: '/' },
    { loc: '/projects/' },
    { loc: '/blog/' },
    { loc: '/about/' },
    ...projects.map((p) => ({ loc: `/projects/${p.slug}/` })),
    ...posts.map((p) => ({ loc: `/blog/${p.slug}/`, lastmod: p.date })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((u) => `  <url><loc>${origin}${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
  .join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

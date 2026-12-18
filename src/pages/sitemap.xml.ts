import { projects, posts } from '../data/content';
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({site}) => {
  const paths = ['/', '/about/', '/projects/', '/blog/',
    ...projects.map(p => '/projects/' + encodeURIComponent(p.slug) + '/'),
    ...posts.map(p => '/blog/' + encodeURIComponent(p.slug) + '/'),
  ];
  const urls = paths.map(path => '<url><loc>' + new URL(path,site).href + '</loc></url>');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.join('\n') + '\n</urlset>', {headers:{'Content-Type':'application/xml; charset=utf-8'}});
};

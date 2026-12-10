// Kept at /sitemap.xml because that address is already submitted to Google and Bing.
import { getCollection } from 'astro:content';
import { business } from '../data/business';

export async function GET() {
  const services = (await getCollection('services')).sort((a, b) => a.data.order - b.data.order).map((s) => `/${s.id}/`);
  const paths = ['/', ...services, '/service-area/', '/faq/', '/quote/'];
  const body = paths.map((p) => `  <url><loc>${business.url}${p}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml' },
  });
}

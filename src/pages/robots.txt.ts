import type { APIRoute } from 'astro';

// Crawlers are allowed (AI search bots included, so the business can be found and quoted).
// While this is a draft, every page also carries <meta name="robots" content="noindex">.
export const GET: APIRoute = ({ site }) =>
  new Response(
    [
      'User-agent: *',
      'Allow: /',
      '',
      `Sitemap: ${new URL('sitemap-index.xml', site).href}`,
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );

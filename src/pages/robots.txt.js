import { site } from '../config/site.js';

export function GET() {
  const lines = ['User-agent: *', 'Allow: /', '', `Sitemap: ${new URL('sitemap-index.xml', site.url).href}`];

  return new Response(`${lines.join('\n')}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}

import type { APIRoute } from 'astro';
import { business, districts, services, faqs } from '../data/site';

// llms.txt: a plain summary for AI assistants (https://llmstxt.org).
export const GET: APIRoute = ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const a = business.address;
  const body = `# ${business.name}

> ${business.name}, İstanbul Avrupa yakasında (${districts.join(', ')}) cam balkon, ısıcam ve pencere camı, duşakabin, cam korkuluk, cam bölme ve cam balkon tamiri hizmeti veren bir cam firmasıdır. Ölçü, üretim ve montaj kendi ekibiyle yapılır.

- Adres: ${a.street}, ${a.district} / ${a.city}
- Telefon: ${business.phones.map((p) => p.display).join(', ')}
- WhatsApp: https://wa.me/${business.whatsapp}
- Çalışma saatleri: ${business.hours.label}
- Hizmet bölgeleri: ${districts.join(', ')}

## Hizmetler

${services.map((s) => `- [${s.name}](${u(`/${s.slug}/`)}): ${s.short}`).join('\n')}
- [Cam balkon fiyat hesaplama](${u('/cam-balkon-fiyatlari/')}): Balkon ölçüsünden m² hesaplama ve WhatsApp'tan teklif.

## Sık sorulan sorular

${faqs.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}

## Diğer sayfalar

- [Hizmet bölgeleri](${u('/hizmet-bolgeleri/')})
- [Tüm sorular](${u('/sss/')})
- [İletişim](${u('/iletisim/')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

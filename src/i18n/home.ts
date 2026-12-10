/**
 * Home page and shared layout text in four languages.
 * Turkish is the main site; English, Arabic and Russian are one-page versions
 * of the home page (inner pages are Turkish only for now).
 *
 * BRAND: `brand` is a placeholder in every language. TODO owner: real name and logo.
 * Numbers, prices and reviews are SAMPLE content (see src/data/site.ts).
 */
import { faqsFor } from '../data/site';

export type Lang = 'tr' | 'en' | 'ar' | 'ru';
export const langs: { code: Lang; label: string; path: string }[] = [
  { code: 'tr', label: 'TR', path: '/' },
  { code: 'en', label: 'EN', path: '/en/' },
  { code: 'ar', label: 'AR', path: '/ar/' },
  { code: 'ru', label: 'RU', path: '/ru/' },
];

type Item = { t: string; d: string };
type QA = { q: string; a: string };

export type Dict = {
  lang: Lang; dir: 'ltr' | 'rtl'; locale: string;
  brand: string; title: string; description: string;
  ui: {
    skip: string; ribbonB: string; ribbon: string; ribbonMore: string;
    menuOpen: string; menuClose: string; menuLabel: string; navLabel: string;
    cta: string; ctaMsg: string; call: string; whatsapp: string; getPrice: string;
    footServices: string; footAreas: string; footContact: string; footCompany: string;
    footCompanyLinks: { label: string; href: string }[];
    tagline: string; langLabel: string;
  };
  nav: { href: string; label: string }[];
  districts: string[];
  hours: string;
  hero: { eyebrow: string; h1: string; lead: string; cta1: string; cta1Msg: string; cta2: string; cta2Msg: string };
  stats: string[];               // labels for the three numbers
  qp: { t: string; s: string; group: string; systems: string[]; w: string; h: string; selected: string; approx: string; btn: string; msg: string; dims: string };
  intro: { text: string; side: string; btn: string };
  services: { eyebrow: string; h2: string; items: { name: string; d: string }[] };
  projects: { eyebrow: string; h2: string; side: string; prev: string; next: string; note: string; items: { place: string; title: string }[] };
  prices: { eyebrow: string; h2: string; lead: string; btn: string; names: string[]; unit: string; values: string[] };
  steps: { eyebrow: string; h2: string; items: Item[] };
  reviews: { h2: string; note: string; stars: string; items: { text: string; name: string; service: string }[] };
  faq: { eyebrow: string; h2: string; lead: string; ask: string; askMsg: string; all?: string; items: QA[] };
  guide: { eyebrow: string; h2: string; soon: string; items: { cat: string; title: string }[] };
  contact: { eyebrow: string; h2: string; phone: string; wa: string; waText: string; waMsg: string; address: string };
  /** Photo descriptions: what the (stock) photo shows; no districts until the owner's own photos arrive (spec 009). */
  alts: { hero: string; services: string[]; guide: string[]; contact: string };
};

const trFaq = faqsFor('home').slice(0, 5).map(({ q, a }) => ({ q, a }));

const tr: Dict = {
  lang: 'tr', dir: 'ltr', locale: 'tr_TR',
  brand: 'Marka Adı',
  title: 'Cam Balkon, Isıcam ve Duşakabin | Esenyurt',
  description: 'Esenyurt, Beylikdüzü, Avcılar ve İstanbul Avrupa yakasında katlanır, sürme ve giyotin cam balkon, ısıcam, duşakabin ve cam balkon tamiri.',
  alts: {
    hero: 'Cam korkuluklu yüksek kat balkonu ve şehir manzarası',
    services: ['Apartman cephesinde cam korkuluklu balkonlar', 'Beyaz çerçeveli çift camlı pencere', 'Mermer banyoda temperli cam duşakabin', 'Sürme cam kapı ve alüminyum ray detayı', 'Ahşap basamaklı merdivende cam korkuluk'],
    guide: ['Apartman balkonlarında beyaz dikmeli cam korkuluk', 'Beyaz çerçeveli çift camlı pencere', 'Apartman cephesinde cam korkuluklu balkonlar', 'Mermer banyoda temperli cam duşakabin'],
    contact: 'Apartman balkonlarında beyaz dikmeli cam korkuluk',
  },
  ui: {
    skip: 'İçeriğe geç', ribbonB: 'Taslak önizleme.', ribbon: 'Fotoğraflar temsilidir, firma bilgileri onay bekliyor.',
    ribbonMore: ' Marka adı, rakamlar, fiyatlar ve yorumlar örnektir; kesik çizgili metinler firma tarafından onaylanacak.',
    menuOpen: 'Menüyü aç', menuClose: 'Menüyü kapat', menuLabel: 'Mobil menü', navLabel: 'Ana menü',
    cta: 'Keşif Randevusu', ctaMsg: 'Merhaba, keşif randevusu almak istiyorum.',
    call: 'Ara', whatsapp: 'WhatsApp', getPrice: 'Fiyat al',
    footServices: 'Hizmetler', footAreas: 'Bölgeler', footContact: 'İletişim', footCompany: 'Firma',
    footCompanyLinks: [
      { label: 'Fiyatlar', href: '/cam-balkon-fiyatlari/' },
      { label: 'Sık sorulan sorular', href: '/sss/' },
      { label: 'Hizmet bölgeleri', href: '/hizmet-bolgeleri/' },
      { label: 'İletişim', href: '/iletisim/' },
    ],
    tagline: 'Cam balkon ve cam sistemleri', langLabel: 'Dil',
  },
  nav: [
    { href: '/cam-balkon/', label: 'Cam Balkon' },
    { href: '/isicam/', label: 'Isıcam' },
    { href: '/dusakabin/', label: 'Duşakabin' },
    { href: '/cam-korkuluk-cam-bolme/', label: 'Korkuluk' },
    { href: '/cam-balkon-tamiri/', label: 'Tamir' },
    { href: '/cam-balkon-fiyatlari/', label: 'Fiyatlar' },
    { href: '/iletisim/', label: 'İletişim' },
  ],
  districts: ['Esenyurt', 'Beylikdüzü', 'Avcılar', 'Büyükçekmece', 'Başakşehir', 'Bahçeşehir', 'Küçükçekmece', 'Arnavutköy'],
  hours: 'Her gün 08:30 – 21:30',
  hero: {
    eyebrow: 'Esenyurt · Avrupa Yakası',
    h1: 'Balkonunuz, dört mevsim yaşanan bir odaya dönüşsün.',
    lead: 'Cam balkon, ısıcam, duşakabin ve cam korkuluk. Ölçü, üretim ve montaj tek ekipten.',
    cta1: 'Keşif randevusu alın', cta1Msg: 'Merhaba, keşif randevusu almak istiyorum.',
    cta2: "WhatsApp'tan yazın", cta2Msg: 'Merhaba, cam balkon için fiyat almak istiyorum.',
  },
  stats: ['sahada tecrübe', 'tamamlanan montaj', '08:30 – 21:30 açık'],
  qp: {
    t: 'Hızlı fiyat alın', s: "Ölçünüzü yazın, fiyatı WhatsApp'tan gönderelim.", group: 'Sistem',
    systems: ['Katlanır', 'Sürme', 'Giyotin'], w: 'Genişlik (m)', h: 'Yükseklik (m)',
    selected: 'Seçilen sistem: {sys}', approx: '{sys} · yaklaşık {m2} m²', btn: "WhatsApp'tan fiyat al",
    msg: 'Merhaba, {sys} cam balkon için fiyat almak istiyorum.', dims: ' Ölçü: {w} x {h} m ({m2} m²).',
  },
  intro: {
    text: "Esenyurt'ta evlere ve iş yerlerine ölçüye özel cam yapıyoruz. Keşfe gelen ekip, montajı yapan ekiptir; balkonunuzu ölçen usta, camınızı da takar.",
    side: "Beylikdüzü, Avcılar, Büyükçekmece, Başakşehir ve Avrupa Yakası'nın diğer ilçelerinde keşif ve montaj.",
    btn: 'Yaptığımız işler',
  },
  services: {
    eyebrow: 'Hizmetlerimiz', h2: 'Ne yapıyoruz',
    items: [
      { name: 'Cam balkon', d: 'Katlanır, sürme ve giyotin sistemler, ısıcamlı seçenek.' },
      { name: 'Isıcam ve pencere camı', d: 'Çift cam değişimi, buğulanan ve kırık cam yenileme.' },
      { name: 'Duşakabin', d: 'Ölçüye özel temperli cam; şeffaf, buzlu veya füme.' },
      { name: 'Cam balkon tamiri ve servis', d: 'Fitil, teker, kilit ve kol değişimi, her marka.' },
      { name: 'Cam korkuluk ve cam bölme', d: 'Merdiven, teras ve ofis için.' },
    ],
  },
  projects: {
    eyebrow: 'Projeler', h2: 'Yaptığımız işler', side: 'Her proje; ilçe, sistem ve cam bilgisiyle.',
    prev: 'Önceki proje', next: 'Sonraki proje',
    note: 'Örnek proje adları ve temsilî fotoğraflar. Sitede firmanın kendi işleri yer alacak.',
    items: [
      { place: 'Esenyurt · Katlanır sistem', title: 'Apartman cephesi, 6 balkon' },
      { place: 'Beylikdüzü · Sürme sistem', title: 'Bahçe katı kış bahçesi' },
      { place: 'Avcılar · Cam korkuluk', title: 'Teras korkuluğu' },
      { place: 'Başakşehir · Cam bölme', title: 'Ofis toplantı odası' },
      { place: 'Bahçeşehir · Duşakabin', title: 'Mermer banyo, profilsiz cam' },
      { place: 'Büyükçekmece · Isıcamlı sistem', title: 'Site bloğu, 12 daire' },
    ],
  },
  prices: {
    eyebrow: 'Fiyatlar · 2026', h2: 'Cam balkon fiyatları',
    lead: 'Fiyat; sistem, cam kalınlığı ve metrekareye göre değişir. Ölçünüzü gönderin, net fiyatı aynı gün iletelim.',
    btn: 'Fiyat hesaplayın', names: ['Katlanır', 'Sürme', 'Giyotin'], unit: 'm² başına, başlayan',
    values: ['5.500 ₺', '4.500 ₺', '9.500 ₺'],
  },
  steps: {
    eyebrow: 'Nasıl çalışıyoruz', h2: 'Dört adımda camınız takılı',
    items: [
      { t: 'Keşif ve ölçü', d: 'Randevu gününde adresinize gelip ölçü alıyor, balkonunuza uygun sistemi birlikte seçiyoruz.' },
      { t: 'Net teklif', d: 'Sistem, cam ve renk seçimine göre yazılı fiyat veriyoruz. Sonradan eklenen sürpriz kalem olmaz.' },
      { t: 'Ölçüye özel üretim', d: 'Profil ve camlar sizin ölçünüze göre kesilir; temperli camlar işlemden önce kesinleşir.' },
      { t: 'Montaj ve teslim', d: 'Ekibimiz montajı yapar, sistemi ayarlar, kullanımı gösterir ve alanı temiz bırakır.' },
    ],
  },
  reviews: {
    h2: 'Müşterilerimizin kendi sözleriyle: cam evlerinde neyi değiştirdi?',
    note: 'Taslak: örnek yorumlar. Yayından önce firmanın gerçek Google yorumlarıyla değiştirilecek.',
    stars: '5 üzerinden 5 yıldız',
    items: [
      { text: 'Balkonu kapattırdıktan sonra kışın da kullanır olduk. Ölçüye gelen usta montajı da yaptı, iş temiz bitti.', name: 'Ayşe K.', service: 'Katlanır cam balkon · Beylikdüzü' },
      { text: 'Buğulanan iki ısıcamı çerçeveyi sökmeden değiştirdiler. Fiyatı baştan net söylediler, sonradan ekleme olmadı.', name: 'Murat D.', service: 'Isıcam değişimi · Esenyurt' },
      { text: 'Banyoya ölçüye özel duşakabin yapıldı. Randevu saatine geldiler, montajdan sonra her yeri temizlediler.', name: 'Elif S.', service: 'Duşakabin · Avcılar' },
    ],
  },
  faq: {
    eyebrow: 'Sık sorulan sorular', h2: 'Karar vermeden önce',
    lead: 'Cevabını bulamadığınız bir soru varsa yazın, aynı gün dönelim.',
    ask: 'Soru sorun', askMsg: 'Merhaba, bir sorum var.', all: 'Tüm sorular', items: trFaq,
  },
  guide: {
    eyebrow: 'Cam Rehberi', h2: 'Bilmeniz gerekenler', soon: 'Yakında',
    items: [
      { cat: 'Cam balkon', title: 'Katlanır mı, sürme mi? Balkonunuza hangi sistem uyar?' },
      { cat: 'Isıcam', title: 'Isıcam nedir, normal çift camdan farkı ne?' },
      { cat: 'Mevzuat', title: 'Cam balkon için yönetim izni gerekir mi?' },
      { cat: 'Duşakabin', title: 'Duşakabin camı nasıl temizlenir, kireç nasıl önlenir?' },
    ],
  },
  contact: {
    eyebrow: 'İletişim', h2: 'Ölçü almaya bugün gelelim.',
    phone: 'Telefon', wa: 'WhatsApp', waText: 'Mesaj gönderin', waMsg: 'Merhaba, web sitenizden yazıyorum.', address: 'Adres',
  },
};

const en: Dict = {
  lang: 'en', dir: 'ltr', locale: 'en_US',
  brand: 'Brand Name',
  title: 'Glass Balconies & Double Glazing | Esenyurt',
  description: 'Folding, sliding and guillotine glass balconies, double glazing, shower screens and repairs in Esenyurt, Beylikdüzü, Avcılar and Istanbul\'s European side.',
  alts: {
    hero: 'High-rise balcony with a glass railing and a city view',
    services: ['Apartment facade with glass-railed balconies', 'White-framed double-glazed window', 'Tempered glass shower screen in a marble bathroom', 'Sliding glass door and aluminium track detail', 'Glass railing on a staircase with wooden steps'],
    guide: ['Glass railings with white posts on apartment balconies', 'White-framed double-glazed window', 'Apartment facade with glass-railed balconies', 'Tempered glass shower screen in a marble bathroom'],
    contact: 'Glass railings with white posts on apartment balconies',
  },
  ui: {
    skip: 'Skip to content', ribbonB: 'Draft preview.', ribbon: 'Photos are illustrative; company details are awaiting approval.',
    ribbonMore: ' Brand name, figures, prices and reviews are samples; underlined text will be confirmed by the company.',
    menuOpen: 'Open menu', menuClose: 'Close menu', menuLabel: 'Mobile menu', navLabel: 'Main menu',
    cta: 'Book a visit', ctaMsg: 'Hello, I would like to book a site visit.',
    call: 'Call', whatsapp: 'WhatsApp', getPrice: 'Get a price',
    footServices: 'Services', footAreas: 'Areas', footContact: 'Contact', footCompany: 'Company',
    footCompanyLinks: [
      { label: 'Prices', href: '#fiyat' },
      { label: 'FAQ', href: '#sss' },
      { label: 'Our work', href: '#projeler' },
      { label: 'Contact', href: '#iletisim' },
    ],
    tagline: 'Glass balconies and glass systems', langLabel: 'Language',
  },
  nav: [
    { href: '#hizmetler', label: 'Services' },
    { href: '#projeler', label: 'Our work' },
    { href: '#fiyat', label: 'Prices' },
    { href: '#sss', label: 'FAQ' },
    { href: '#iletisim', label: 'Contact' },
  ],
  districts: ['Esenyurt', 'Beylikdüzü', 'Avcılar', 'Büyükçekmece', 'Başakşehir', 'Bahçeşehir', 'Küçükçekmece', 'Arnavutköy'],
  hours: 'Every day 08:30 – 21:30',
  hero: {
    eyebrow: 'Esenyurt · European side of Istanbul',
    h1: 'Turn your balcony into a room you can use all year.',
    lead: 'Glass balconies, double glazing, shower screens and glass railings. Measuring, manufacturing and fitting by one team.',
    cta1: 'Book a site visit', cta1Msg: 'Hello, I would like to book a site visit.',
    cta2: 'Message on WhatsApp', cta2Msg: 'Hello, I would like a price for a glass balcony.',
  },
  stats: ['of experience', 'installations done', 'open 08:30 – 21:30'],
  qp: {
    t: 'Get a quick price', s: 'Enter your measurements and we will send the price on WhatsApp.', group: 'System',
    systems: ['Folding', 'Sliding', 'Guillotine'], w: 'Width (m)', h: 'Height (m)',
    selected: 'Selected system: {sys}', approx: '{sys} · about {m2} m²', btn: 'Get price on WhatsApp',
    msg: 'Hello, I would like a price for a {sys} glass balcony.', dims: ' Size: {w} x {h} m ({m2} m²).',
  },
  intro: {
    text: 'We make made-to-measure glass for homes and businesses in Esenyurt. The team that measures is the team that installs: the person who measures your balcony also fits your glass.',
    side: 'Site visits and installation in Beylikdüzü, Avcılar, Büyükçekmece, Başakşehir and the rest of the European side.',
    btn: 'See our work',
  },
  services: {
    eyebrow: 'Our services', h2: 'What we do',
    items: [
      { name: 'Glass balconies', d: 'Folding, sliding and guillotine systems, with a double-glazed option.' },
      { name: 'Double glazing and window glass', d: 'Replacement of misted, broken or old double-glazed units.' },
      { name: 'Shower enclosures', d: 'Made-to-measure tempered glass: clear, frosted or tinted.' },
      { name: 'Glass balcony repair', d: 'Seals, rollers, locks and handles, for every brand.' },
      { name: 'Glass railings and partitions', d: 'For stairs, terraces and offices.' },
    ],
  },
  projects: {
    eyebrow: 'Projects', h2: 'Our work', side: 'Every project with its district, system and glass.',
    prev: 'Previous project', next: 'Next project',
    note: 'Sample project names and illustrative photos. The site will show the company’s own work.',
    items: [
      { place: 'Esenyurt · Folding system', title: 'Apartment facade, 6 balconies' },
      { place: 'Beylikdüzü · Sliding system', title: 'Garden-floor winter garden' },
      { place: 'Avcılar · Glass railing', title: 'Terrace railing' },
      { place: 'Başakşehir · Glass partition', title: 'Office meeting room' },
      { place: 'Bahçeşehir · Shower screen', title: 'Marble bathroom, frameless glass' },
      { place: 'Büyükçekmece · Double-glazed system', title: 'Residential block, 12 flats' },
    ],
  },
  prices: {
    eyebrow: 'Prices · 2026', h2: 'Glass balcony prices',
    lead: 'The price depends on the system, the glass thickness and the area in m². Send your measurements and we will reply with an exact price the same day.',
    btn: 'Get a quick price', names: ['Folding', 'Sliding', 'Guillotine'], unit: 'per m², from',
    values: ['5,500 TRY', '4,500 TRY', '9,500 TRY'],
  },
  steps: {
    eyebrow: 'How we work', h2: 'Your glass fitted in four steps',
    items: [
      { t: 'Visit and measure', d: 'We come to your address, take measurements and choose the right system with you.' },
      { t: 'Clear quote', d: 'A written price based on the system, glass and colour you choose. No surprise extras later.' },
      { t: 'Made to measure', d: 'Profiles and glass are cut to your size; tempered glass is finalised before processing.' },
      { t: 'Fitting and handover', d: 'Our team installs and adjusts the system, shows you how to use it and leaves the area clean.' },
    ],
  },
  reviews: {
    h2: 'In our customers’ own words: what did glass change at home?',
    note: 'Draft: sample reviews. They will be replaced with the company’s real Google reviews before launch.',
    stars: '5 out of 5 stars',
    items: [
      { text: 'Since we glazed the balcony we use it in winter too. The person who measured also did the fitting, and the job was clean.', name: 'Ayşe K.', service: 'Folding glass balcony · Beylikdüzü' },
      { text: 'They replaced two misted double-glazed units without removing the frames. The price was clear from the start, no extras.', name: 'Murat D.', service: 'Double glazing · Esenyurt' },
      { text: 'A made-to-measure shower screen for our bathroom. They arrived on time and cleaned everything after fitting.', name: 'Elif S.', service: 'Shower enclosure · Avcılar' },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions', h2: 'Before you decide',
    lead: 'If your question is not answered here, message us and we will reply the same day.',
    ask: 'Ask a question', askMsg: 'Hello, I have a question.',
    items: [
      { q: 'Does a folding glass balcony let water in?', a: 'A folding glass balcony that is measured correctly and fitted with good seals does not let water in during normal rain. The bottom track has drainage channels that carry water outside. In very strong, windy rain a little water can seep at the track edge; checking the seals once a year largely prevents this.' },
      { q: 'What is double glazing (ısıcam)?', a: 'Double glazing is made of two (or three) panes of glass joined at the edges with a spacer and sealant. The dry air or gas layer between the panes reduces heat and sound transfer and stops condensation on the inner surface.' },
      { q: 'What is the difference between folding, sliding and guillotine systems?', a: 'In a folding system the panels open and stack at one side, so the balcony can open fully. In a sliding system the panels slide past each other on tracks; part of the opening always stays closed but it is practical to use. In a guillotine system the glass moves vertically and stops at the height you want. The choice depends on your balcony, how you use it and your budget.' },
      { q: 'What does the price per m² depend on?', a: 'Mainly the system type (folding, sliding, guillotine), the glass type and thickness (tempered, double glazed), the profile colour, the number of corners and the floor height. Accessories such as blinds, insect screens and locks also affect the total. The exact price is given after measuring.' },
      { q: 'What is tempered glass, and can it be cut?', a: 'Tempered glass is safety glass that heat treatment makes 4–5 times stronger than normal glass. If it breaks, it shatters into small blunt pieces instead of sharp shards. It cannot be cut or drilled after tempering, so all sizes are fixed before processing.' },
    ],
  },
  guide: {
    eyebrow: 'Glass guide', h2: 'Good to know', soon: 'Coming soon',
    items: [
      { cat: 'Glass balconies', title: 'Folding or sliding? Which system suits your balcony?' },
      { cat: 'Double glazing', title: 'What is double glazing and how is it different from ordinary double glass?' },
      { cat: 'Regulations', title: 'Do you need building management approval for a glass balcony?' },
      { cat: 'Shower screens', title: 'How to clean a shower screen and prevent limescale' },
    ],
  },
  contact: {
    eyebrow: 'Contact', h2: 'We can come and measure today.',
    phone: 'Phone', wa: 'WhatsApp', waText: 'Send a message', waMsg: 'Hello, I am writing from your website.', address: 'Address',
  },
};

const ar: Dict = {
  lang: 'ar', dir: 'rtl', locale: 'ar_AR',
  brand: 'اسم العلامة',
  title: 'شرفات زجاجية وزجاج عازل | إسنيورت',
  description: 'شرفات زجاجية قابلة للطي والانزلاق والرفع (جيوتين)، زجاج عازل مزدوج، كبائن استحمام وصيانة في إسنيورت وبيليك دوزو وأفجيلار والجانب الأوروبي من إسطنبول.',
  alts: {
    hero: 'شرفة في طابق مرتفع بدرابزين زجاجي وإطلالة على المدينة',
    services: ['واجهة عمارة بشرفات ذات درابزين زجاجي', 'نافذة بزجاج مزدوج وإطار أبيض', 'كابينة استحمام من الزجاج المقسّى في حمام رخامي', 'باب زجاجي منزلق وتفصيل السكة الألومنيوم', 'درابزين زجاجي على درج بدرجات خشبية'],
    guide: ['درابزين زجاجي بقوائم بيضاء على شرفات عمارة', 'نافذة بزجاج مزدوج وإطار أبيض', 'واجهة عمارة بشرفات ذات درابزين زجاجي', 'كابينة استحمام من الزجاج المقسّى في حمام رخامي'],
    contact: 'درابزين زجاجي بقوائم بيضاء على شرفات عمارة',
  },
  ui: {
    skip: 'انتقل إلى المحتوى', ribbonB: 'نسخة تجريبية.', ribbon: 'الصور توضيحية، وبيانات الشركة بانتظار الموافقة.',
    ribbonMore: ' اسم العلامة والأرقام والأسعار والآراء أمثلة فقط، والنصوص المسطّرة ستؤكدها الشركة.',
    menuOpen: 'فتح القائمة', menuClose: 'إغلاق القائمة', menuLabel: 'قائمة الجوال', navLabel: 'القائمة الرئيسية',
    cta: 'احجز زيارة', ctaMsg: 'مرحبًا، أريد حجز موعد للمعاينة.',
    call: 'اتصل', whatsapp: 'واتساب', getPrice: 'اطلب السعر',
    footServices: 'الخدمات', footAreas: 'المناطق', footContact: 'التواصل', footCompany: 'الشركة',
    footCompanyLinks: [
      { label: 'الأسعار', href: '#fiyat' },
      { label: 'الأسئلة الشائعة', href: '#sss' },
      { label: 'أعمالنا', href: '#projeler' },
      { label: 'التواصل', href: '#iletisim' },
    ],
    tagline: 'شرفات زجاجية وأنظمة زجاج', langLabel: 'اللغة',
  },
  nav: [
    { href: '#hizmetler', label: 'الخدمات' },
    { href: '#projeler', label: 'أعمالنا' },
    { href: '#fiyat', label: 'الأسعار' },
    { href: '#sss', label: 'الأسئلة' },
    { href: '#iletisim', label: 'التواصل' },
  ],
  districts: ['إسنيورت', 'بيليك دوزو', 'أفجيلار', 'بويوك تشكمجة', 'باشاك شهير', 'بهتشه شهير', 'كوتشوك تشكمجة', 'أرناؤوط كوي'],
  hours: 'يوميًا 08:30 – 21:30',
  hero: {
    eyebrow: 'إسنيورت · الجانب الأوروبي',
    h1: 'حوّل شرفتك إلى غرفة تعيش فيها طوال الفصول الأربعة.',
    lead: 'شرفات زجاجية، زجاج عازل، كبائن استحمام ودرابزين زجاجي. القياس والتصنيع والتركيب على يد فريق واحد.',
    cta1: 'احجز موعد معاينة', cta1Msg: 'مرحبًا، أريد حجز موعد للمعاينة.',
    cta2: 'راسلنا على واتساب', cta2Msg: 'مرحبًا، أريد معرفة سعر شرفة زجاجية.',
  },
  stats: ['من الخبرة', 'عملية تركيب منجزة', 'مفتوح 08:30 – 21:30'],
  qp: {
    t: 'احصل على سعر سريع', s: 'اكتب المقاسات وسنرسل لك السعر على واتساب.', group: 'النظام',
    systems: ['قابل للطي', 'منزلق', 'جيوتين'], w: 'العرض (م)', h: 'الارتفاع (م)',
    selected: 'النظام المختار: {sys}', approx: '{sys} · حوالي {m2} م²', btn: 'اطلب السعر على واتساب',
    msg: 'مرحبًا، أريد سعر شرفة زجاجية بنظام {sys}.', dims: ' المقاس: {w} × {h} م ({m2} م²).',
  },
  intro: {
    text: 'نصنع الزجاج حسب المقاس للمنازل وأماكن العمل في إسنيورت. الفريق الذي يأتي للمعاينة هو نفسه الذي يركّب: من يقيس شرفتك هو من يركّب زجاجك.',
    side: 'معاينة وتركيب في بيليك دوزو وأفجيلار وبويوك تشكمجة وباشاك شهير وباقي مناطق الجانب الأوروبي.',
    btn: 'شاهد أعمالنا',
  },
  services: {
    eyebrow: 'خدماتنا', h2: 'ماذا نقدّم',
    items: [
      { name: 'شرفات زجاجية', d: 'أنظمة قابلة للطي ومنزلقة وجيوتين، مع خيار الزجاج العازل.' },
      { name: 'زجاج عازل وزجاج نوافذ', d: 'تبديل الزجاج المزدوج المتضبب أو المكسور.' },
      { name: 'كبائن استحمام', d: 'زجاج مقسّى حسب المقاس: شفاف أو مصنفر أو مدخّن.' },
      { name: 'صيانة الشرفات الزجاجية', d: 'تبديل الجوانات والعجلات والأقفال والمقابض لكل الأنواع.' },
      { name: 'درابزين وفواصل زجاجية', d: 'للسلالم والتراسات والمكاتب.' },
    ],
  },
  projects: {
    eyebrow: 'المشاريع', h2: 'أعمالنا', side: 'كل مشروع مع المنطقة ونوع النظام والزجاج.',
    prev: 'المشروع السابق', next: 'المشروع التالي',
    note: 'أسماء مشاريع وصور توضيحية. سيعرض الموقع أعمال الشركة الحقيقية.',
    items: [
      { place: 'إسنيورت · نظام قابل للطي', title: 'واجهة عمارة، 6 شرفات' },
      { place: 'بيليك دوزو · نظام منزلق', title: 'حديقة شتوية في الطابق الأرضي' },
      { place: 'أفجيلار · درابزين زجاجي', title: 'درابزين تراس' },
      { place: 'باشاك شهير · فاصل زجاجي', title: 'غرفة اجتماعات مكتب' },
      { place: 'بهتشه شهير · كابينة استحمام', title: 'حمام رخامي بزجاج دون إطار' },
      { place: 'بويوك تشكمجة · نظام بزجاج عازل', title: 'مجمع سكني، 12 شقة' },
    ],
  },
  prices: {
    eyebrow: 'الأسعار · 2026', h2: 'أسعار الشرفات الزجاجية',
    lead: 'يختلف السعر حسب النظام وسماكة الزجاج والمساحة بالمتر المربع. أرسل مقاساتك وسنرسل لك السعر الدقيق في اليوم نفسه.',
    btn: 'احسب السعر', names: ['قابل للطي', 'منزلق', 'جيوتين'], unit: 'للمتر المربع، ابتداءً من',
    values: ['5.500 ل.ت', '4.500 ل.ت', '9.500 ل.ت'],
  },
  steps: {
    eyebrow: 'كيف نعمل', h2: 'زجاجك مركّب في أربع خطوات',
    items: [
      { t: 'المعاينة والقياس', d: 'نأتي إلى عنوانك في الموعد، نأخذ المقاسات ونختار معك النظام المناسب.' },
      { t: 'عرض سعر واضح', d: 'سعر مكتوب حسب النظام والزجاج واللون. لا بنود مفاجئة لاحقًا.' },
      { t: 'تصنيع حسب المقاس', d: 'تُقصّ البروفيلات والزجاج على مقاسك، ويُعتمد الزجاج المقسّى قبل المعالجة.' },
      { t: 'التركيب والتسليم', d: 'يركّب فريقنا النظام ويضبطه ويشرح طريقة الاستخدام ويترك المكان نظيفًا.' },
    ],
  },
  reviews: {
    h2: 'بكلمات عملائنا: ماذا غيّر الزجاج في منازلهم؟',
    note: 'نسخة تجريبية: آراء نموذجية، ستُستبدل بتقييمات Google الحقيقية للشركة قبل النشر.',
    stars: '5 من 5 نجوم',
    items: [
      { text: 'بعد إغلاق الشرفة بالزجاج صرنا نستخدمها في الشتاء أيضًا. من جاء للقياس هو من ركّب، وكان العمل نظيفًا.', name: 'عائشة ك.', service: 'شرفة زجاجية قابلة للطي · بيليك دوزو' },
      { text: 'بدّلوا لوحين من الزجاج العازل المتضبب دون فك الإطار. السعر كان واضحًا من البداية دون إضافات.', name: 'مراد د.', service: 'تبديل زجاج عازل · إسنيورت' },
      { text: 'ركّبوا كابينة استحمام حسب المقاس. جاؤوا في الموعد ونظّفوا كل شيء بعد التركيب.', name: 'أليف س.', service: 'كابينة استحمام · أفجيلار' },
    ],
  },
  faq: {
    eyebrow: 'الأسئلة الشائعة', h2: 'قبل أن تقرّر',
    lead: 'إن لم تجد إجابة سؤالك هنا، راسلنا وسنرد في اليوم نفسه.',
    ask: 'اسأل سؤالًا', askMsg: 'مرحبًا، لدي سؤال.',
    items: [
      { q: 'هل تدخل المياه من الشرفة الزجاجية القابلة للطي؟', a: 'الشرفة القابلة للطي التي تُقاس بدقة وتُركّب بجوانات جيدة لا تدخلها المياه في المطر العادي. في السكة السفلية قنوات تصريف تُخرج الماء. في الأمطار الشديدة مع الرياح قد يتسرب القليل عند طرف السكة، وفحص الجوانات مرة في السنة يمنع ذلك إلى حد كبير.' },
      { q: 'ما هو الزجاج العازل (إيسيجام)؟', a: 'الزجاج العازل لوحان (أو ثلاثة) من الزجاج يفصل بينهما شريط ويُلصقان من الأطراف بمادة عازلة. طبقة الهواء الجاف أو الغاز بينهما تقلل انتقال الحرارة والصوت وتمنع التكثف على السطح الداخلي.' },
      { q: 'ما الفرق بين الأنظمة القابلة للطي والمنزلقة والجيوتين؟', a: 'في النظام القابل للطي تُفتح الألواح وتتجمع في جانب واحد فتنفتح الشرفة بالكامل. في النظام المنزلق تنزلق الألواح على سكك أمام بعضها، فيبقى جزء مغلقًا دائمًا لكنه عملي. في نظام الجيوتين يتحرك الزجاج عموديًا ويتوقف على الارتفاع الذي تريده. يعتمد الاختيار على شرفتك وطريقة استخدامك وميزانيتك.' },
      { q: 'على ماذا يعتمد سعر المتر المربع؟', a: 'بشكل أساسي على نوع النظام، ونوع الزجاج وسماكته (مقسّى أو عازل)، ولون البروفيل، وعدد الزوايا، وارتفاع الطابق. الإضافات مثل الستائر والناموسية والأقفال تؤثر أيضًا. يُعطى السعر النهائي بعد القياس.' },
      { q: 'ما هو الزجاج المقسّى، وهل يمكن قصّه؟', a: 'الزجاج المقسّى زجاج أمان تجعله المعالجة الحرارية أقوى من الزجاج العادي بأربع إلى خمس مرات. عند انكساره يتفتت إلى قطع صغيرة غير حادة. لا يمكن قصّه أو ثقبه بعد التقسية، لذلك تُعتمد كل المقاسات قبل المعالجة.' },
    ],
  },
  guide: {
    eyebrow: 'دليل الزجاج', h2: 'ما يجب أن تعرفه', soon: 'قريبًا',
    items: [
      { cat: 'شرفات زجاجية', title: 'قابل للطي أم منزلق؟ أي نظام يناسب شرفتك؟' },
      { cat: 'زجاج عازل', title: 'ما هو الزجاج العازل وما الفرق بينه وبين الزجاج المزدوج العادي؟' },
      { cat: 'الأنظمة', title: 'هل تحتاج الشرفة الزجاجية إلى موافقة إدارة المبنى؟' },
      { cat: 'كبائن استحمام', title: 'كيف تنظّف زجاج كابينة الاستحمام وتمنع الترسبات الكلسية؟' },
    ],
  },
  contact: {
    eyebrow: 'التواصل', h2: 'نأتي للقياس اليوم.',
    phone: 'الهاتف', wa: 'واتساب', waText: 'أرسل رسالة', waMsg: 'مرحبًا، أكتب لكم من موقعكم.', address: 'العنوان',
  },
};

const ru: Dict = {
  lang: 'ru', dir: 'ltr', locale: 'ru_RU',
  brand: 'Название бренда',
  title: 'Остекление балконов и душевые | Эсеньюрт',
  description: 'Раздвижное, складное и гильотинное остекление балконов, стеклопакеты, душевые и ремонт в Эсеньюрте, Бейликдюзю, Авджыларе и на европейской стороне Стамбула.',
  alts: {
    hero: 'Балкон высокого этажа со стеклянным ограждением и видом на город',
    services: ['Фасад дома с балконами со стеклянным ограждением', 'Окно со стеклопакетом в белой раме', 'Душевая перегородка из закалённого стекла в мраморной ванной', 'Раздвижная стеклянная дверь и алюминиевая направляющая', 'Стеклянное ограждение лестницы с деревянными ступенями'],
    guide: ['Стеклянное ограждение с белыми стойками на балконах дома', 'Окно со стеклопакетом в белой раме', 'Фасад дома с балконами со стеклянным ограждением', 'Душевая перегородка из закалённого стекла в мраморной ванной'],
    contact: 'Стеклянное ограждение с белыми стойками на балконах дома',
  },
  ui: {
    skip: 'Перейти к содержанию', ribbonB: 'Черновик.', ribbon: 'Фото условные, данные компании ждут подтверждения.',
    ribbonMore: ' Название бренда, цифры, цены и отзывы — примеры; подчёркнутый текст подтвердит компания.',
    menuOpen: 'Открыть меню', menuClose: 'Закрыть меню', menuLabel: 'Мобильное меню', navLabel: 'Главное меню',
    cta: 'Вызвать замерщика', ctaMsg: 'Здравствуйте, хочу записаться на замер.',
    call: 'Позвонить', whatsapp: 'WhatsApp', getPrice: 'Узнать цену',
    footServices: 'Услуги', footAreas: 'Районы', footContact: 'Контакты', footCompany: 'Компания',
    footCompanyLinks: [
      { label: 'Цены', href: '#fiyat' },
      { label: 'Вопросы и ответы', href: '#sss' },
      { label: 'Наши работы', href: '#projeler' },
      { label: 'Контакты', href: '#iletisim' },
    ],
    tagline: 'Остекление балконов и стеклянные системы', langLabel: 'Язык',
  },
  nav: [
    { href: '#hizmetler', label: 'Услуги' },
    { href: '#projeler', label: 'Работы' },
    { href: '#fiyat', label: 'Цены' },
    { href: '#sss', label: 'Вопросы' },
    { href: '#iletisim', label: 'Контакты' },
  ],
  districts: ['Эсеньюрт', 'Бейликдюзю', 'Авджылар', 'Бююкчекмедже', 'Башакшехир', 'Бахчешехир', 'Кючюкчекмедже', 'Арнавуткёй'],
  hours: 'Ежедневно 08:30 – 21:30',
  hero: {
    eyebrow: 'Эсеньюрт · Европейская сторона',
    h1: 'Ваш балкон станет комнатой на все четыре сезона.',
    lead: 'Остекление балконов, стеклопакеты, душевые и стеклянные ограждения. Замер, производство и монтаж — одна команда.',
    cta1: 'Записаться на замер', cta1Msg: 'Здравствуйте, хочу записаться на замер.',
    cta2: 'Написать в WhatsApp', cta2Msg: 'Здравствуйте, хочу узнать цену остекления балкона.',
  },
  stats: ['опыта', 'выполненных монтажей', 'работаем 08:30 – 21:30'],
  qp: {
    t: 'Быстрый расчёт', s: 'Введите размеры — пришлём цену в WhatsApp.', group: 'Система',
    systems: ['Складная', 'Раздвижная', 'Гильотина'], w: 'Ширина (м)', h: 'Высота (м)',
    selected: 'Выбранная система: {sys}', approx: '{sys} · около {m2} м²', btn: 'Узнать цену в WhatsApp',
    msg: 'Здравствуйте, хочу узнать цену остекления балкона, система: {sys}.', dims: ' Размер: {w} x {h} м ({m2} м²).',
  },
  intro: {
    text: 'Мы делаем стекло по размеру для квартир и офисов в Эсеньюрте. Кто приезжает на замер, тот и монтирует: мастер, который измерил ваш балкон, сам установит стекло.',
    side: 'Замер и монтаж в Бейликдюзю, Авджыларе, Бююкчекмедже, Башакшехире и других районах европейской стороны.',
    btn: 'Наши работы',
  },
  services: {
    eyebrow: 'Услуги', h2: 'Что мы делаем',
    items: [
      { name: 'Остекление балконов', d: 'Складные, раздвижные и гильотинные системы, вариант со стеклопакетом.' },
      { name: 'Стеклопакеты и оконное стекло', d: 'Замена запотевших, треснувших и старых стеклопакетов.' },
      { name: 'Душевые кабины', d: 'Закалённое стекло по размеру: прозрачное, матовое или тонированное.' },
      { name: 'Ремонт остекления', d: 'Уплотнители, ролики, замки и ручки — для любых марок.' },
      { name: 'Стеклянные ограждения и перегородки', d: 'Для лестниц, террас и офисов.' },
    ],
  },
  projects: {
    eyebrow: 'Проекты', h2: 'Наши работы', side: 'Каждый проект — с районом, системой и типом стекла.',
    prev: 'Предыдущий проект', next: 'Следующий проект',
    note: 'Примерные названия проектов и условные фото. На сайте будут собственные работы компании.',
    items: [
      { place: 'Эсеньюрт · Складная система', title: 'Фасад дома, 6 балконов' },
      { place: 'Бейликдюзю · Раздвижная система', title: 'Зимний сад на первом этаже' },
      { place: 'Авджылар · Стеклянное ограждение', title: 'Ограждение террасы' },
      { place: 'Башакшехир · Перегородка', title: 'Переговорная в офисе' },
      { place: 'Бахчешехир · Душевая', title: 'Мраморная ванная, безрамное стекло' },
      { place: 'Бююкчекмедже · Система со стеклопакетом', title: 'Жилой комплекс, 12 квартир' },
    ],
  },
  prices: {
    eyebrow: 'Цены · 2026', h2: 'Цены на остекление балкона',
    lead: 'Цена зависит от системы, толщины стекла и площади. Пришлите размеры — точную цену сообщим в тот же день.',
    btn: 'Рассчитать цену', names: ['Складная', 'Раздвижная', 'Гильотина'], unit: 'за м², от',
    values: ['5 500 ₺', '4 500 ₺', '9 500 ₺'],
  },
  steps: {
    eyebrow: 'Как мы работаем', h2: 'Четыре шага до готового остекления',
    items: [
      { t: 'Замер', d: 'Приезжаем по адресу в назначенный день, снимаем размеры и вместе подбираем систему.' },
      { t: 'Точная смета', d: 'Письменная цена по системе, стеклу и цвету. Никаких неожиданных доплат потом.' },
      { t: 'Производство по размеру', d: 'Профиль и стекло режутся под ваши размеры; закалённое стекло утверждается до обработки.' },
      { t: 'Монтаж и сдача', d: 'Наша команда монтирует и регулирует систему, показывает, как пользоваться, и оставляет чистоту.' },
    ],
  },
  reviews: {
    h2: 'Своими словами: что изменило стекло в доме наших клиентов?',
    note: 'Черновик: примерные отзывы. Перед запуском их заменят настоящие отзывы компании из Google.',
    stars: '5 из 5 звёзд',
    items: [
      { text: 'После остекления пользуемся балконом и зимой. Мастер, который делал замер, сам и смонтировал, всё аккуратно.', name: 'Айше К.', service: 'Складное остекление · Бейликдюзю' },
      { text: 'Заменили два запотевших стеклопакета, не снимая рамы. Цену назвали сразу, без доплат.', name: 'Мурат Д.', service: 'Замена стеклопакетов · Эсеньюрт' },
      { text: 'Сделали душевую по размеру. Приехали вовремя и после монтажа всё убрали.', name: 'Элиф С.', service: 'Душевая кабина · Авджылар' },
    ],
  },
  faq: {
    eyebrow: 'Вопросы и ответы', h2: 'Прежде чем решить',
    lead: 'Не нашли ответа на свой вопрос? Напишите нам — ответим в тот же день.',
    ask: 'Задать вопрос', askMsg: 'Здравствуйте, у меня вопрос.',
    items: [
      { q: 'Протекает ли складное остекление балкона?', a: 'Складное остекление, сделанное по точному замеру и с качественными уплотнителями, не пропускает воду при обычном дожде. В нижней направляющей есть дренажные каналы, которые выводят воду наружу. При очень сильном косом дожде у края направляющей может просочиться немного воды; ежегодная проверка уплотнителей в основном это предотвращает.' },
      { q: 'Что такое стеклопакет (ısıcam)?', a: 'Стеклопакет — это два (или три) стекла, соединённые по краям через дистанционную рамку и герметик. Слой сухого воздуха или газа между стёклами снижает теплопотери и шум и не даёт стеклу запотевать изнутри.' },
      { q: 'Чем отличаются складная, раздвижная и гильотинная системы?', a: 'В складной системе створки открываются и собираются у одного края, балкон открывается полностью. В раздвижной створки скользят по направляющим друг за друга: часть проёма всегда закрыта, зато пользоваться удобно. В гильотинной стекло движется вертикально и фиксируется на нужной высоте. Выбор зависит от балкона, ваших привычек и бюджета.' },
      { q: 'От чего зависит цена за м²?', a: 'Главным образом от типа системы (складная, раздвижная, гильотина), вида и толщины стекла (закалённое, стеклопакет), цвета профиля, количества углов и этажа. На итог влияют и аксессуары — шторы, москитные сетки, замки. Точная цена — после замера.' },
      { q: 'Что такое закалённое стекло и можно ли его резать?', a: 'Закалённое стекло — безопасное стекло, которое после термообработки в 4–5 раз прочнее обычного. При разрушении оно рассыпается на мелкие тупые осколки. После закалки его нельзя резать или сверлить, поэтому все размеры утверждаются до обработки.' },
    ],
  },
  guide: {
    eyebrow: 'Гид по стеклу', h2: 'Полезно знать', soon: 'Скоро',
    items: [
      { cat: 'Остекление балконов', title: 'Складная или раздвижная? Какая система подойдёт вашему балкону?' },
      { cat: 'Стеклопакеты', title: 'Что такое стеклопакет и чем он отличается от обычного двойного стекла?' },
      { cat: 'Правила', title: 'Нужно ли согласие управляющей компании на остекление балкона?' },
      { cat: 'Душевые', title: 'Как мыть стекло душевой и избежать известкового налёта' },
    ],
  },
  contact: {
    eyebrow: 'Контакты', h2: 'Приедем на замер сегодня.',
    phone: 'Телефон', wa: 'WhatsApp', waText: 'Написать сообщение', waMsg: 'Здравствуйте, пишу с вашего сайта.', address: 'Адрес',
  },
};

export const dict: Record<Lang, Dict> = { tr, en, ar, ru };

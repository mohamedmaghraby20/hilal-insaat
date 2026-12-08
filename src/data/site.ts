/**
 * All business facts live here, so a change shows up on every page.
 *
 * DRAFT: values marked `// TODO owner` are placeholders until the owner
 * confirms them (see PLAN.md §8 in the main project folder).
 */

export const SITE_URL = 'https://mohamedmaghraby20.github.io'; // TODO owner: final domain (DigitalPlat). Preview runs on GitHub Pages under BASE.

export const business = {
  name: 'Marka Adı', // TODO owner: company / brand name (placeholder)
  legalName: 'Marka Adı', // TODO owner: legal company name
  tagline: 'Cam balkon, ısıcam ve duşakabin',
  region: 'İstanbul Avrupa Yakası',
  phones: [
    { display: '0536 022 46 34', tel: '+905360224634' }, // TODO owner: confirm
    { display: '0532 466 46 63', tel: '+905324664663' }, // TODO owner: confirm
  ],
  whatsapp: '905360224634', // TODO owner: confirm
  address: {
    street: 'Bağlarçeşme, 1118. Sk. No: 6', // TODO owner: confirm workshop/office address
    district: 'Esenyurt',
    city: 'İstanbul',
    postalCode: '', // TODO owner
    country: 'TR',
  },
  geo: null as null | { lat: number; lng: number }, // TODO owner: exact pin from his Maps listing
  mapsUrl: 'https://maps.app.goo.gl/q3rJe2qhMFH24X6J9', // TODO owner: his glass listing
  hours: {
    label: 'Her gün 08:30 – 21:30',
    // schema.org opening hours
    spec: [{ days: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'], opens: '08:30', closes: '21:30' }],
  },
  sameAs: [] as string[], // TODO owner: Google Maps, Instagram, Yandex links
};

export const waLink = (text?: string) =>
  `https://wa.me/${business.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

/** Districts he serves. TODO owner: confirm the list. */
export const districts = [
  'Esenyurt',
  'Beylikdüzü',
  'Avcılar',
  'Büyükçekmece',
  'Başakşehir',
  'Bahçeşehir',
  'Küçükçekmece',
  'Arnavutköy',
];

export type Service = {
  slug: string;
  name: string;
  short: string;
  icon: string;
  image: string;
  alt: string;
};

/** Services. TODO owner: keep only the ones he really does. */
export const services: Service[] = [
  {
    slug: 'cam-balkon',
    name: 'Cam balkon',
    short: 'Katlanır, sürme ve giyotin sistemler. Balkonunuzu dört mevsim kullanılan bir odaya çevirir.',
    icon: 'balcony',
    image: 'cam-balkon-cephe',
    alt: 'Apartman cephesinde camla kapatılmış balkonlar',
  },
  {
    slug: 'isicam',
    name: 'Isıcam ve pencere camı',
    short: 'Çift cam ısıcam değişimi, kırık ve buğulanmış cam yenileme, PVC pencere camı.',
    icon: 'window',
    image: 'pencere-isicam',
    alt: 'Beyaz çerçeveli çift camlı pencere',
  },
  {
    slug: 'dusakabin',
    name: 'Duşakabin',
    short: 'Ölçüye özel temperli cam duşakabin; şeffaf, buzlu veya füme cam seçenekleri.',
    icon: 'shower',
    image: 'dusakabin-mermer',
    alt: 'Mermer banyoda temperli cam duşakabin',
  },
  {
    slug: 'cam-balkon-tamiri',
    name: 'Cam balkon tamiri ve servis',
    short: 'Fitil, teker, kilit ve kol değişimi, ayar ve kırık cam yenileme. Her marka sisteme bakım.',
    icon: 'wrench',
    image: 'surme-cam-kapi',
    alt: 'Sürme cam kapı ve alüminyum ray detayı',
  },
  {
    slug: 'cam-korkuluk-cam-bolme',
    name: 'Cam korkuluk ve cam bölme',
    short: 'Merdiven, balkon ve teras için cam korkuluk; ofis ve mağaza için cam bölme duvar.',
    icon: 'railing',
    image: 'cam-korkuluk-merdiven',
    alt: 'Ahşap basamaklı merdivende cam korkuluk',
  },
];

/** Price tool systems. pricePerM2 stays null until the owner gives real prices. */
export const priceSystems = [
  { id: 'katlanir', name: 'Katlanır cam balkon', pricePerM2: null as null | [number, number] },
  { id: 'surme', name: 'Sürme cam balkon', pricePerM2: null as null | [number, number] },
  { id: 'giyotin', name: 'Giyotin cam balkon', pricePerM2: null as null | [number, number] },
  { id: 'isicam', name: 'Isıcamlı cam balkon', pricePerM2: null as null | [number, number] },
];

export type Faq = { q: string; a: string; tags: string[] };

/**
 * Questions people really search (Google autocomplete research, Dec 2026).
 * Short, factual answers: Google and AI assistants quote this kind of text.
 * Answers that state company policy are marked TODO owner.
 */
export const faqs: Faq[] = [
  {
    q: 'Katlanır cam balkon su alır mı?',
    a: 'Doğru ölçü alınıp kaliteli fitille monte edilen katlanır cam balkon normal yağmurda su almaz. Alt rayda suyu dışarı atan tahliye kanalları bulunur. Çok sert, rüzgârlı yağmurda ray kenarından az miktarda su sızabilir; fitillerin yılda bir kontrol edilmesi bunu büyük ölçüde önler.',
    tags: ['cam-balkon', 'home'],
  },
  {
    q: 'Isıcam nedir?',
    a: 'Isıcam, iki (veya üç) cam levhanın arasına alüminyum ya da plastik bir çıta konularak kenarlarından yalıtım malzemesiyle birleştirilmesiyle üretilen çift camdır. Camlar arasındaki kuru hava veya gaz katmanı ısı ve ses geçişini azaltır, camın iç yüzeyinde buğulanmayı önler.',
    tags: ['isicam', 'home'],
  },
  {
    q: 'Giyotin cam balkon nedir?',
    a: 'Giyotin cam balkonda camlar yatay değil, dikey yönde yukarı aşağı hareket eder. Elle veya motorla açılır; istenen yükseklikte sabitlenebilir. Açıldığında camlar alt bölümde üst üste toplanır, balkonun görüşü kapanmaz.',
    tags: ['cam-balkon'],
  },
  {
    q: 'Katlanır, sürme ve giyotin cam balkon arasındaki fark nedir?',
    a: 'Katlanır sistemde camlar açılıp bir kenarda toplanır, balkon tamamen açılabilir. Sürme sistemde camlar raylar üzerinde birbirinin önüne kayar; her zaman bir kısmı kapalı kalır ama kullanımı pratiktir. Giyotin sistemde camlar dikey açılır ve istenen yükseklikte durur. Seçim balkonun ölçüsüne, kullanım alışkanlığınıza ve bütçenize göre yapılır.',
    tags: ['cam-balkon', 'home'],
  },
  {
    q: 'Cam balkon m² fiyatı neye göre değişir?',
    a: 'Fiyatı en çok sistem tipi (katlanır, sürme, giyotin), cam türü ve kalınlığı (temperli, ısıcam), profil rengi, balkonun köşe sayısı ve kat yüksekliği belirler. Perde, sineklik ve kilit gibi aksesuarlar da toplamı etkiler. Kesin fiyat ölçü alındıktan sonra verilir.',
    tags: ['fiyat', 'cam-balkon', 'home'],
  },
  {
    q: 'Temperli cam nedir, kesilebilir mi?',
    a: 'Temperli cam, ısıl işlemle normal cama göre 4–5 kat daha dayanıklı hâle getirilmiş güvenlik camıdır. Kırıldığında keskin parçalar yerine küçük, künt parçalara ayrılır. Temperleme işleminden sonra kesilemez ve delinemez; bu yüzden tüm ölçüler işlemden önce kesinleştirilir.',
    tags: ['dusakabin', 'cam-korkuluk-cam-bolme', 'home'],
  },
  {
    q: 'Cam balkon yaptırmak için yönetim izni gerekir mi?',
    a: 'Cam balkon binanın dış görünüşünü etkilediği için apartman veya site yönetim planına göre kat maliklerinin onayı gerekebilir. Montajdan önce yönetiminize danışmanızı, mümkünse binada aynı renk ve sistemi kullanmanızı öneririz.',
    tags: ['cam-balkon'],
  },
  {
    q: 'Buğulanan ısıcam tamir edilir mi?',
    a: 'Camların arasında buğu veya su damlası görülüyorsa ısıcamın yalıtımı bozulmuştur ve içi temizlenemez. Çözüm, çerçeve değiştirilmeden yalnızca ısıcam ünitesinin yenilenmesidir. Aynı ölçüde yeni ısıcam üretilip mevcut pencereye takılır.',
    tags: ['isicam'],
  },
  {
    q: 'Cam balkon fitili ne zaman değiştirilmeli?',
    a: 'Fitiller güneş ve soğukla zamanla sertleşir. Camlar arasından rüzgâr sesi geliyorsa, yağmurda su sızıyorsa veya fitil yerinden çıkıyorsa değişim zamanı gelmiştir. Fitil değişimi camlar sökülmeden, genellikle aynı gün yapılır.',
    tags: ['cam-balkon-tamiri'],
  },
  {
    q: 'Keşif ücretli mi?',
    a: 'Ölçü ve keşif için evinize geliyoruz. Ücret ve randevu bilgisi için bizi arayın veya WhatsApp’tan yazın.', // TODO owner: free survey or not?
    tags: ['home', 'fiyat'],
  },
  {
    q: 'Hangi bölgelere hizmet veriyorsunuz?',
    a: `İstanbul Avrupa yakasında ${districts.slice(0, -1).join(', ')} ve ${districts.at(-1)} başta olmak üzere çevre ilçelerde ölçü, montaj ve servis hizmeti veriyoruz.`,
    tags: ['home'],
  },
];

export const faqsFor = (tag: string) => faqs.filter((f) => f.tags.includes(tag));

export const nav = [
  { href: '/cam-balkon/', label: 'Cam Balkon' },
  { href: '/isicam/', label: 'Isıcam' },
  { href: '/dusakabin/', label: 'Duşakabin' },
  { href: '/cam-korkuluk-cam-bolme/', label: 'Korkuluk' },
  { href: '/cam-balkon-tamiri/', label: 'Tamir' },
  { href: '/cam-balkon-fiyatlari/', label: 'Fiyatlar' },
  { href: '/iletisim/', label: 'İletişim' },
];

/*
 * ---------------------------------------------------------------------------
 * PLACEHOLDER CONTENT (draft only). Every value below is a stand-in so the
 * design can be judged full. Pages render these with the dashed `.ph` marker.
 * Replace each with the owner's real figures, prices, reviews and projects
 * before launch, or delete the item.
 * ---------------------------------------------------------------------------
 */

/** Hero numbers. TODO owner: real years in business and number of jobs. */
export const stats = [
  { value: '15 yıl', label: 'sahada tecrübe', placeholder: true },
  { value: '1.200+', label: 'tamamlanan montaj', placeholder: true },
  { value: '7 / 7', label: '08:30 – 21:30 açık', placeholder: false },
];

/** "Starting from" prices shown on the home page. TODO owner: real m² prices. */
export const startingPrices = [
  { name: 'Katlanır', from: '5.500 ₺', placeholder: true },
  { name: 'Sürme', from: '4.500 ₺', placeholder: true },
  { name: 'Giyotin', from: '9.500 ₺', placeholder: true },
];

/**
 * SAMPLE reviews, not real customers. TODO owner: replace with real Google
 * reviews (with permission) or remove. Never publish these as genuine.
 */
export const sampleReviews = [
  {
    text: 'Balkonu kapattırdıktan sonra kışın da kullanır olduk. Ölçüye gelen usta montajı da yaptı, iş temiz bitti.',
    name: 'Ayşe K.',
    service: 'Katlanır cam balkon · Beylikdüzü',
  },
  {
    text: 'Buğulanan iki ısıcamı çerçeveyi sökmeden değiştirdiler. Fiyatı baştan net söylediler, sonradan ekleme olmadı.',
    name: 'Murat D.',
    service: 'Isıcam değişimi · Esenyurt',
  },
  {
    text: 'Banyoya ölçüye özel duşakabin yapıldı. Randevu saatine geldiler, montajdan sonra her yeri temizlediler.',
    name: 'Elif S.',
    service: 'Duşakabin · Avcılar',
  },
];

/** SAMPLE projects for the slider. TODO owner: his own jobs and photos. */
export const projects = [
  { image: 'cam-balkon-cephe', alt: 'Apartman cephesinde cam balkonlar', place: 'Esenyurt · Katlanır sistem', title: 'Apartman cephesi, 6 balkon' },
  { image: 'kis-bahcesi-teras', alt: 'Kış bahçesi teras', place: 'Beylikdüzü · Sürme sistem', title: 'Bahçe katı kış bahçesi' },
  { image: 'balkon-korkuluk-bitki', alt: 'Bitkili balkonda cam korkuluk', place: 'Avcılar · Cam korkuluk', title: 'Teras korkuluğu' },
  { image: 'cam-bolme-ofis', alt: 'Ofiste cam bölme', place: 'Başakşehir · Cam bölme', title: 'Ofis toplantı odası' },
  { image: 'dusakabin-mermer', alt: 'Mermer banyoda duşakabin', place: 'Bahçeşehir · Duşakabin', title: 'Mermer banyo, profilsiz cam' },
  { image: 'cam-balkon-blok', alt: 'Apartman bloğunda cam balkonlar', place: 'Büyükçekmece · Isıcamlı sistem', title: 'Site bloğu, 12 daire' },
];

/** Cam Rehberi (blog) topics. Posts are not written yet. */
export const guidePosts = [
  { image: 'cam-balkon-daire', cat: 'Cam balkon', title: 'Katlanır mı, sürme mi? Balkonunuza hangi sistem uyar?' },
  { image: 'pencere-isicam', cat: 'Isıcam', title: 'Isıcam nedir, normal çift camdan farkı ne?' },
  { image: 'cam-balkon-cephe', cat: 'Mevzuat', title: 'Cam balkon için yönetim izni gerekir mi?' },
  { image: 'dusakabin-mermer', cat: 'Duşakabin', title: 'Duşakabin camı nasıl temizlenir, kireç nasıl önlenir?' },
];

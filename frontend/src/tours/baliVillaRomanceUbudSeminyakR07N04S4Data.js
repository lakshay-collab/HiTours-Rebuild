// Bali Villa Romance: Ubud and Seminyak: 4 nights, priced live from the supplier data (see backend/bali10_live.py).
// Source package id bali-villa-romance-r07-04-4s from the Bali_Book_and_Go supplier import.
const stored = (url) => `${process.env.REACT_APP_BACKEND_URL}/api/media?u=${encodeURIComponent(url)}`;
const img = (p) => stored(`https://media1.thrillophilia.com/filestore/${p}?w=1400&dpr=1`);
const DAY_MARK = '__day__';

const P = {
  i_A035: "/bali-media/activities/full-day-handara-gate-bedugul-and-tanah-lot-temple-tour/1.jpg",
  i_A084: "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/1.jpg",
};

const heroGallery = ["/bali-media/activities/full-day-handara-gate-bedugul-and-tanah-lot-temple-tour/2.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg", "/bali-media/destinations/ubud/4.jpg", "/bali-media/destinations/seminyak/1.jpg", "/bali-media/destinations/ubud/9.jpg"];
const cardImages = ["/bali-media/activities/full-day-handara-gate-bedugul-and-tanah-lot-temple-tour/2.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg", "/bali-media/destinations/ubud/4.jpg"];

const stops = [
  {
    letter: "A", name: "Ubud", dayLabel: "Day 1 to 3",
    images: [P.i_A084],
    dayImages: { 1: ["/bali-media/tickets/tegenungan-waterfall/2.jpg", "/bali-media/hotels/alam-puisi-villa/2.jpg", "/bali-media/hotels/alam-puisi-villa/1.jpg"], 2: ["/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/3.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/1.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg"], 3: ["/bali-media/hotels/aldeoz-grand-kancana-villa/2.jpg", "/bali-media/hotels/aldeoz-grand-kancana-villa/1.webp", "/bali-media/destinations/seminyak/6.jpg"] },
    bullets: [
      "__day__Day 1 · Arrival in Ubud",
      "transfer::Private transfer to your Ubud hotel",
      "__day__Day 2 · Kintamani, Ubud & Desa Swing",
      "Breakfast at the hotel",
      "activity::Kintamani, Ubud and the Bali Swing",
    ],
    accommodation: {
      name: "Alam Puisi villa or similar",
      description: "2 nights · Breakfast · 1 Bedroom Pool Villa · 4★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/alam-puisi-villa/2.jpg", "/bali-media/hotels/alam-puisi-villa/1.jpg"],
      similar: [],
    },
    activities: [
      { name: "Kintamani, Ubud and the Bali Swing", day: 2, includes: ["Visits to a batik factory, and the Celuk and Mas craft villages", "A coffee plantation visit", "Mount Batur views from the Kintamani viewpoint", "One single swing at Desa Swing", "Sightseeing at Ubud Art Market and Ubud Palace"], optional: false, image: P.i_A084, description: "A full day through central Bali: craft villages, a coffee plantation, the Kintamani viewpoint over Mount Batur, one single swing at Desa Swing, and Ubud Art Market and Palace." },
    ],
    program: { name: "Ubud", description: "2 nights in Ubud with Kintamani, Ubud and the Bali Swing.", image: P.i_A084 },
  },
  {
    letter: "B", name: "Seminyak", dayLabel: "Day 3 to 5",
    images: [P.i_A035],
    dayImages: { 3: ["/bali-media/destinations/seminyak/8.jpg", "/bali-media/hotels/impiana-villa/2.jpg", "/bali-media/destinations/seminyak/10.jpg"], 4: ["/bali-media/activities/full-day-handara-gate-bedugul-and-tanah-lot-temple-tour/3.jpg", "/bali-media/activities/full-day-handara-gate-bedugul-and-tanah-lot-temple-tour/1.jpg", "/bali-media/activities/full-day-handara-gate-bedugul-and-tanah-lot-temple-tour/2.jpg"], 5: ["/bali-media/destinations/seminyak/7.jpg", "/bali-media/destinations/seminyak/2.jpg", "/bali-media/hotels/impiana-villa/1.jpg"] },
    bullets: [
      "__day__Day 3 · Ubud to Seminyak",
      "Breakfast at the hotel",
      "transfer::Private transfer to your Seminyak hotel",
      "__day__Day 4 · Handara Gate, Bedugul & Tanah Lot tour",
      "Breakfast at the hotel",
      "activity::Handara Gate, Bedugul and Tanah Lot",
      "__day__Day 5 · Departure from Bali",
      "Breakfast at the hotel",
      "transfer::Private transfer to Denpasar Airport",
    ],
    accommodation: {
      name: "Aldeoz Grand Kancana Villa or similar",
      description: "2 nights · Breakfast · 1 Bedroom Pool Villa · 4★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/aldeoz-grand-kancana-villa/2.jpg", "/bali-media/hotels/aldeoz-grand-kancana-villa/1.webp"],
      similar: [],
    },
    activities: [
      { name: "Handara Gate, Bedugul and Tanah Lot", day: 4, includes: ["Sightseeing at Handara Gate and Ulun Danu Beratan Temple in Bedugul", "Sightseeing at Tanah Lot Temple"], optional: false, image: P.i_A035, description: "A full day from the highlands to the coast. The iconic Handara Gate for photos, Ulun Danu Beratan Temple on its lake in Bedugul, then Tanah Lot Temple on its rocky outcrop for the sunset." },
    ],
    program: { name: "Seminyak", description: "2 nights in Seminyak with Handara Gate, Bedugul and Tanah Lot.", image: P.i_A035 },
  },
];

const detail = {
  slug: "bali-villa-romance-r07-04-4s",
  ctaHref: '/l/bali/enquiry/passengers/',
  cta: 'Design Your Escape',
  sub: 'Your travel plan, no obligation and tailor made',
  banner: 'Worry free planning: flexible rebooking and cancellation options on your land programme.',
  title: "Bali Villa Romance: Ubud and Seminyak",
  shortTitle: "Bali Villa Romance: Ubud and Seminyak",
  alt: "Bali Villa Romance: Ubud and Seminyak — Bali",
  days: "5 days / 4 nights",
  stations: "2 stops",
  transport: 'Private air conditioned car with driver for every transfer and sightseeing day',
  tag: "Honeymoon",
  tags: ['Honeymoon', 'Culture'],
  price: 28570,
  live: "bali-villa-romance-r07-04-4s",
  fixedDiscountPercent: 10,
  routeLabel: 'This holiday takes you to',
  routeCities: ["Ubud", "Seminyak"],
  stats: { days: 5, cities: 2, hotels: 2, activities: 2, transfers: 3, tickets: 0 },
  meals: ["Daily breakfast at your Ubud hotel", "Daily breakfast at your Seminyak hotel", "Other lunches and dinners are not included, so you can try Bali's caf\u00e9s and warungs"],
  vehicles: [[2, 'Toyota Avanza or Daihatsu Xenia'], [5, 'Toyota Innova Reborn'], [10, 'Toyota Hiace']],
  transferDetails: [
    { day: 1, title: "Private transfer to your Ubud hotel", from: "Denpasar Airport", to: "Ubud Hotel", note: "Meet and greet at arrivals" },
    { day: 3, title: "Private transfer to your Seminyak hotel", from: "Ubud Hotel", to: "Seminyak Hotel", note: "Door to door, hotel to hotel" },
    { day: 5, title: "Private transfer to Denpasar Airport", from: "Seminyak Hotel", to: "Denpasar Airport", note: "Pick-up timed to your flight" },
  ],
  mealsByDay: [
    { day: 2, text: "Breakfast at your Ubud hotel" },
    { day: 3, text: "Breakfast at your Seminyak hotel" },
    { day: 4, text: "Breakfast at your Seminyak hotel" },
    { day: 5, text: "Breakfast at your Seminyak hotel" },
  ],
  mealsNote: 'Lunches and dinners other than any stated above are not included, so you can try Bali\'s cafés and warungs at your own pace.',
  gallery: heroGallery,
  services: [
    ["2 hotels", 'Accommodation'],
    ["2 experiences", 'Activities'],
    ["3 transfers", 'Transport'],
    ["4 meals", 'Meals'],
    ['24/7 support', '24/7 Support'],
    ['Customisation', 'Customise', 'Expert customisation'],
  ],
  expert: {
    name: 'Ananya', image: '/team/asia-2.webp', role: 'Bali expert at Hi Tours', createdBy: 'Trip created by',
    quote: "The route threads together Ubud and Seminyak over 5 days, starting with 2 nights in Ubud. You'll get Kintamani, Ubud and the Bali Swing and Handara Gate, Bedugul and Tanah Lot, plus the kind of 4-star stays that make the longer days feel easy.",
    quoteMore: "The single swing at Desa Swing moves fast, so hand your camera to your driver before you get on if you want a photo.",
    more: 'Read more', less: 'Read less',
  },
};

const route = { stops };
const notIncluded = "Not included: international flights; Bali visa on arrival and tourist levy; lunches and dinners other than any stated; travel insurance; tips and personal expenses.";
const glance = {
  h2: 'Tour summary',
  short: "5 days in 2 parts: 2 nights in Ubud with Kintamani, Ubud and the Bali Swing, then 2 nights in Seminyak with Handara Gate, Bedugul and Tanah Lot.",
  readMore: 'Read more', readLess: 'Read less', hide: 'Hide tour summary',
  intro: "Included: 2 nights in Alam Puisi villa (1 Bedroom Pool Villa); 2 nights in Aldeoz Grand Kancana Villa (1 Bedroom Pool Villa) with daily breakfast; all listed activities and entrance tickets; all transfers by private car.",
  intro2: notIncluded,
  accommodationHeading: 'Hotel', highlightsHeading: 'Key highlights', dayHeading: 'Day', routeHeading: 'Route',
  days: [
    { title: "Day 1: Arrival in Ubud", text: "Denpasar Airport → Ubud", hotel: "Alam Puisi villa or similar", highlights: ["Airport transfer", "Evening at leisure"] },
    { title: "Day 2: Kintamani, Ubud & Desa Swing", text: "Ubud → Kintamani → Ubud", hotel: "Alam Puisi villa or similar", highlights: ["Breakfast", "Kintamani, Ubud and the Bali Swing"] },
    { title: "Day 3: Ubud to Seminyak", text: "Ubud → Seminyak", hotel: "Alam Puisi villa or similar", highlights: ["Breakfast", "Transfer to Seminyak", "Evening at leisure"] },
    { title: "Day 4: Handara Gate, Bedugul & Tanah Lot tour", text: "Seminyak → Tanah Lot → Seminyak", hotel: "Aldeoz Grand Kancana Villa or similar", highlights: ["Breakfast", "Handara Gate, Bedugul and Tanah Lot"] },
    { title: "Day 5: Departure from Bali", text: "Seminyak → Denpasar Airport", hotel: "No overnight stay", highlights: ["Breakfast", "Airport transfer"] },
  ],
  outro: notIncluded,
};

const crumbs = [
  { label: 'Destinations', href: '/#destinations' },
  { label: 'Asia', href: '/asia' },
  { label: 'Bali', href: '/asia/bali' },
  { label: detail.title },
];

export const baliVillaRomanceUbudSeminyakR07N04S4BySlug = { [detail.slug]: { detail, route, glance, crumbs } };

export const baliVillaRomanceUbudSeminyakR07N04S4Product = {
  slug: "book/bali-villa-romance-r07-04-4s", liveKey: "bali-villa-romance-r07-04-4s", places: ["Ubud", "Seminyak"], href: "/asia/book/bali-villa-romance-r07-04-4s",
  tag: detail.tag, styles: detail.tags, title: detail.title, alt: detail.alt,
  days: 5, stops: 2, hotels: 2, cities: 2, activities: 2, transfers: 3, meals: 4,
  price: 28570, noSale: true, fixedDiscountPercent: 10, images: cardImages, stars: [4],
};
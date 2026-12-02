// Bali Gili Escape: Seminyak, Gili and Seminyak: 5 nights, priced live from the supplier data (see backend/bali10_live.py).
// Source package id bali-gili-escape-r11-05-4s from the Bali_Book_and_Go supplier import.
const stored = (url) => `${process.env.REACT_APP_BACKEND_URL}/api/media?u=${encodeURIComponent(url)}`;
const img = (p) => stored(`https://media1.thrillophilia.com/filestore/${p}?w=1400&dpr=1`);
const DAY_MARK = '__day__';

const P = {
  i_A084: "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg",
};

const heroGallery = ["/bali-media/hotels/impiana-villa/1.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/3.jpg", "/bali-media/hotels/ombak-sunset/2.jpg", "/bali-media/destinations/seminyak/3.jpg", "/bali-media/destinations/seminyak/1.jpg"];
const cardImages = ["/bali-media/hotels/impiana-villa/1.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/3.jpg", "/bali-media/hotels/ombak-sunset/2.jpg"];

const stops = [
  {
    letter: "A", name: "Seminyak", dayLabel: "Day 1 to 3",
    images: [P.i_A084],
    dayImages: { 1: ["/bali-media/hotels/aldeoz-grand-kancana-villa/1.webp", "/bali-media/hotels/aldeoz-grand-kancana-villa/2.jpg", "/bali-media/hotels/impiana-villa/1.jpg"], 2: ["/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/3.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/1.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg"], 3: ["/bali-media/hotels/aston-sunset-gili/2.jpg", "/bali-media/hotels/aston-sunset-gili/1.jpg", "/bali-media/destinations/gili/4.jpg"] },
    bullets: [
      "__day__Day 1 · Arrival in Seminyak",
      "transfer::Private transfer to your Seminyak hotel",
      "__day__Day 2 · Kintamani, Ubud & Desa Swing",
      "Breakfast at the hotel",
      "activity::Kintamani, Ubud and the Bali Swing",
    ],
    accommodation: {
      name: "Aldeoz Grand Kancana Villa or similar",
      description: "2 nights · Breakfast · 1 Bedroom Pool Villa · 4★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/aldeoz-grand-kancana-villa/2.jpg", "/bali-media/hotels/aldeoz-grand-kancana-villa/1.webp"],
      similar: [],
    },
    activities: [
      { name: "Kintamani, Ubud and the Bali Swing", day: 2, includes: ["Visits to a batik factory, and the Celuk and Mas craft villages", "A coffee plantation visit", "Mount Batur views from the Kintamani viewpoint", "One single swing at Desa Swing", "Sightseeing at Ubud Art Market and Ubud Palace"], optional: false, image: P.i_A084, description: "A full day through central Bali: craft villages, a coffee plantation, the Kintamani viewpoint over Mount Batur, one single swing at Desa Swing, and Ubud Art Market and Palace." },
    ],
    program: { name: "Seminyak", description: "2 nights in Seminyak with Kintamani, Ubud and the Bali Swing.", image: P.i_A084 },
  },
  {
    letter: "B", name: "Gili", dayLabel: "Day 3 to 5",
    images: [],
    dayImages: { 3: ["/bali-media/destinations/gili/12.jpg", "/bali-media/destinations/gili/2.jpg", "/bali-media/destinations/gili/7.jpg"], 4: ["/bali-media/destinations/gili/11.jpg", "/bali-media/destinations/gili/8.jpg", "/bali-media/hotels/jambuluwuk-oceano-gili-trawangan-resort/1.jpg"], 5: ["/bali-media/destinations/seminyak/3.jpg", "/bali-media/destinations/seminyak/1.jpg", "/bali-media/destinations/seminyak/9.jpg"] },
    bullets: [
      "__day__Day 3 · Seminyak to Gili",
      "Breakfast at the hotel",
      "transfer::Speedboat and road transfer to your Gili Trawangan hotel",
      "__day__Day 4 · Day at leisure",
      "Breakfast at the hotel",
    ],
    accommodation: {
      name: "Aston Sunset Gili or similar",
      description: "2 nights · Breakfast · Deluxe Garden View · 4★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/aston-sunset-gili/2.jpg", "/bali-media/hotels/aston-sunset-gili/1.jpg"],
      similar: [{ name: "Ombak Sunset", stars: 4, room: "Deluxe Terrace", image: "/bali-media/hotels/ombak-sunset/1.jpg" }],
    },
    activities: [
    ],
    program: { name: "Gili", description: "2 nights in Gili, with hotel-based leisure time.", image: undefined },
  },
  {
    letter: "C", name: "Seminyak", dayLabel: "Day 5 to 6",
    images: [],
    dayImages: { 5: ["/bali-media/destinations/seminyak/5.jpg", "/bali-media/destinations/seminyak/4.jpg", "/bali-media/destinations/seminyak/6.jpg"], 6: ["/bali-media/destinations/seminyak/8.jpg", "/bali-media/hotels/impiana-villa/2.jpg", "/bali-media/destinations/seminyak/10.jpg"] },
    bullets: [
      "__day__Day 5 · Gili to Seminyak",
      "Breakfast at the hotel",
      "transfer::Speedboat and road transfer to your Seminyak hotel",
      "__day__Day 6 · Departure from Bali",
      "Breakfast at the hotel",
      "transfer::Private transfer to Denpasar Airport",
    ],
    accommodation: {
      name: "Aldeoz Grand Kancana Villa or similar",
      description: "1 nights · Breakfast · 1 Bedroom Pool Villa · 4★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/aldeoz-grand-kancana-villa/2.jpg", "/bali-media/hotels/aldeoz-grand-kancana-villa/1.webp"],
      similar: [],
    },
    activities: [
    ],
    program: { name: "Seminyak", description: "1 night in Seminyak, with hotel-based leisure time.", image: undefined },
  },
];

const detail = {
  slug: "bali-gili-escape-r11-05-4s",
  ctaHref: '/l/bali/enquiry/passengers/',
  cta: 'Design Your Escape',
  sub: 'Your travel plan, no obligation and tailor made',
  banner: 'Worry free planning: flexible rebooking and cancellation options on your land programme.',
  title: "Bali Gili Escape: Seminyak, Gili and Seminyak",
  shortTitle: "Bali Gili Escape: Seminyak, Gili and Seminyak",
  alt: "Bali Gili Escape: Seminyak, Gili and Seminyak — Bali",
  days: "6 days / 5 nights",
  stations: "3 stops",
  transport: 'Private air conditioned car with driver for every transfer and sightseeing day',
  tag: "Honeymoon",
  tags: ['Honeymoon', 'Culture'],
  price: 25540,
  live: "bali-gili-escape-r11-05-4s",
  fixedDiscountPercent: 10,
  routeLabel: 'This holiday takes you to',
  routeCities: ["Seminyak", "Gili", "Seminyak"],
  stats: { days: 6, cities: 3, hotels: 3, activities: 1, transfers: 4, tickets: 0 },
  meals: ["Daily breakfast at your Seminyak hotel", "Daily breakfast at your Gili hotel", "Daily breakfast at your Seminyak hotel", "Other lunches and dinners are not included, so you can try Bali's caf\u00e9s and warungs"],
  vehicles: [[2, 'Toyota Avanza or Daihatsu Xenia'], [5, 'Toyota Innova Reborn'], [10, 'Toyota Hiace']],
  transferDetails: [
    { day: 1, title: "Private transfer to your Seminyak hotel", from: "Denpasar Airport", to: "Seminyak Hotel", note: "Meet and greet at arrivals" },
    { day: 3, title: "Speedboat and road transfer to your Gili Trawangan hotel", from: "Seminyak hotel", to: "Gili Trawangan hotel", note: "Includes the mainland road journey and the boat crossing" },
    { day: 5, title: "Speedboat and road transfer to your Seminyak hotel", from: "Gili Trawangan hotel", to: "Seminyak hotel", note: "Includes the mainland road journey and the boat crossing" },
    { day: 6, title: "Private transfer to Denpasar Airport", from: "Seminyak Hotel", to: "Denpasar Airport", note: "Pick-up timed to your flight" },
  ],
  mealsByDay: [
    { day: 2, text: "Breakfast at your Seminyak hotel" },
    { day: 3, text: "Breakfast at your Gili hotel" },
    { day: 4, text: "Breakfast at your Gili hotel" },
    { day: 5, text: "Breakfast at your Seminyak hotel" },
    { day: 6, text: "Breakfast at your Seminyak hotel" },
  ],
  mealsNote: 'Lunches and dinners other than any stated above are not included, so you can try Bali\'s cafés and warungs at your own pace.',
  gallery: heroGallery,
  services: [
    ["3 hotels", 'Accommodation'],
    ["1 experiences", 'Activities'],
    ["4 transfers", 'Transport'],
    ["5 meals", 'Meals'],
    ['24/7 support', '24/7 Support'],
    ['Customisation', 'Customise', 'Expert customisation'],
  ],
  expert: {
    name: 'Ananya', image: '/team/asia-2.webp', role: 'Bali expert at Hi Tours', createdBy: 'Trip created by',
    quote: "A 3-stop Bali itinerary covering Seminyak, Gili and Seminyak, built around 2 nights in Seminyak before you move on. Expect Kintamani, Ubud and the Bali Swing along the way, with real downtime between the sightseeing days.",
    quoteMore: "The single swing at Desa Swing moves fast, so hand your camera to your driver before you get on if you want a photo.",
    more: 'Read more', less: 'Read less',
  },
};

const route = { stops };
const notIncluded = "Not included: international flights; Bali visa on arrival and tourist levy; lunches and dinners other than any stated; travel insurance; tips and personal expenses.";
const glance = {
  h2: 'Tour summary',
  short: "6 days in 3 parts: 2 nights in Seminyak with Kintamani, Ubud and the Bali Swing, then 2 nights in Gili, then 1 night in Seminyak.",
  readMore: 'Read more', readLess: 'Read less', hide: 'Hide tour summary',
  intro: "Included: 2 nights in Aldeoz Grand Kancana Villa (1 Bedroom Pool Villa); 2 nights in Aston Sunset Gili (Deluxe Garden View); 1 nights in Aldeoz Grand Kancana Villa (1 Bedroom Pool Villa) with daily breakfast; all listed activities and entrance tickets; all transfers by private car.",
  intro2: notIncluded,
  accommodationHeading: 'Hotel', highlightsHeading: 'Key highlights', dayHeading: 'Day', routeHeading: 'Route',
  days: [
    { title: "Day 1: Arrival in Seminyak", text: "Denpasar Airport → Seminyak", hotel: "Aldeoz Grand Kancana Villa or similar", highlights: ["Airport transfer", "Evening at leisure"] },
    { title: "Day 2: Kintamani, Ubud & Desa Swing", text: "Seminyak → Kintamani → Seminyak", hotel: "Aldeoz Grand Kancana Villa or similar", highlights: ["Breakfast", "Kintamani, Ubud and the Bali Swing"] },
    { title: "Day 3: Seminyak to Gili", text: "Seminyak → Gili Trawangan", hotel: "Aldeoz Grand Kancana Villa or similar", highlights: ["Breakfast", "Transfer to Gili", "Evening at leisure"] },
    { title: "Day 4: Day at leisure", text: "Gili", hotel: "Aston Sunset Gili or similar", highlights: ["Breakfast", "Day at leisure"] },
    { title: "Day 5: Gili to Seminyak", text: "Gili Trawangan → Seminyak", hotel: "Aston Sunset Gili or similar", highlights: ["Breakfast", "Transfer to Seminyak", "Evening at leisure"] },
    { title: "Day 6: Departure from Bali", text: "Seminyak → Denpasar Airport", hotel: "No overnight stay", highlights: ["Breakfast", "Airport transfer"] },
  ],
  outro: notIncluded,
};

const crumbs = [
  { label: 'Destinations', href: '/#destinations' },
  { label: 'Asia', href: '/asia' },
  { label: 'Bali', href: '/asia/bali' },
  { label: detail.title },
];

export const baliGiliEscapeSeminyakGiliSeminyakR11N05S4BySlug = { [detail.slug]: { detail, route, glance, crumbs } };

export const baliGiliEscapeSeminyakGiliSeminyakR11N05S4Product = {
  slug: "book/bali-gili-escape-r11-05-4s", liveKey: "bali-gili-escape-r11-05-4s", places: ["Seminyak", "Gili", "Seminyak"], href: "/asia/book/bali-gili-escape-r11-05-4s",
  tag: detail.tag, styles: detail.tags, title: detail.title, alt: detail.alt,
  days: 6, stops: 3, hotels: 3, cities: 3, activities: 1, transfers: 4, meals: 5,
  price: 25540, noSale: true, fixedDiscountPercent: 10, images: cardImages, stars: [4],
};
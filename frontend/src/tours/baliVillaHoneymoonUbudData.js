// Bali Villa Honeymoon: Ubud: 5 nights, priced live from the supplier data (see backend/bali10_live.py).
// Source package id bali-villa-honeymoon-r03-05-5s from the Bali_Book_and_Go supplier import.
const stored = (url) => `${process.env.REACT_APP_BACKEND_URL}/api/media?u=${encodeURIComponent(url)}`;
const img = (p) => stored(`https://media1.thrillophilia.com/filestore/${p}?w=1400&dpr=1`);
const DAY_MARK = '__day__';

const P = {
  i_A138: "/bali-media/activities/traditional-balinese-massage/3.jpg",
  i_T007: "/bali-media/tickets/besakih-temple/1.jpg",
  i_T019: "/bali-media/tickets/jatiluwih-rice-terrace/2.jpeg",
  i_T022: "/bali-media/tickets/kintamani/1.jpeg",
  i_T036: "/bali-media/tickets/taman-ayun-temple/2.jpeg",
  i_T042: "/bali-media/tickets/tegalalang-rice-terrace/1.jpeg",
  i_T049: "/bali-media/tickets/ubud-palace/2.jpg",
  i_T054: "/bali-media/tickets/penglipuran-village/2.jpeg",
};

const heroGallery = ["/bali-media/tickets/kintamani/2.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/2.jpg", "/bali-media/tickets/ubud-palace/1.jpeg", "/bali-media/activities/traditional-balinese-massage/1.jpg", "/bali-media/tickets/besakih-temple/2.jpg", "/bali-media/tickets/penglipuran-village/1.jpg", "/bali-media/tickets/jatiluwih-rice-terrace/1.jpg", "/bali-media/tickets/taman-ayun-temple/1.jpeg"];
const cardImages = ["/bali-media/tickets/kintamani/2.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/2.jpg", "/bali-media/tickets/ubud-palace/1.jpeg"];

const stops = [
  {
    letter: "A", name: "Ubud", dayLabel: "Day 1 to 6",
    images: [P.i_T022, P.i_T042, P.i_T049, P.i_A138, P.i_T007, P.i_T054, P.i_T019, P.i_T036],
    dayImages: { 1: ["/bali-media/destinations/ubud/1.jpg", "/bali-media/hotels/the-royal-pita-maha/2.jpg", "/bali-media/hotels/the-royal-pita-maha/1.jpg"], 2: ["/bali-media/tickets/kintamani/1.jpeg", "/bali-media/tickets/kintamani/2.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/1.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/2.jpg"], 3: ["/bali-media/activities/traditional-balinese-massage/1.jpg", "/bali-media/activities/traditional-balinese-massage/2.jpg", "/bali-media/activities/traditional-balinese-massage/3.jpg"], 4: ["/bali-media/tickets/besakih-temple/1.jpg", "/bali-media/tickets/besakih-temple/2.jpg", "/bali-media/tickets/penglipuran-village/2.jpeg", "/bali-media/tickets/penglipuran-village/1.jpg"], 5: ["/bali-media/tickets/jatiluwih-rice-terrace/2.jpeg", "/bali-media/tickets/jatiluwih-rice-terrace/1.jpg", "/bali-media/tickets/taman-ayun-temple/2.jpeg", "/bali-media/tickets/taman-ayun-temple/1.jpeg"], 6: ["/bali-media/destinations/ubud/4.jpg", "/bali-media/destinations/ubud/9.jpg", "/bali-media/destinations/ubud/3.jpg"] },
    bullets: [
      "__day__Day 1 · Arrival in Ubud",
      "transfer::Private transfer to your Ubud hotel",
      "__day__Day 2 · Kintamani, Tegalalang & Ubud Palace",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::Kintamani Viewpoint, entrance ticket included",
      "activity::Tegalalang Rice Terrace, entrance ticket included",
      "activity::Ubud Palace, entrance ticket included",
      "__day__Day 3 · Deluxe Balinese spa & leisure",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 6 hours",
      "activity::Traditional Balinese Massage",
      "__day__Day 4 · Besakih Temple & Penglipuran Village",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::Besakih Temple, entrance ticket included",
      "activity::Penglipuran Village, entrance ticket included",
      "__day__Day 5 · Jatiluwih rice terraces & Taman Ayun",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::Jatiluwih Rice Terrace, entrance ticket included",
      "activity::Taman Ayun Temple, entrance ticket included",
      "__day__Day 6 · Departure from Bali",
      "Breakfast at the hotel",
      "transfer::Private transfer to Denpasar Airport",
    ],
    accommodation: {
      name: "The Royal Pita Maha or similar",
      description: "5 nights · Breakfast · Deluxe Pool Villa · 5★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/the-royal-pita-maha/2.jpg", "/bali-media/hotels/the-royal-pita-maha/1.jpg"],
      similar: [],
    },
    activities: [
      { name: "Kintamani Viewpoint", day: 2, includes: ["Entrance to the Kintamani viewpoint", "Views over active Mount Batur and its volcanic landscape"], optional: false, image: P.i_T022, description: "A clifftop viewpoint over active Mount Batur and its volcanic landscape." },
      { name: "Tegalalang Rice Terrace", day: 2, includes: ["Entrance ticket to Tegalalang Rice Terrace", "Sightseeing across the stepped hillside terraces"], optional: false, image: P.i_T042, description: "Ubud's best-known rice terrace, its steep tiers cut into the hillside." },
      { name: "Ubud Palace", day: 2, includes: ["Entrance ticket to Ubud Palace (Puri Saren Agung)", "Sightseeing at the historic royal residence"], optional: false, image: P.i_T049, description: "Puri Saren Agung, the historic seat of the Ubud royal family, known for its Balinese architecture." },
      { name: "Traditional Balinese Massage", day: 3, includes: ["60-minute traditional Balinese full-body massage", "Deluxe spa setting"], optional: false, image: P.i_A138, description: "A relaxing hour of traditional Balinese massage, a good way to unwind between days of sightseeing." },
      { name: "Besakih Temple", day: 4, includes: ["Entrance ticket to Besakih Temple", "Sightseeing across Bali’s largest and holiest temple complex"], optional: false, image: P.i_T007, description: "Bali's largest and holiest temple complex, spread across the slopes of Mount Agung." },
      { name: "Penglipuran Village", day: 4, includes: ["Entrance ticket to Penglipuran Village", "Sightseeing through the traditional, car-free village lane"], optional: false, image: P.i_T054, description: "A traditional Balinese village known for its uniform architecture and car-free central lane." },
      { name: "Jatiluwih Rice Terrace", day: 5, includes: ["Entrance ticket to Jatiluwih Rice Terrace", "Sightseeing across the UNESCO-listed rice terraces"], optional: false, image: P.i_T019, description: "A UNESCO-listed expanse of stepped rice terraces in central Bali, among the most dramatic on the island." },
      { name: "Taman Ayun Temple", day: 5, includes: ["Entrance ticket to Taman Ayun Temple", "Sightseeing at the royal water temple and its moat"], optional: false, image: P.i_T036, description: "A royal water temple surrounded by a moat, once the family temple of the Mengwi kingdom." },
    ],
    program: { name: "Ubud", description: "5 nights in Ubud with Kintamani Viewpoint, Tegalalang Rice Terrace and Ubud Palace.", image: P.i_T022 },
  },
];

const detail = {
  slug: "bali-villa-honeymoon-r03-05-5s",
  ctaHref: '/l/bali/enquiry/passengers/',
  cta: 'Design Your Escape',
  sub: 'Your travel plan, no obligation and tailor made',
  banner: 'Worry free planning: flexible rebooking and cancellation options on your land programme.',
  title: "Bali Villa Honeymoon: Ubud",
  shortTitle: "Bali Villa Honeymoon: Ubud",
  alt: "Bali Villa Honeymoon: Ubud — Bali",
  days: "6 days / 5 nights",
  stations: "1 stop",
  transport: 'Private air conditioned car with driver for every transfer and sightseeing day',
  tag: "Honeymoon",
  tags: ['Honeymoon', 'Culture'],
  price: 114640,
  live: "bali-villa-honeymoon-r03-05-5s",
  fixedDiscountPercent: 10,
  routeLabel: 'This holiday takes you to',
  routeCities: ["Ubud"],
  stats: { days: 6, cities: 1, hotels: 1, activities: 8, transfers: 6, tickets: 7 },
  meals: ["Daily breakfast at your Ubud hotel", "Other lunches and dinners are not included, so you can try Bali's caf\u00e9s and warungs"],
  vehicles: [[2, 'Toyota Avanza or Daihatsu Xenia'], [5, 'Toyota Innova Reborn'], [10, 'Toyota Hiace']],
  transferDetails: [
    { day: 1, title: "Private transfer to your Ubud hotel", from: "Denpasar Airport", to: "Ubud Hotel", note: "Meet and greet at arrivals" },
    { day: 2, title: "Private car at your disposal for 12 hours", from: "Your Ubud hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 3, title: "Private car at your disposal for 6 hours", from: "Your Ubud hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 4, title: "Private car at your disposal for 12 hours", from: "Your Ubud hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 5, title: "Private car at your disposal for 12 hours", from: "Your Ubud hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 6, title: "Private transfer to Denpasar Airport", from: "Ubud Hotel", to: "Denpasar Airport", note: "Pick-up timed to your flight" },
  ],
  mealsByDay: [
    { day: 2, text: "Breakfast at your Ubud hotel" },
    { day: 3, text: "Breakfast at your Ubud hotel" },
    { day: 4, text: "Breakfast at your Ubud hotel" },
    { day: 5, text: "Breakfast at your Ubud hotel" },
    { day: 6, text: "Breakfast at your Ubud hotel" },
  ],
  mealsNote: 'Lunches and dinners other than any stated above are not included, so you can try Bali\'s cafés and warungs at your own pace.',
  gallery: heroGallery,
  services: [
    ["1 hotel", 'Accommodation'],
    ["8 experiences", 'Activities'],
    ["6 transfers", 'Transport'],
    ["5 meals", 'Meals'],
    ['24/7 support', '24/7 Support'],
    ['Customisation', 'Customise', 'Expert customisation'],
  ],
  expert: {
    name: 'Ananya', image: '/team/asia-2.webp', role: 'Bali expert at Hi Tours', createdBy: 'Trip created by',
    quote: "This Bali escape keeps you in one base, Ubud, for all 5 nights, so the days feel unhurried. The highlights are Kintamani Viewpoint and Tegalalang Rice Terrace, and there's still enough breathing room to actually enjoy Ubud.",
    quoteMore: "Mount Batur is often clearest in the early morning before clouds roll in later in the day.",
    more: 'Read more', less: 'Read less',
  },
};

const route = { stops };
const notIncluded = "Not included: international flights; Bali visa on arrival and tourist levy; lunches and dinners other than any stated; travel insurance; tips and personal expenses.";
const glance = {
  h2: 'Tour summary',
  short: "6 days in 1 part: 5 nights in Ubud with Kintamani Viewpoint and Tegalalang Rice Terrace.",
  readMore: 'Read more', readLess: 'Read less', hide: 'Hide tour summary',
  intro: "Included: 5 nights in The Royal Pita Maha (Deluxe Pool Villa) with daily breakfast; all listed activities and entrance tickets; all transfers by private car.",
  intro2: notIncluded,
  accommodationHeading: 'Hotel', highlightsHeading: 'Key highlights', dayHeading: 'Day', routeHeading: 'Route',
  days: [
    { title: "Day 1: Arrival in Ubud", text: "Denpasar Airport → Ubud", hotel: "The Royal Pita Maha or similar", highlights: ["Airport transfer", "Evening at leisure"] },
    { title: "Day 2: Kintamani, Tegalalang & Ubud Palace", text: "Ubud → Kintamani → Tegalalang → Ubud Palace → Ubud", hotel: "The Royal Pita Maha or similar", highlights: ["Breakfast", "Kintamani Viewpoint", "Tegalalang Rice Terrace", "Ubud Palace"] },
    { title: "Day 3: Deluxe Balinese spa & leisure", text: "Your Ubud → Sightseeing for the day, and back", hotel: "The Royal Pita Maha or similar", highlights: ["Breakfast", "Traditional Balinese Massage"] },
    { title: "Day 4: Besakih Temple & Penglipuran Village", text: "Ubud → Besakih → Penglipuran → Ubud", hotel: "The Royal Pita Maha or similar", highlights: ["Breakfast", "Besakih Temple", "Penglipuran Village"] },
    { title: "Day 5: Jatiluwih rice terraces & Taman Ayun", text: "Ubud → Jatiluwih → Taman Ayun → Ubud", hotel: "The Royal Pita Maha or similar", highlights: ["Breakfast", "Jatiluwih Rice Terrace", "Taman Ayun Temple"] },
    { title: "Day 6: Departure from Bali", text: "Ubud → Denpasar Airport", hotel: "No overnight stay", highlights: ["Breakfast", "Airport transfer"] },
  ],
  outro: notIncluded,
};

const crumbs = [
  { label: 'Destinations', href: '/#destinations' },
  { label: 'Asia', href: '/asia' },
  { label: 'Bali', href: '/asia/bali' },
  { label: detail.title },
];

export const baliVillaHoneymoonUbudBySlug = { [detail.slug]: { detail, route, glance, crumbs } };

export const baliVillaHoneymoonUbudProduct = {
  slug: "book/bali-villa-honeymoon-r03-05-5s", liveKey: "bali-villa-honeymoon-r03-05-5s", places: ["Ubud"], href: "/asia/book/bali-villa-honeymoon-r03-05-5s",
  tag: detail.tag, styles: detail.tags, title: detail.title, alt: detail.alt,
  days: 6, stops: 1, hotels: 1, cities: 1, activities: 8, transfers: 6, meals: 5,
  price: 114640, noSale: true, fixedDiscountPercent: 10, images: cardImages, stars: [5],
};
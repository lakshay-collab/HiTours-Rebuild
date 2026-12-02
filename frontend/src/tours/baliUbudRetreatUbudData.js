// Bali Ubud Retreat: 5 nights, priced live from the supplier data (see backend/bali10_live.py).
// Source package id bali-ubud-retreat-r03-05-4s from the Bali_Book_and_Go supplier import.
const stored = (url) => `${process.env.REACT_APP_BACKEND_URL}/api/media?u=${encodeURIComponent(url)}`;
const img = (p) => stored(`https://media1.thrillophilia.com/filestore/${p}?w=1400&dpr=1`);
const DAY_MARK = '__day__';

const P = {
  i_A084: "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/3.jpg",
  i_T007: "/bali-media/tickets/besakih-temple/2.jpg",
  i_T012: "/bali-media/tickets/goa-gajah/1.jpg",
  i_T018: "/bali-media/tickets/lempuyang-temple-heavens-gate/1.jpg",
  i_T043: "/bali-media/tickets/tegenungan-waterfall/1.jpeg",
  i_T045: "/bali-media/tickets/tirta-empul-temple/1.jpg",
  i_T046: "/bali-media/tickets/tirta-gangga/1.jpg",
  i_T054: "/bali-media/tickets/penglipuran-village/1.jpg",
};

const heroGallery = ["/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/1.jpg", "/bali-media/tickets/tirta-empul-temple/2.jpg", "/bali-media/tickets/goa-gajah/2.jpeg", "/bali-media/tickets/tegenungan-waterfall/2.jpg", "/bali-media/tickets/besakih-temple/1.jpg", "/bali-media/tickets/penglipuran-village/2.jpeg", "/bali-media/tickets/lempuyang-temple-heavens-gate/2.jpeg", "/bali-media/tickets/tirta-gangga/2.jpeg"];
const cardImages = ["/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/1.jpg", "/bali-media/tickets/tirta-empul-temple/2.jpg", "/bali-media/tickets/goa-gajah/2.jpeg"];

const stops = [
  {
    letter: "A", name: "Ubud", dayLabel: "Day 1 to 6",
    images: [P.i_A084, P.i_T045, P.i_T012, P.i_T043, P.i_T007, P.i_T054, P.i_T018, P.i_T046],
    dayImages: { 1: ["/bali-media/tickets/tegenungan-waterfall/1.jpeg", "/bali-media/hotels/alam-puisi-villa/2.jpg", "/bali-media/hotels/alam-puisi-villa/1.jpg"], 2: ["/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/3.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/1.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg"], 3: ["/bali-media/tickets/tirta-empul-temple/2.jpg", "/bali-media/tickets/tirta-empul-temple/1.jpg", "/bali-media/tickets/goa-gajah/2.jpeg", "/bali-media/tickets/goa-gajah/1.jpg"], 4: ["/bali-media/tickets/besakih-temple/1.jpg", "/bali-media/tickets/besakih-temple/2.jpg", "/bali-media/tickets/penglipuran-village/2.jpeg", "/bali-media/tickets/penglipuran-village/1.jpg"], 5: ["/bali-media/tickets/lempuyang-temple-heavens-gate/2.jpeg", "/bali-media/tickets/lempuyang-temple-heavens-gate/1.jpg", "/bali-media/tickets/tirta-gangga/2.jpeg", "/bali-media/tickets/tirta-gangga/1.jpg"], 6: ["/bali-media/destinations/ubud/6.jpg", "/bali-media/destinations/ubud/7.jpg", "/bali-media/tickets/tukad-cepung-waterfall/2.jpg"] },
    bullets: [
      "__day__Day 1 · Arrival in Ubud",
      "transfer::Private transfer to your Ubud hotel",
      "__day__Day 2 · Kintamani, Ubud & Desa Swing",
      "Breakfast at the hotel",
      "activity::Kintamani, Ubud and the Bali Swing",
      "__day__Day 3 · Tirta Empul, Goa Gajah & Tegenungan",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::Tirta Empul Temple, entrance ticket included",
      "activity::Goa Gajah (Elephant Cave), entrance ticket included",
      "activity::Tegenungan Waterfall, entrance ticket included",
      "__day__Day 4 · Besakih Temple & Penglipuran Village",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::Besakih Temple, entrance ticket included",
      "activity::Penglipuran Village, entrance ticket included",
      "__day__Day 5 · Gate of Heaven & Tirta Gangga",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::Lempuyang Temple (Heaven's Gate), entrance ticket included",
      "activity::Tirta Gangga, entrance ticket included",
      "__day__Day 6 · Departure from Bali",
      "Breakfast at the hotel",
      "transfer::Private transfer to Denpasar Airport",
    ],
    accommodation: {
      name: "Alam Puisi villa or similar",
      description: "5 nights · Breakfast · 1 Bedroom Pool Villa · 4★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/alam-puisi-villa/2.jpg", "/bali-media/hotels/alam-puisi-villa/1.jpg"],
      similar: [],
    },
    activities: [
      { name: "Kintamani, Ubud and the Bali Swing", day: 2, includes: ["Visits to a batik factory, and the Celuk and Mas craft villages", "A coffee plantation visit", "Mount Batur views from the Kintamani viewpoint", "One single swing at Desa Swing", "Sightseeing at Ubud Art Market and Ubud Palace"], optional: false, image: P.i_A084, description: "A full day through central Bali: craft villages, a coffee plantation, the Kintamani viewpoint over Mount Batur, one single swing at Desa Swing, and Ubud Art Market and Palace." },
      { name: "Tirta Empul Temple", day: 3, includes: ["Entrance ticket to Tirta Empul Temple", "Sightseeing at the holy spring temple"], optional: false, image: P.i_T045, description: "A holy spring temple where Balinese Hindus come to bathe in the purifying waters." },
      { name: "Goa Gajah (Elephant Cave)", day: 3, includes: ["Entrance ticket to Goa Gajah (Elephant Cave)", "Sightseeing at the ancient rock-cut sanctuary"], optional: false, image: P.i_T012, description: "An ancient rock-cut sanctuary near Ubud, its carved entrance said to resemble an elephant's face." },
      { name: "Tegenungan Waterfall", day: 3, includes: ["Entrance ticket to Tegenungan Waterfall", "Viewpoints from the top and bottom of the falls"], optional: false, image: P.i_T043, description: "A broad, accessible waterfall just outside Ubud, with viewpoints from the top and bottom." },
      { name: "Besakih Temple", day: 4, includes: ["Entrance ticket to Besakih Temple", "Sightseeing across Bali’s largest and holiest temple complex"], optional: false, image: P.i_T007, description: "Bali's largest and holiest temple complex, spread across the slopes of Mount Agung." },
      { name: "Penglipuran Village", day: 4, includes: ["Entrance ticket to Penglipuran Village", "Sightseeing through the traditional, car-free village lane"], optional: false, image: P.i_T054, description: "A traditional Balinese village known for its uniform architecture and car-free central lane." },
      { name: "Lempuyang Temple (Heaven's Gate)", day: 5, includes: ["Entrance ticket to Lempuyang Temple", "Sightseeing at the \"Gates of Heaven\" viewpoint"], optional: false, image: P.i_T018, description: "Bali's famous \"Gates of Heaven\", with Mount Agung framed between the split gateway on a clear day." },
      { name: "Tirta Gangga", day: 5, includes: ["Entrance ticket to Tirta Gangga", "Sightseeing across the former royal water palace"], optional: false, image: P.i_T046, description: "A former royal water palace with ornamental pools, stepping stones and fountains." },
    ],
    program: { name: "Ubud", description: "5 nights in Ubud with Kintamani, Ubud and the Bali Swing, Tirta Empul Temple and Goa Gajah (Elephant Cave).", image: P.i_A084 },
  },
];

const detail = {
  slug: "bali-ubud-retreat-r03-05-4s",
  ctaHref: '/l/bali/enquiry/passengers/',
  cta: 'Design Your Escape',
  sub: 'Your travel plan, no obligation and tailor made',
  banner: 'Worry free planning: flexible rebooking and cancellation options on your land programme.',
  title: "Bali Ubud Retreat",
  shortTitle: "Bali Ubud Retreat",
  alt: "Bali Ubud Retreat — Bali",
  days: "6 days / 5 nights",
  stations: "1 stop",
  transport: 'Private air conditioned car with driver for every transfer and sightseeing day',
  tag: "Honeymoon",
  tags: ['Honeymoon', 'Culture'],
  price: 38580,
  live: "bali-ubud-retreat-r03-05-4s",
  fixedDiscountPercent: 10,
  routeLabel: 'This holiday takes you to',
  routeCities: ["Ubud"],
  stats: { days: 6, cities: 1, hotels: 1, activities: 8, transfers: 5, tickets: 7 },
  meals: ["Daily breakfast at your Ubud hotel", "Other lunches and dinners are not included, so you can try Bali's caf\u00e9s and warungs"],
  vehicles: [[2, 'Toyota Avanza or Daihatsu Xenia'], [5, 'Toyota Innova Reborn'], [10, 'Toyota Hiace']],
  transferDetails: [
    { day: 1, title: "Private transfer to your Ubud hotel", from: "Denpasar Airport", to: "Ubud Hotel", note: "Meet and greet at arrivals" },
    { day: 3, title: "Private car at your disposal for 12 hours", from: "Your Ubud hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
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
    ["5 transfers", 'Transport'],
    ["5 meals", 'Meals'],
    ['24/7 support', '24/7 Support'],
    ['Customisation', 'Customise', 'Expert customisation'],
  ],
  expert: {
    name: 'Ananya', image: '/team/asia-2.webp', role: 'Bali expert at Hi Tours', createdBy: 'Trip created by',
    quote: "A 5-night stay in Ubud, 4-star throughout, with the sightseeing spaced out over the full trip. The highlights are Kintamani, Ubud and the Bali Swing and Tirta Empul Temple, and there's still enough breathing room to actually enjoy Ubud.",
    quoteMore: "The single swing at Desa Swing moves fast, so hand your camera to your driver before you get on if you want a photo.",
    more: 'Read more', less: 'Read less',
  },
};

const route = { stops };
const notIncluded = "Not included: international flights; Bali visa on arrival and tourist levy; lunches and dinners other than any stated; travel insurance; tips and personal expenses.";
const glance = {
  h2: 'Tour summary',
  short: "6 days in 1 part: 5 nights in Ubud with Kintamani, Ubud and the Bali Swing and Tirta Empul Temple.",
  readMore: 'Read more', readLess: 'Read less', hide: 'Hide tour summary',
  intro: "Included: 5 nights in Alam Puisi villa (1 Bedroom Pool Villa) with daily breakfast; all listed activities and entrance tickets; all transfers by private car.",
  intro2: notIncluded,
  accommodationHeading: 'Hotel', highlightsHeading: 'Key highlights', dayHeading: 'Day', routeHeading: 'Route',
  days: [
    { title: "Day 1: Arrival in Ubud", text: "Denpasar Airport → Ubud", hotel: "Alam Puisi villa or similar", highlights: ["Airport transfer", "Evening at leisure"] },
    { title: "Day 2: Kintamani, Ubud & Desa Swing", text: "Ubud → Kintamani → Ubud", hotel: "Alam Puisi villa or similar", highlights: ["Breakfast", "Kintamani, Ubud and the Bali Swing"] },
    { title: "Day 3: Tirta Empul, Goa Gajah & Tegenungan", text: "Ubud → Tirta Empul → Goa Gajah → Tegenungan → Ubud", hotel: "Alam Puisi villa or similar", highlights: ["Breakfast", "Tirta Empul Temple", "Goa Gajah (Elephant Cave)", "Tegenungan Waterfall"] },
    { title: "Day 4: Besakih Temple & Penglipuran Village", text: "Ubud → Besakih → Penglipuran → Ubud", hotel: "Alam Puisi villa or similar", highlights: ["Breakfast", "Besakih Temple", "Penglipuran Village"] },
    { title: "Day 5: Gate of Heaven & Tirta Gangga", text: "Ubud → Lempuyang → Tirta Gangga → Ubud", hotel: "Alam Puisi villa or similar", highlights: ["Breakfast", "Lempuyang Temple (Heaven's Gate)", "Tirta Gangga"] },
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

export const baliUbudRetreatUbudBySlug = { [detail.slug]: { detail, route, glance, crumbs } };

export const baliUbudRetreatUbudProduct = {
  slug: "book/bali-ubud-retreat-r03-05-4s", liveKey: "bali-ubud-retreat-r03-05-4s", places: ["Ubud"], href: "/asia/book/bali-ubud-retreat-r03-05-4s",
  tag: detail.tag, styles: detail.tags, title: detail.title, alt: detail.alt,
  days: 6, stops: 1, hotels: 1, cities: 1, activities: 8, transfers: 5, meals: 5,
  price: 38580, noSale: true, fixedDiscountPercent: 10, images: cardImages, stars: [4],
};
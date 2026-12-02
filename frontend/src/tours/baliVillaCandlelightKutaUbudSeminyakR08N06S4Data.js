// Bali Villa Candlelight: Kuta, Ubud and Seminyak: 6 nights, priced live from the supplier data (see backend/bali10_live.py).
// Source package id bali-villa-candlelight-r08-06-4s from the Bali_Book_and_Go supplier import.
const stored = (url) => `${process.env.REACT_APP_BACKEND_URL}/api/media?u=${encodeURIComponent(url)}`;
const img = (p) => stored(`https://media1.thrillophilia.com/filestore/${p}?w=1400&dpr=1`);
const DAY_MARK = '__day__';

const P = {
  i_A084: "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/1.jpg",
  i_A140: "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg",
  i_T012: "/bali-media/tickets/goa-gajah/2.jpeg",
  i_T043: "/bali-media/tickets/tegenungan-waterfall/2.jpg",
  i_T045: "/bali-media/tickets/tirta-empul-temple/2.jpg",
};

const heroGallery = ["/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg", "/bali-media/tickets/tirta-empul-temple/1.jpg", "/bali-media/tickets/goa-gajah/1.jpg", "/bali-media/tickets/tegenungan-waterfall/1.jpeg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg"];
const cardImages = ["/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg", "/bali-media/tickets/tirta-empul-temple/1.jpg", "/bali-media/tickets/goa-gajah/1.jpg"];

const stops = [
  {
    letter: "A", name: "Kuta", dayLabel: "Day 1 to 3",
    images: [P.i_A084],
    dayImages: { 1: ["/bali-media/tickets/legian-beach/2.jpg", "/bali-media/hotels/kuta-central-park/2.jpg", "/bali-media/hotels/kuta-central-park/1.jpg"], 2: ["/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/3.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/1.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg"], 3: ["/bali-media/hotels/alam-puisi-villa/2.jpg", "/bali-media/hotels/alam-puisi-villa/1.jpg", "/bali-media/tickets/tukad-cepung-waterfall/1.jpg"] },
    bullets: [
      "__day__Day 1 · Arrival in Kuta",
      "transfer::Private transfer to your Kuta hotel",
      "__day__Day 2 · Kintamani, Ubud & Desa Swing",
      "Breakfast at the hotel",
      "activity::Kintamani, Ubud and the Bali Swing",
    ],
    accommodation: {
      name: "Kuta Central Park or similar",
      description: "2 nights · Breakfast · Superior Room · 4★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/kuta-central-park/2.jpg", "/bali-media/hotels/kuta-central-park/1.jpg"],
      similar: [{ name: "Bliss Surfer Hotel", stars: 4, room: "Deluxe Room", image: "/bali-media/hotels/bliss-surfer/2.jpg" }, { name: "Golden Tulip Jineng Resort", stars: 4, room: "Deluxe City View", image: "/bali-media/hotels/golden-tulip-jineng-resort/1.jpg" }, { name: "Risata Resort and Spa", stars: 4, room: "Superior Room", image: "/bali-media/hotels/risata-resort-and-spa/2.jpg" }],
    },
    activities: [
      { name: "Kintamani, Ubud and the Bali Swing", day: 2, includes: ["Visits to a batik factory, and the Celuk and Mas craft villages", "A coffee plantation visit", "Mount Batur views from the Kintamani viewpoint", "One single swing at Desa Swing", "Sightseeing at Ubud Art Market and Ubud Palace"], optional: false, image: P.i_A084, description: "A full day through central Bali: craft villages, a coffee plantation, the Kintamani viewpoint over Mount Batur, one single swing at Desa Swing, and Ubud Art Market and Palace." },
    ],
    program: { name: "Kuta", description: "2 nights in Kuta with Kintamani, Ubud and the Bali Swing.", image: P.i_A084 },
  },
  {
    letter: "B", name: "Ubud", dayLabel: "Day 3 to 5",
    images: [P.i_T045, P.i_T012, P.i_T043],
    dayImages: { 3: ["/bali-media/destinations/ubud/10.jpg", "/bali-media/tickets/gunung-kawi-temple-sebatu/2.jpg", "/bali-media/destinations/ubud/2.jpg"], 4: ["/bali-media/tickets/tirta-empul-temple/2.jpg", "/bali-media/tickets/tirta-empul-temple/1.jpg", "/bali-media/tickets/goa-gajah/2.jpeg", "/bali-media/tickets/goa-gajah/1.jpg"], 5: ["/bali-media/hotels/aldeoz-grand-kancana-villa/2.jpg", "/bali-media/hotels/aldeoz-grand-kancana-villa/1.webp", "/bali-media/destinations/seminyak/2.jpg"] },
    bullets: [
      "__day__Day 3 · Kuta to Ubud",
      "Breakfast at the hotel",
      "transfer::Private transfer to your Ubud hotel",
      "__day__Day 4 · Tirta Empul, Goa Gajah & Tegenungan",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::Tirta Empul Temple, entrance ticket included",
      "activity::Goa Gajah (Elephant Cave), entrance ticket included",
      "activity::Tegenungan Waterfall, entrance ticket included",
    ],
    accommodation: {
      name: "Alam Puisi villa or similar",
      description: "2 nights · Breakfast · 1 Bedroom Pool Villa · 4★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/alam-puisi-villa/2.jpg", "/bali-media/hotels/alam-puisi-villa/1.jpg"],
      similar: [],
    },
    activities: [
      { name: "Tirta Empul Temple", day: 4, includes: ["Entrance ticket to Tirta Empul Temple", "Sightseeing at the holy spring temple"], optional: false, image: P.i_T045, description: "A holy spring temple where Balinese Hindus come to bathe in the purifying waters." },
      { name: "Goa Gajah (Elephant Cave)", day: 4, includes: ["Entrance ticket to Goa Gajah (Elephant Cave)", "Sightseeing at the ancient rock-cut sanctuary"], optional: false, image: P.i_T012, description: "An ancient rock-cut sanctuary near Ubud, its carved entrance said to resemble an elephant's face." },
      { name: "Tegenungan Waterfall", day: 4, includes: ["Entrance ticket to Tegenungan Waterfall", "Viewpoints from the top and bottom of the falls"], optional: false, image: P.i_T043, description: "A broad, accessible waterfall just outside Ubud, with viewpoints from the top and bottom." },
    ],
    program: { name: "Ubud", description: "2 nights in Ubud with Tirta Empul Temple, Goa Gajah (Elephant Cave) and Tegenungan Waterfall.", image: P.i_T045 },
  },
  {
    letter: "C", name: "Seminyak", dayLabel: "Day 5 to 7",
    images: [P.i_A140],
    dayImages: { 5: ["/bali-media/hotels/impiana-villa/1.jpg", "/bali-media/destinations/seminyak/3.jpg", "/bali-media/destinations/seminyak/1.jpg"], 6: ["/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg", "/bali-media/destinations/seminyak/9.jpg"], 7: ["/bali-media/destinations/seminyak/5.jpg", "/bali-media/destinations/seminyak/4.jpg", "/bali-media/destinations/seminyak/6.jpg"] },
    bullets: [
      "__day__Day 5 · Ubud to Seminyak",
      "Breakfast at the hotel",
      "transfer::Private transfer to your Seminyak hotel",
      "__day__Day 6 · Jimbaran candlelight dinner",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 6 hours",
      "activity::Jimbaran Candlelight Dinner",
      "__day__Day 7 · Departure from Bali",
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
      { name: "Jimbaran Candlelight Dinner", day: 6, includes: ["Candlelit table set up on Jimbaran Beach", "Dinner included; wine is not"], optional: false, image: P.i_A140, description: "Dinner set up right on the sand at Jimbaran Beach, with the sound of the waves close by. Dinner included; wine is not." },
    ],
    program: { name: "Seminyak", description: "2 nights in Seminyak with Jimbaran Candlelight Dinner.", image: P.i_A140 },
  },
];

const detail = {
  slug: "bali-villa-candlelight-r08-06-4s",
  ctaHref: '/l/bali/enquiry/passengers/',
  cta: 'Design Your Escape',
  sub: 'Your travel plan, no obligation and tailor made',
  banner: 'Worry free planning: flexible rebooking and cancellation options on your land programme.',
  title: "Bali Villa Candlelight: Kuta, Ubud and Seminyak",
  shortTitle: "Bali Villa Candlelight: Kuta, Ubud and Seminyak",
  alt: "Bali Villa Candlelight: Kuta, Ubud and Seminyak — Bali",
  days: "7 days / 6 nights",
  stations: "3 stops",
  transport: 'Private air conditioned car with driver for every transfer and sightseeing day',
  tag: "Honeymoon",
  tags: ['Honeymoon', 'Culture'],
  price: 35360,
  live: "bali-villa-candlelight-r08-06-4s",
  fixedDiscountPercent: 10,
  routeLabel: 'This holiday takes you to',
  routeCities: ["Kuta", "Ubud", "Seminyak"],
  stats: { days: 7, cities: 3, hotels: 3, activities: 5, transfers: 6, tickets: 3 },
  meals: ["Daily breakfast at your Kuta hotel", "Daily breakfast at your Ubud hotel", "Daily breakfast at your Seminyak hotel", "Other lunches and dinners are not included, so you can try Bali's caf\u00e9s and warungs"],
  vehicles: [[2, 'Toyota Avanza or Daihatsu Xenia'], [5, 'Toyota Innova Reborn'], [10, 'Toyota Hiace']],
  transferDetails: [
    { day: 1, title: "Private transfer to your Kuta hotel", from: "Denpasar Airport", to: "Kuta Hotel", note: "Meet and greet at arrivals" },
    { day: 3, title: "Private transfer to your Ubud hotel", from: "Kuta Hotel", to: "Ubud Hotel", note: "Door to door, hotel to hotel" },
    { day: 4, title: "Private car at your disposal for 12 hours", from: "Your Ubud hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 5, title: "Private transfer to your Seminyak hotel", from: "Ubud Hotel", to: "Seminyak Hotel", note: "Door to door, hotel to hotel" },
    { day: 6, title: "Private car at your disposal for 6 hours", from: "Your Seminyak hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 7, title: "Private transfer to Denpasar Airport", from: "Seminyak Hotel", to: "Denpasar Airport", note: "Pick-up timed to your flight" },
  ],
  mealsByDay: [
    { day: 2, text: "Breakfast at your Kuta hotel" },
    { day: 3, text: "Breakfast at your Ubud hotel" },
    { day: 4, text: "Breakfast at your Ubud hotel" },
    { day: 5, text: "Breakfast at your Seminyak hotel" },
    { day: 6, text: "Breakfast at your Seminyak hotel, dinner included today" },
    { day: 7, text: "Breakfast at your Seminyak hotel" },
  ],
  mealsNote: 'Lunches and dinners other than any stated above are not included, so you can try Bali\'s cafés and warungs at your own pace.',
  gallery: heroGallery,
  services: [
    ["3 hotels", 'Accommodation'],
    ["5 experiences", 'Activities'],
    ["6 transfers", 'Transport'],
    ["6 meals", 'Meals'],
    ['24/7 support', '24/7 Support'],
    ['Customisation', 'Customise', 'Expert customisation'],
  ],
  expert: {
    name: 'Ananya', image: '/team/asia-2.webp', role: 'Bali expert at Hi Tours', createdBy: 'Trip created by',
    quote: "A 3-stop Bali itinerary covering Kuta, Ubud and Seminyak, built around 2 nights in Kuta before you move on. The highlights are Kintamani, Ubud and the Bali Swing and Tirta Empul Temple, and there's still enough breathing room to actually enjoy Kuta.",
    quoteMore: "The single swing at Desa Swing moves fast, so hand your camera to your driver before you get on if you want a photo.",
    more: 'Read more', less: 'Read less',
  },
};

const route = { stops };
const notIncluded = "Not included: international flights; Bali visa on arrival and tourist levy; lunches and dinners other than any stated; travel insurance; tips and personal expenses.";
const glance = {
  h2: 'Tour summary',
  short: "7 days in 3 parts: 2 nights in Kuta with Kintamani, Ubud and the Bali Swing, then 2 nights in Ubud with Tirta Empul Temple and Goa Gajah (Elephant Cave), then 2 nights in Seminyak with Jimbaran Candlelight Dinner.",
  readMore: 'Read more', readLess: 'Read less', hide: 'Hide tour summary',
  intro: "Included: 2 nights in Kuta Central Park (Superior Room); 2 nights in Alam Puisi villa (1 Bedroom Pool Villa); 2 nights in Aldeoz Grand Kancana Villa (1 Bedroom Pool Villa) with daily breakfast; all listed activities and entrance tickets; all transfers by private car.",
  intro2: notIncluded,
  accommodationHeading: 'Hotel', highlightsHeading: 'Key highlights', dayHeading: 'Day', routeHeading: 'Route',
  days: [
    { title: "Day 1: Arrival in Kuta", text: "Denpasar Airport → Kuta", hotel: "Kuta Central Park or similar", highlights: ["Airport transfer", "Evening at leisure"] },
    { title: "Day 2: Kintamani, Ubud & Desa Swing", text: "Kuta → Kintamani → Kuta", hotel: "Kuta Central Park or similar", highlights: ["Breakfast", "Kintamani, Ubud and the Bali Swing"] },
    { title: "Day 3: Kuta to Ubud", text: "Kuta → Ubud", hotel: "Kuta Central Park or similar", highlights: ["Breakfast", "Transfer to Ubud", "Evening at leisure"] },
    { title: "Day 4: Tirta Empul, Goa Gajah & Tegenungan", text: "Ubud → Tirta Empul → Goa Gajah → Tegenungan → Ubud", hotel: "Alam Puisi villa or similar", highlights: ["Breakfast", "Tirta Empul Temple", "Goa Gajah (Elephant Cave)", "Tegenungan Waterfall"] },
    { title: "Day 5: Ubud to Seminyak", text: "Ubud → Seminyak", hotel: "Alam Puisi villa or similar", highlights: ["Breakfast", "Transfer to Seminyak", "Evening at leisure"] },
    { title: "Day 6: Jimbaran candlelight dinner", text: "Seminyak → Jimbaran → Seminyak", hotel: "Aldeoz Grand Kancana Villa or similar", highlights: ["Breakfast", "Jimbaran Candlelight Dinner"] },
    { title: "Day 7: Departure from Bali", text: "Seminyak → Denpasar Airport", hotel: "No overnight stay", highlights: ["Breakfast", "Airport transfer"] },
  ],
  outro: notIncluded,
};

const crumbs = [
  { label: 'Destinations', href: '/#destinations' },
  { label: 'Asia', href: '/asia' },
  { label: 'Bali', href: '/asia/bali' },
  { label: detail.title },
];

export const baliVillaCandlelightKutaUbudSeminyakR08N06S4BySlug = { [detail.slug]: { detail, route, glance, crumbs } };

export const baliVillaCandlelightKutaUbudSeminyakR08N06S4Product = {
  slug: "book/bali-villa-candlelight-r08-06-4s", liveKey: "bali-villa-candlelight-r08-06-4s", places: ["Kuta", "Ubud", "Seminyak"], href: "/asia/book/bali-villa-candlelight-r08-06-4s",
  tag: detail.tag, styles: detail.tags, title: detail.title, alt: detail.alt,
  days: 7, stops: 3, hotels: 3, cities: 3, activities: 5, transfers: 6, meals: 6,
  price: 35360, noSale: true, fixedDiscountPercent: 10, images: cardImages, stars: [4],
};
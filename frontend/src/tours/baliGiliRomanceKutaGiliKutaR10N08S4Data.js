// Bali Gili Romance: Kuta, Gili and Kuta: 8 nights, priced live from the supplier data (see backend/bali10_live.py).
// Source package id bali-gili-romance-r10-08-4s from the Bali_Book_and_Go supplier import.
const stored = (url) => `${process.env.REACT_APP_BACKEND_URL}/api/media?u=${encodeURIComponent(url)}`;
const img = (p) => stored(`https://media1.thrillophilia.com/filestore/${p}?w=1400&dpr=1`);
const DAY_MARK = '__day__';

const P = {
  i_A025: "/bali-media/activities/west-nusa-penida-island-tour-without-snorkelling/3.jpg",
  i_A084: "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/1.jpg",
  i_A140: "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg",
};

const heroGallery = ["/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg", "/bali-media/activities/west-nusa-penida-island-tour-without-snorkelling/1.jpg", "/bali-media/tickets/legian-beach/1.jpg", "/bali-media/hotels/jambuluwuk-oceano-gili-trawangan-resort/2.jpg"];
const cardImages = ["/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg", "/bali-media/activities/west-nusa-penida-island-tour-without-snorkelling/1.jpg"];

const stops = [
  {
    letter: "A", name: "Kuta", dayLabel: "Day 1 to 4",
    images: [P.i_A084, P.i_A140],
    dayImages: { 1: ["/bali-media/tickets/legian-beach/2.jpg", "/bali-media/hotels/kuta-central-park/2.jpg", "/bali-media/hotels/kuta-central-park/1.jpg"], 2: ["/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/3.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/1.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg"], 3: ["/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg", "/bali-media/destinations/kuta/7.jpg"], 4: ["/bali-media/hotels/aston-sunset-gili/2.jpg", "/bali-media/hotels/aston-sunset-gili/1.jpg", "/bali-media/destinations/gili/1.jpg"] },
    bullets: [
      "__day__Day 1 · Arrival in Kuta",
      "transfer::Private transfer to your Kuta hotel",
      "__day__Day 2 · Kintamani, Ubud & Desa Swing",
      "Breakfast at the hotel",
      "activity::Kintamani, Ubud and the Bali Swing",
      "__day__Day 3 · Jimbaran candlelight dinner",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 6 hours",
      "activity::Jimbaran Candlelight Dinner",
    ],
    accommodation: {
      name: "Kuta Central Park or similar",
      description: "3 nights · Breakfast · Superior Room · 4★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/kuta-central-park/2.jpg", "/bali-media/hotels/kuta-central-park/1.jpg"],
      similar: [{ name: "Bliss Surfer Hotel", stars: 4, room: "Deluxe Room", image: "/bali-media/hotels/bliss-surfer/2.jpg" }, { name: "Golden Tulip Jineng Resort", stars: 4, room: "Deluxe City View", image: "/bali-media/hotels/golden-tulip-jineng-resort/1.jpg" }, { name: "Risata Resort and Spa", stars: 4, room: "Superior Room", image: "/bali-media/hotels/risata-resort-and-spa/2.jpg" }],
    },
    activities: [
      { name: "Kintamani, Ubud and the Bali Swing", day: 2, includes: ["Visits to a batik factory, and the Celuk and Mas craft villages", "A coffee plantation visit", "Mount Batur views from the Kintamani viewpoint", "One single swing at Desa Swing", "Sightseeing at Ubud Art Market and Ubud Palace"], optional: false, image: P.i_A084, description: "A full day through central Bali: craft villages, a coffee plantation, the Kintamani viewpoint over Mount Batur, one single swing at Desa Swing, and Ubud Art Market and Palace." },
      { name: "Jimbaran Candlelight Dinner", day: 3, includes: ["Candlelit table set up on Jimbaran Beach", "Dinner included; wine is not"], optional: false, image: P.i_A140, description: "Dinner set up right on the sand at Jimbaran Beach, with the sound of the waves close by. Dinner included; wine is not." },
    ],
    program: { name: "Kuta", description: "3 nights in Kuta with Kintamani, Ubud and the Bali Swing and Jimbaran Candlelight Dinner.", image: P.i_A084 },
  },
  {
    letter: "B", name: "Gili", dayLabel: "Day 4 to 7",
    images: [],
    dayImages: { 4: ["/bali-media/destinations/gili/9.jpg", "/bali-media/destinations/gili/4.jpg", "/bali-media/destinations/gili/12.jpg"], 5: ["/bali-media/destinations/gili/2.jpg", "/bali-media/destinations/gili/7.jpg", "/bali-media/destinations/gili/11.jpg"], 6: ["/bali-media/destinations/gili/8.jpg", "/bali-media/hotels/jambuluwuk-oceano-gili-trawangan-resort/1.jpg", "/bali-media/destinations/gili/6.jpg"], 7: ["/bali-media/destinations/kuta/9.jpg", "/bali-media/destinations/kuta/8.jpg", "/bali-media/tickets/legian-beach/1.jpg"] },
    bullets: [
      "__day__Day 4 · Kuta to Gili",
      "Breakfast at the hotel",
      "transfer::Speedboat and road transfer to your Gili Trawangan hotel",
      "__day__Day 5 · Day at leisure",
      "Breakfast at the hotel",
      "__day__Day 6 · Day at leisure",
      "Breakfast at the hotel",
    ],
    accommodation: {
      name: "Aston Sunset Gili or similar",
      description: "3 nights · Breakfast · Deluxe Garden View · 4★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/aston-sunset-gili/2.jpg", "/bali-media/hotels/aston-sunset-gili/1.jpg"],
      similar: [{ name: "Ombak Sunset", stars: 4, room: "Deluxe Terrace", image: "/bali-media/hotels/ombak-sunset/1.jpg" }],
    },
    activities: [
    ],
    program: { name: "Gili", description: "3 nights in Gili, with hotel-based leisure time.", image: undefined },
  },
  {
    letter: "C", name: "Kuta", dayLabel: "Day 7 to 9",
    images: [P.i_A025],
    dayImages: { 7: ["/bali-media/destinations/kuta/4.jpg", "/bali-media/tickets/kuta-beach/2.jpg", "/bali-media/destinations/kuta/2.jpg"], 8: ["/bali-media/activities/west-nusa-penida-island-tour-without-snorkelling/1.jpg", "/bali-media/activities/west-nusa-penida-island-tour-without-snorkelling/2.webp", "/bali-media/activities/west-nusa-penida-island-tour-without-snorkelling/3.jpg"], 9: ["/bali-media/destinations/kuta/10.jpg", "/bali-media/destinations/kuta/6.jpg", "/bali-media/destinations/kuta/5.jpg"] },
    bullets: [
      "__day__Day 7 · Gili to Kuta",
      "Breakfast at the hotel",
      "transfer::Speedboat and road transfer to your Kuta hotel",
      "__day__Day 8 · West Nusa Penida escape",
      "Breakfast at the hotel",
      "activity::West Nusa Penida Island Tour",
      "__day__Day 9 · Departure from Bali",
      "Breakfast at the hotel",
      "transfer::Private transfer to Denpasar Airport",
    ],
    accommodation: {
      name: "Kuta Central Park or similar",
      description: "2 nights · Breakfast · Superior Room · 4★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/kuta-central-park/2.jpg", "/bali-media/hotels/kuta-central-park/1.jpg"],
      similar: [{ name: "Bliss Surfer Hotel", stars: 4, room: "Deluxe Room", image: "/bali-media/hotels/bliss-surfer/2.jpg" }, { name: "Golden Tulip Jineng Resort", stars: 4, room: "Deluxe City View", image: "/bali-media/hotels/golden-tulip-jineng-resort/1.jpg" }, { name: "Risata Resort and Spa", stars: 4, room: "Superior Room", image: "/bali-media/hotels/risata-resort-and-spa/2.jpg" }],
    },
    activities: [
      { name: "West Nusa Penida Island Tour", day: 8, includes: ["Sightseeing at Kelingking Beach, Broken Beach, Angel’s Billabong and Crystal Bay", "Local island transfers by private vehicle", "A simple local lunch"], optional: false, image: P.i_A025, description: "A full-day speedboat trip to Nusa Penida's west coast. Kelingking Beach for its T-rex-shaped cliff, the natural arch at Broken Beach, the rock pool at Angel's Billabong, and Crystal Bay to finish." },
    ],
    program: { name: "Kuta", description: "2 nights in Kuta with West Nusa Penida Island Tour.", image: P.i_A025 },
  },
];

const detail = {
  slug: "bali-gili-romance-r10-08-4s",
  ctaHref: '/l/bali/enquiry/passengers/',
  cta: 'Design Your Escape',
  sub: 'Your travel plan, no obligation and tailor made',
  banner: 'Worry free planning: flexible rebooking and cancellation options on your land programme.',
  title: "Bali Gili Romance: Kuta, Gili and Kuta",
  shortTitle: "Bali Gili Romance: Kuta, Gili and Kuta",
  alt: "Bali Gili Romance: Kuta, Gili and Kuta — Bali",
  days: "9 days / 8 nights",
  stations: "3 stops",
  transport: 'Private air conditioned car with driver for every transfer and sightseeing day',
  tag: "Honeymoon",
  tags: ['Honeymoon', 'Culture'],
  price: 29680,
  live: "bali-gili-romance-r10-08-4s",
  fixedDiscountPercent: 10,
  routeLabel: 'This holiday takes you to',
  routeCities: ["Kuta", "Gili", "Kuta"],
  stats: { days: 9, cities: 3, hotels: 3, activities: 3, transfers: 5, tickets: 0 },
  meals: ["Daily breakfast at your Kuta hotel", "Daily breakfast at your Gili hotel", "Daily breakfast at your Kuta hotel", "Other lunches and dinners are not included, so you can try Bali's caf\u00e9s and warungs"],
  vehicles: [[2, 'Toyota Avanza or Daihatsu Xenia'], [5, 'Toyota Innova Reborn'], [10, 'Toyota Hiace']],
  transferDetails: [
    { day: 1, title: "Private transfer to your Kuta hotel", from: "Denpasar Airport", to: "Kuta Hotel", note: "Meet and greet at arrivals" },
    { day: 3, title: "Private car at your disposal for 6 hours", from: "Your Kuta hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 4, title: "Speedboat and road transfer to your Gili Trawangan hotel", from: "Kuta hotel", to: "Gili Trawangan hotel", note: "Includes the mainland road journey and the boat crossing" },
    { day: 7, title: "Speedboat and road transfer to your Kuta hotel", from: "Gili Trawangan hotel", to: "Kuta hotel", note: "Includes the mainland road journey and the boat crossing" },
    { day: 9, title: "Private transfer to Denpasar Airport", from: "Kuta Hotel", to: "Denpasar Airport", note: "Pick-up timed to your flight" },
  ],
  mealsByDay: [
    { day: 2, text: "Breakfast at your Kuta hotel" },
    { day: 3, text: "Breakfast at your Kuta hotel, dinner included today" },
    { day: 4, text: "Breakfast at your Gili hotel" },
    { day: 5, text: "Breakfast at your Gili hotel" },
    { day: 6, text: "Breakfast at your Gili hotel" },
    { day: 7, text: "Breakfast at your Kuta hotel" },
    { day: 8, text: "Breakfast at your Kuta hotel" },
    { day: 9, text: "Breakfast at your Kuta hotel" },
  ],
  mealsNote: 'Lunches and dinners other than any stated above are not included, so you can try Bali\'s cafés and warungs at your own pace.',
  gallery: heroGallery,
  services: [
    ["3 hotels", 'Accommodation'],
    ["3 experiences", 'Activities'],
    ["5 transfers", 'Transport'],
    ["8 meals", 'Meals'],
    ['24/7 support', '24/7 Support'],
    ['Customisation', 'Customise', 'Expert customisation'],
  ],
  expert: {
    name: 'Ananya', image: '/team/asia-2.webp', role: 'Bali expert at Hi Tours', createdBy: 'Trip created by',
    quote: "9 days across 3 stops — Kuta, Gili and Kuta — paced so you settle in rather than rush between hotels. The highlights are Kintamani, Ubud and the Bali Swing and Jimbaran Candlelight Dinner, and there's still enough breathing room to actually enjoy Kuta.",
    quoteMore: "The single swing at Desa Swing moves fast, so hand your camera to your driver before you get on if you want a photo.",
    more: 'Read more', less: 'Read less',
  },
};

const route = { stops };
const notIncluded = "Not included: international flights; Bali visa on arrival and tourist levy; lunches and dinners other than any stated; travel insurance; tips and personal expenses.";
const glance = {
  h2: 'Tour summary',
  short: "9 days in 3 parts: 3 nights in Kuta with Kintamani, Ubud and the Bali Swing and Jimbaran Candlelight Dinner, then 3 nights in Gili, then 2 nights in Kuta with West Nusa Penida Island Tour.",
  readMore: 'Read more', readLess: 'Read less', hide: 'Hide tour summary',
  intro: "Included: 3 nights in Kuta Central Park (Superior Room); 3 nights in Aston Sunset Gili (Deluxe Garden View); 2 nights in Kuta Central Park (Superior Room) with daily breakfast; all listed activities and entrance tickets; all transfers by private car.",
  intro2: notIncluded,
  accommodationHeading: 'Hotel', highlightsHeading: 'Key highlights', dayHeading: 'Day', routeHeading: 'Route',
  days: [
    { title: "Day 1: Arrival in Kuta", text: "Denpasar Airport → Kuta", hotel: "Kuta Central Park or similar", highlights: ["Airport transfer", "Evening at leisure"] },
    { title: "Day 2: Kintamani, Ubud & Desa Swing", text: "Kuta → Kintamani → Kuta", hotel: "Kuta Central Park or similar", highlights: ["Breakfast", "Kintamani, Ubud and the Bali Swing"] },
    { title: "Day 3: Jimbaran candlelight dinner", text: "Kuta → Jimbaran → Kuta", hotel: "Kuta Central Park or similar", highlights: ["Breakfast", "Jimbaran Candlelight Dinner"] },
    { title: "Day 4: Kuta to Gili", text: "Kuta → Gili Trawangan", hotel: "Kuta Central Park or similar", highlights: ["Breakfast", "Transfer to Gili", "Evening at leisure"] },
    { title: "Day 5: Day at leisure", text: "Gili", hotel: "Aston Sunset Gili or similar", highlights: ["Breakfast", "Day at leisure"] },
    { title: "Day 6: Day at leisure", text: "Gili", hotel: "Aston Sunset Gili or similar", highlights: ["Breakfast", "Day at leisure"] },
    { title: "Day 7: Gili to Kuta", text: "Gili Trawangan → Kuta", hotel: "Aston Sunset Gili or similar", highlights: ["Breakfast", "Transfer to Kuta", "Evening at leisure"] },
    { title: "Day 8: West Nusa Penida escape", text: "Kuta → Nusa Penida → Kuta", hotel: "No overnight stay", highlights: ["Breakfast", "West Nusa Penida Island Tour"] },
    { title: "Day 9: Departure from Bali", text: "Kuta → Denpasar Airport", hotel: "No overnight stay", highlights: ["Breakfast", "Airport transfer"] },
  ],
  outro: notIncluded,
};

const crumbs = [
  { label: 'Destinations', href: '/#destinations' },
  { label: 'Asia', href: '/asia' },
  { label: 'Bali', href: '/asia/bali' },
  { label: detail.title },
];

export const baliGiliRomanceKutaGiliKutaR10N08S4BySlug = { [detail.slug]: { detail, route, glance, crumbs } };

export const baliGiliRomanceKutaGiliKutaR10N08S4Product = {
  slug: "book/bali-gili-romance-r10-08-4s", liveKey: "bali-gili-romance-r10-08-4s", places: ["Kuta", "Gili", "Kuta"], href: "/asia/book/bali-gili-romance-r10-08-4s",
  tag: detail.tag, styles: detail.tags, title: detail.title, alt: detail.alt,
  days: 9, stops: 3, hotels: 3, cities: 3, activities: 3, transfers: 5, meals: 8,
  price: 29680, noSale: true, fixedDiscountPercent: 10, images: cardImages, stars: [4],
};
// Bali Candlelight Escape: Kuta: 7 nights, priced live from the supplier data (see backend/bali10_live.py).
// Source package id bali-candlelight-escape-r01-07-4s from the Bali_Book_and_Go supplier import.
const stored = (url) => `${process.env.REACT_APP_BACKEND_URL}/api/media?u=${encodeURIComponent(url)}`;
const img = (p) => stored(`https://media1.thrillophilia.com/filestore/${p}?w=1400&dpr=1`);
const DAY_MARK = '__day__';

const P = {
  i_A004: "/bali-media/activities/half-day-water-sports-adventure/1.jpg",
  i_A025: "/bali-media/activities/west-nusa-penida-island-tour-without-snorkelling/2.webp",
  i_A035: "/bali-media/activities/full-day-handara-gate-bedugul-and-tanah-lot-temple-tour/3.jpg",
  i_A084: "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/1.jpg",
  i_A140: "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg",
  i_T051: "/bali-media/tickets/uluwatu-temple/2.jpeg",
  i_T061: "/bali-media/tickets/kecak-dance/2.jpeg",
  i_T062: "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg",
};

const heroGallery = ["/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg", "/bali-media/tickets/uluwatu-temple/1.jpg", "/bali-media/tickets/kecak-dance/1.jpeg", "/bali-media/activities/full-day-handara-gate-bedugul-and-tanah-lot-temple-tour/1.jpg", "/bali-media/activities/half-day-water-sports-adventure/3.jpg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg", "/bali-media/activities/west-nusa-penida-island-tour-without-snorkelling/3.jpg"];
const cardImages = ["/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg", "/bali-media/tickets/uluwatu-temple/1.jpg"];

const stops = [
  {
    letter: "A", name: "Kuta", dayLabel: "Day 1 to 8",
    images: [P.i_A084, P.i_T062, P.i_T051, P.i_T061, P.i_A035, P.i_A004, P.i_A140, P.i_A025],
    dayImages: { 1: ["/bali-media/tickets/legian-beach/2.jpg", "/bali-media/hotels/kuta-central-park/2.jpg", "/bali-media/hotels/kuta-central-park/1.jpg"], 2: ["/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/3.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/1.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg"], 3: ["/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg", "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg", "/bali-media/tickets/uluwatu-temple/1.jpg", "/bali-media/tickets/uluwatu-temple/2.jpeg"], 4: ["/bali-media/activities/full-day-handara-gate-bedugul-and-tanah-lot-temple-tour/3.jpg", "/bali-media/activities/full-day-handara-gate-bedugul-and-tanah-lot-temple-tour/1.jpg", "/bali-media/activities/full-day-handara-gate-bedugul-and-tanah-lot-temple-tour/2.jpg"], 5: ["/bali-media/activities/half-day-water-sports-adventure/1.jpg", "/bali-media/activities/half-day-water-sports-adventure/3.jpg", "/bali-media/activities/half-day-water-sports-adventure/2.jpg"], 6: ["/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg", "/bali-media/destinations/kuta/7.jpg"], 7: ["/bali-media/activities/west-nusa-penida-island-tour-without-snorkelling/1.jpg", "/bali-media/activities/west-nusa-penida-island-tour-without-snorkelling/2.webp", "/bali-media/activities/west-nusa-penida-island-tour-without-snorkelling/3.jpg"], 8: ["/bali-media/destinations/kuta/9.jpg", "/bali-media/destinations/kuta/8.jpg", "/bali-media/tickets/legian-beach/1.jpg"] },
    bullets: [
      "__day__Day 1 · Arrival in Kuta",
      "transfer::Private transfer to your Kuta hotel",
      "__day__Day 2 · Kintamani, Ubud & Desa Swing",
      "Breakfast at the hotel",
      "activity::Kintamani, Ubud and the Bali Swing",
      "__day__Day 3 · South Bali: GWK, Uluwatu & Kecak",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::GWK Cultural Park, entrance ticket included",
      "activity::Uluwatu Temple, entrance ticket included",
      "activity::Kecak Fire Dance, entrance ticket included",
      "__day__Day 4 · Handara Gate, Bedugul & Tanah Lot tour",
      "Breakfast at the hotel",
      "activity::Handara Gate, Bedugul and Tanah Lot",
      "__day__Day 5 · Half-day water sports",
      "Breakfast at the hotel",
      "activity::Half-Day Water Sports Adventure",
      "__day__Day 6 · Jimbaran candlelight dinner",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 6 hours",
      "activity::Jimbaran Candlelight Dinner",
      "__day__Day 7 · West Nusa Penida escape",
      "Breakfast at the hotel",
      "activity::West Nusa Penida Island Tour",
      "__day__Day 8 · Departure from Bali",
      "Breakfast at the hotel",
      "transfer::Private transfer to Denpasar Airport",
    ],
    accommodation: {
      name: "Kuta Central Park or similar",
      description: "7 nights · Breakfast · Superior Room · 4★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/kuta-central-park/2.jpg", "/bali-media/hotels/kuta-central-park/1.jpg"],
      similar: [{ name: "Bliss Surfer Hotel", stars: 4, room: "Deluxe Room", image: "/bali-media/hotels/bliss-surfer/2.jpg" }, { name: "Golden Tulip Jineng Resort", stars: 4, room: "Deluxe City View", image: "/bali-media/hotels/golden-tulip-jineng-resort/1.jpg" }, { name: "Risata Resort and Spa", stars: 4, room: "Superior Room", image: "/bali-media/hotels/risata-resort-and-spa/2.jpg" }],
    },
    activities: [
      { name: "Kintamani, Ubud and the Bali Swing", day: 2, includes: ["Visits to a batik factory, and the Celuk and Mas craft villages", "A coffee plantation visit", "Mount Batur views from the Kintamani viewpoint", "One single swing at Desa Swing", "Sightseeing at Ubud Art Market and Ubud Palace"], optional: false, image: P.i_A084, description: "A full day through central Bali: craft villages, a coffee plantation, the Kintamani viewpoint over Mount Batur, one single swing at Desa Swing, and Ubud Art Market and Palace." },
      { name: "GWK Cultural Park", day: 3, includes: ["Entrance ticket to Garuda Wisnu Kencana (GWK) Cultural Park", "Sightseeing around the giant Garuda statue and grounds"], optional: false, image: P.i_T062, description: "Home to the giant Garuda Wisnu Kencana statue and a wide cultural park with Balinese performances." },
      { name: "Uluwatu Temple", day: 3, includes: ["Entrance ticket to Uluwatu Temple", "Sightseeing at the clifftop sea temple"], optional: false, image: P.i_T051, description: "A sea temple perched on a cliff above the surf, one of Bali's most photographed sights." },
      { name: "Kecak Fire Dance", day: 3, includes: ["Pre-booked entry to the Kecak fire dance", "Reserved seating in the temple amphitheatre"], optional: false, image: P.i_T061, description: "A traditional Balinese dance performed by firelight in the temple amphitheatre, with a chanting chorus in place of instruments." },
      { name: "Handara Gate, Bedugul and Tanah Lot", day: 4, includes: ["Sightseeing at Handara Gate and Ulun Danu Beratan Temple in Bedugul", "Sightseeing at Tanah Lot Temple"], optional: false, image: P.i_A035, description: "A full day from the highlands to the coast. The iconic Handara Gate for photos, Ulun Danu Beratan Temple on its lake in Bedugul, then Tanah Lot Temple on its rocky outcrop for the sunset." },
      { name: "Half-Day Water Sports Adventure", day: 5, includes: ["One round of jet skiing", "One banana boat ride", "One round of parasailing"], optional: false, image: P.i_A004, description: "Spend half a day out on the water in Bali. Feel the spray as you skim across the waves on a jet ski, share a lively banana boat ride, and finish above the water on a parasail, with Bali's coastline spread out below." },
      { name: "Jimbaran Candlelight Dinner", day: 6, includes: ["Candlelit table set up on Jimbaran Beach", "Dinner included; wine is not"], optional: false, image: P.i_A140, description: "Dinner set up right on the sand at Jimbaran Beach, with the sound of the waves close by. Dinner included; wine is not." },
      { name: "West Nusa Penida Island Tour", day: 7, includes: ["Sightseeing at Kelingking Beach, Broken Beach, Angel’s Billabong and Crystal Bay", "Local island transfers by private vehicle", "A simple local lunch"], optional: false, image: P.i_A025, description: "A full-day speedboat trip to Nusa Penida's west coast. Kelingking Beach for its T-rex-shaped cliff, the natural arch at Broken Beach, the rock pool at Angel's Billabong, and Crystal Bay to finish." },
    ],
    program: { name: "Kuta", description: "7 nights in Kuta with Kintamani, Ubud and the Bali Swing, GWK Cultural Park and Uluwatu Temple.", image: P.i_A084 },
  },
];

const detail = {
  slug: "bali-candlelight-escape-r01-07-4s",
  ctaHref: '/l/bali/enquiry/passengers/',
  cta: 'Design Your Escape',
  sub: 'Your travel plan, no obligation and tailor made',
  banner: 'Worry free planning: flexible rebooking and cancellation options on your land programme.',
  title: "Bali Candlelight Escape: Kuta",
  shortTitle: "Bali Candlelight Escape: Kuta",
  alt: "Bali Candlelight Escape: Kuta — Bali",
  days: "8 days / 7 nights",
  stations: "1 stop",
  transport: 'Private air conditioned car with driver for every transfer and sightseeing day',
  tag: "Honeymoon",
  tags: ['Honeymoon', 'Culture'],
  price: 32380,
  live: "bali-candlelight-escape-r01-07-4s",
  fixedDiscountPercent: 10,
  routeLabel: 'This holiday takes you to',
  routeCities: ["Kuta"],
  stats: { days: 8, cities: 1, hotels: 1, activities: 8, transfers: 4, tickets: 3 },
  meals: ["Daily breakfast at your Kuta hotel", "Other lunches and dinners are not included, so you can try Bali's caf\u00e9s and warungs"],
  vehicles: [[2, 'Toyota Avanza or Daihatsu Xenia'], [5, 'Toyota Innova Reborn'], [10, 'Toyota Hiace']],
  transferDetails: [
    { day: 1, title: "Private transfer to your Kuta hotel", from: "Denpasar Airport", to: "Kuta Hotel", note: "Meet and greet at arrivals" },
    { day: 3, title: "Private car at your disposal for 12 hours", from: "Your Kuta hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 6, title: "Private car at your disposal for 6 hours", from: "Your Kuta hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 8, title: "Private transfer to Denpasar Airport", from: "Kuta Hotel", to: "Denpasar Airport", note: "Pick-up timed to your flight" },
  ],
  mealsByDay: [
    { day: 2, text: "Breakfast at your Kuta hotel" },
    { day: 3, text: "Breakfast at your Kuta hotel" },
    { day: 4, text: "Breakfast at your Kuta hotel" },
    { day: 5, text: "Breakfast at your Kuta hotel" },
    { day: 6, text: "Breakfast at your Kuta hotel, dinner included today" },
    { day: 7, text: "Breakfast at your Kuta hotel" },
    { day: 8, text: "Breakfast at your Kuta hotel" },
  ],
  mealsNote: 'Lunches and dinners other than any stated above are not included, so you can try Bali\'s cafés and warungs at your own pace.',
  gallery: heroGallery,
  services: [
    ["1 hotel", 'Accommodation'],
    ["8 experiences", 'Activities'],
    ["4 transfers", 'Transport'],
    ["7 meals", 'Meals'],
    ['24/7 support', '24/7 Support'],
    ['Customisation', 'Customise', 'Expert customisation'],
  ],
  expert: {
    name: 'Ananya', image: '/team/asia-2.webp', role: 'Bali expert at Hi Tours', createdBy: 'Trip created by',
    quote: "A 7-night stay in Kuta, 4-star throughout, with the sightseeing spaced out over the full trip. Expect Kintamani, Ubud and the Bali Swing and GWK Cultural Park along the way, with real downtime between the sightseeing days.",
    quoteMore: "The single swing at Desa Swing moves fast, so hand your camera to your driver before you get on if you want a photo.",
    more: 'Read more', less: 'Read less',
  },
};

const route = { stops };
const notIncluded = "Not included: international flights; Bali visa on arrival and tourist levy; lunches and dinners other than any stated; travel insurance; tips and personal expenses.";
const glance = {
  h2: 'Tour summary',
  short: "8 days in 1 part: 7 nights in Kuta with Kintamani, Ubud and the Bali Swing and GWK Cultural Park.",
  readMore: 'Read more', readLess: 'Read less', hide: 'Hide tour summary',
  intro: "Included: 7 nights in Kuta Central Park (Superior Room) with daily breakfast; all listed activities and entrance tickets; all transfers by private car.",
  intro2: notIncluded,
  accommodationHeading: 'Hotel', highlightsHeading: 'Key highlights', dayHeading: 'Day', routeHeading: 'Route',
  days: [
    { title: "Day 1: Arrival in Kuta", text: "Denpasar Airport → Kuta", hotel: "Kuta Central Park or similar", highlights: ["Airport transfer", "Evening at leisure"] },
    { title: "Day 2: Kintamani, Ubud & Desa Swing", text: "Kuta → Kintamani → Kuta", hotel: "Kuta Central Park or similar", highlights: ["Breakfast", "Kintamani, Ubud and the Bali Swing"] },
    { title: "Day 3: South Bali: GWK, Uluwatu & Kecak", text: "Kuta → GWK → Uluwatu → Kuta", hotel: "Kuta Central Park or similar", highlights: ["Breakfast", "GWK Cultural Park", "Uluwatu Temple", "Kecak Fire Dance"] },
    { title: "Day 4: Handara Gate, Bedugul & Tanah Lot tour", text: "Kuta → Tanah Lot → Kuta", hotel: "Kuta Central Park or similar", highlights: ["Breakfast", "Handara Gate, Bedugul and Tanah Lot"] },
    { title: "Day 5: Half-day water sports", text: "Kuta → Tanjung Benoa → Kuta", hotel: "Kuta Central Park or similar", highlights: ["Breakfast", "Half-Day Water Sports Adventure"] },
    { title: "Day 6: Jimbaran candlelight dinner", text: "Kuta → Jimbaran → Kuta", hotel: "Kuta Central Park or similar", highlights: ["Breakfast", "Jimbaran Candlelight Dinner"] },
    { title: "Day 7: West Nusa Penida escape", text: "Kuta → Nusa Penida → Kuta", hotel: "Kuta Central Park or similar", highlights: ["Breakfast", "West Nusa Penida Island Tour"] },
    { title: "Day 8: Departure from Bali", text: "Kuta → Denpasar Airport", hotel: "No overnight stay", highlights: ["Breakfast", "Airport transfer"] },
  ],
  outro: notIncluded,
};

const crumbs = [
  { label: 'Destinations', href: '/#destinations' },
  { label: 'Asia', href: '/asia' },
  { label: 'Bali', href: '/asia/bali' },
  { label: detail.title },
];

export const baliCandlelightEscapeKutaR01N07S4BySlug = { [detail.slug]: { detail, route, glance, crumbs } };

export const baliCandlelightEscapeKutaR01N07S4Product = {
  slug: "book/bali-candlelight-escape-r01-07-4s", liveKey: "bali-candlelight-escape-r01-07-4s", places: ["Kuta"], href: "/asia/book/bali-candlelight-escape-r01-07-4s",
  tag: detail.tag, styles: detail.tags, title: detail.title, alt: detail.alt,
  days: 8, stops: 1, hotels: 1, cities: 1, activities: 8, transfers: 4, meals: 7,
  price: 32380, noSale: true, fixedDiscountPercent: 10, images: cardImages, stars: [4],
};
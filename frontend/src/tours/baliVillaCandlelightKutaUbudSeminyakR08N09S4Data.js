// Bali Villa Candlelight: Kuta, Ubud and Seminyak: 9 nights, priced live from the supplier data (see backend/bali10_live.py).
// Source package id bali-villa-candlelight-r08-09-4s from the Bali_Book_and_Go supplier import.
const stored = (url) => `${process.env.REACT_APP_BACKEND_URL}/api/media?u=${encodeURIComponent(url)}`;
const img = (p) => stored(`https://media1.thrillophilia.com/filestore/${p}?w=1400&dpr=1`);
const DAY_MARK = '__day__';

const P = {
  i_A025: "/bali-media/activities/west-nusa-penida-island-tour-without-snorkelling/2.webp",
  i_A084: "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg",
  i_A140: "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg",
  i_T007: "/bali-media/tickets/besakih-temple/2.jpg",
  i_T012: "/bali-media/tickets/goa-gajah/1.jpg",
  i_T043: "/bali-media/tickets/tegenungan-waterfall/1.jpeg",
  i_T045: "/bali-media/tickets/tirta-empul-temple/1.jpg",
  i_T051: "/bali-media/tickets/uluwatu-temple/1.jpg",
  i_T054: "/bali-media/tickets/penglipuran-village/1.jpg",
  i_T061: "/bali-media/tickets/kecak-dance/1.jpeg",
  i_T062: "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg",
};

const heroGallery = ["/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/3.jpg", "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg", "/bali-media/tickets/uluwatu-temple/2.jpeg", "/bali-media/tickets/kecak-dance/2.jpeg", "/bali-media/tickets/tirta-empul-temple/2.jpg", "/bali-media/tickets/goa-gajah/2.jpeg", "/bali-media/tickets/tegenungan-waterfall/2.jpg", "/bali-media/tickets/besakih-temple/1.jpg", "/bali-media/tickets/penglipuran-village/2.jpeg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg", "/bali-media/activities/west-nusa-penida-island-tour-without-snorkelling/3.jpg"];
const cardImages = ["/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/3.jpg", "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg", "/bali-media/tickets/uluwatu-temple/2.jpeg"];

const stops = [
  {
    letter: "A", name: "Kuta", dayLabel: "Day 1 to 4",
    images: [P.i_A084, P.i_T062, P.i_T051, P.i_T061],
    dayImages: { 1: ["/bali-media/destinations/kuta/7.jpg", "/bali-media/hotels/kuta-central-park/2.jpg", "/bali-media/hotels/kuta-central-park/1.jpg"], 2: ["/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/3.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/1.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg"], 3: ["/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg", "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg", "/bali-media/tickets/uluwatu-temple/1.jpg", "/bali-media/tickets/uluwatu-temple/2.jpeg"], 4: ["/bali-media/hotels/alam-puisi-villa/2.jpg", "/bali-media/hotels/alam-puisi-villa/1.jpg", "/bali-media/tickets/sacred-monkey-forest-near-ulundanu/2.jpg"] },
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
    ],
    accommodation: {
      name: "Kuta Central Park or similar",
      description: "3 nights · Breakfast · Superior Room · 4★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/kuta-central-park/2.jpg", "/bali-media/hotels/kuta-central-park/1.jpg"],
      similar: [{ name: "Bliss Surfer Hotel", stars: 4, room: "Deluxe Room", image: "/bali-media/hotels/bliss-surfer/2.jpg" }, { name: "Golden Tulip Jineng Resort", stars: 4, room: "Deluxe City View", image: "/bali-media/hotels/golden-tulip-jineng-resort/1.jpg" }, { name: "Risata Resort and Spa", stars: 4, room: "Superior Room", image: "/bali-media/hotels/risata-resort-and-spa/2.jpg" }],
    },
    activities: [
      { name: "Kintamani, Ubud and the Bali Swing", day: 2, includes: ["Visits to a batik factory, and the Celuk and Mas craft villages", "A coffee plantation visit", "Mount Batur views from the Kintamani viewpoint", "One single swing at Desa Swing", "Sightseeing at Ubud Art Market and Ubud Palace"], optional: false, image: P.i_A084, description: "A full day through central Bali: craft villages, a coffee plantation, the Kintamani viewpoint over Mount Batur, one single swing at Desa Swing, and Ubud Art Market and Palace." },
      { name: "GWK Cultural Park", day: 3, includes: ["Entrance ticket to Garuda Wisnu Kencana (GWK) Cultural Park", "Sightseeing around the giant Garuda statue and grounds"], optional: false, image: P.i_T062, description: "Home to the giant Garuda Wisnu Kencana statue and a wide cultural park with Balinese performances." },
      { name: "Uluwatu Temple", day: 3, includes: ["Entrance ticket to Uluwatu Temple", "Sightseeing at the clifftop sea temple"], optional: false, image: P.i_T051, description: "A sea temple perched on a cliff above the surf, one of Bali's most photographed sights." },
      { name: "Kecak Fire Dance", day: 3, includes: ["Pre-booked entry to the Kecak fire dance", "Reserved seating in the temple amphitheatre"], optional: false, image: P.i_T061, description: "A traditional Balinese dance performed by firelight in the temple amphitheatre, with a chanting chorus in place of instruments." },
    ],
    program: { name: "Kuta", description: "3 nights in Kuta with Kintamani, Ubud and the Bali Swing, GWK Cultural Park and Uluwatu Temple.", image: P.i_A084 },
  },
  {
    letter: "B", name: "Ubud", dayLabel: "Day 4 to 7",
    images: [P.i_T045, P.i_T012, P.i_T043, P.i_T007, P.i_T054],
    dayImages: { 4: ["/bali-media/tickets/campuhan-ridge-walk/1.jpg", "/bali-media/tickets/gunung-kawi-temple-sebatu/1.jpg", "/bali-media/destinations/ubud/1.jpg"], 5: ["/bali-media/tickets/tirta-empul-temple/2.jpg", "/bali-media/tickets/tirta-empul-temple/1.jpg", "/bali-media/tickets/goa-gajah/2.jpeg", "/bali-media/tickets/goa-gajah/1.jpg"], 6: ["/bali-media/tickets/besakih-temple/1.jpg", "/bali-media/tickets/besakih-temple/2.jpg", "/bali-media/tickets/penglipuran-village/2.jpeg", "/bali-media/tickets/penglipuran-village/1.jpg"], 7: ["/bali-media/hotels/aldeoz-grand-kancana-villa/2.jpg", "/bali-media/hotels/aldeoz-grand-kancana-villa/1.webp", "/bali-media/destinations/seminyak/8.jpg"] },
    bullets: [
      "__day__Day 4 · Kuta to Ubud",
      "Breakfast at the hotel",
      "transfer::Private transfer to your Ubud hotel",
      "__day__Day 5 · Tirta Empul, Goa Gajah & Tegenungan",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::Tirta Empul Temple, entrance ticket included",
      "activity::Goa Gajah (Elephant Cave), entrance ticket included",
      "activity::Tegenungan Waterfall, entrance ticket included",
      "__day__Day 6 · Besakih Temple & Penglipuran Village",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::Besakih Temple, entrance ticket included",
      "activity::Penglipuran Village, entrance ticket included",
    ],
    accommodation: {
      name: "Alam Puisi villa or similar",
      description: "3 nights · Breakfast · 1 Bedroom Pool Villa · 4★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/alam-puisi-villa/2.jpg", "/bali-media/hotels/alam-puisi-villa/1.jpg"],
      similar: [],
    },
    activities: [
      { name: "Tirta Empul Temple", day: 5, includes: ["Entrance ticket to Tirta Empul Temple", "Sightseeing at the holy spring temple"], optional: false, image: P.i_T045, description: "A holy spring temple where Balinese Hindus come to bathe in the purifying waters." },
      { name: "Goa Gajah (Elephant Cave)", day: 5, includes: ["Entrance ticket to Goa Gajah (Elephant Cave)", "Sightseeing at the ancient rock-cut sanctuary"], optional: false, image: P.i_T012, description: "An ancient rock-cut sanctuary near Ubud, its carved entrance said to resemble an elephant's face." },
      { name: "Tegenungan Waterfall", day: 5, includes: ["Entrance ticket to Tegenungan Waterfall", "Viewpoints from the top and bottom of the falls"], optional: false, image: P.i_T043, description: "A broad, accessible waterfall just outside Ubud, with viewpoints from the top and bottom." },
      { name: "Besakih Temple", day: 6, includes: ["Entrance ticket to Besakih Temple", "Sightseeing across Bali’s largest and holiest temple complex"], optional: false, image: P.i_T007, description: "Bali's largest and holiest temple complex, spread across the slopes of Mount Agung." },
      { name: "Penglipuran Village", day: 6, includes: ["Entrance ticket to Penglipuran Village", "Sightseeing through the traditional, car-free village lane"], optional: false, image: P.i_T054, description: "A traditional Balinese village known for its uniform architecture and car-free central lane." },
    ],
    program: { name: "Ubud", description: "3 nights in Ubud with Tirta Empul Temple, Goa Gajah (Elephant Cave) and Tegenungan Waterfall.", image: P.i_T045 },
  },
  {
    letter: "C", name: "Seminyak", dayLabel: "Day 7 to 10",
    images: [P.i_A140, P.i_A025],
    dayImages: { 7: ["/bali-media/hotels/impiana-villa/2.jpg", "/bali-media/destinations/seminyak/10.jpg", "/bali-media/destinations/seminyak/7.jpg"], 8: ["/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg", "/bali-media/destinations/seminyak/2.jpg"], 9: ["/bali-media/activities/west-nusa-penida-island-tour-without-snorkelling/1.jpg", "/bali-media/activities/west-nusa-penida-island-tour-without-snorkelling/2.webp", "/bali-media/activities/west-nusa-penida-island-tour-without-snorkelling/3.jpg"], 10: ["/bali-media/hotels/impiana-villa/1.jpg", "/bali-media/destinations/seminyak/3.jpg", "/bali-media/destinations/seminyak/1.jpg"] },
    bullets: [
      "__day__Day 7 · Ubud to Seminyak",
      "Breakfast at the hotel",
      "transfer::Private transfer to your Seminyak hotel",
      "__day__Day 8 · Jimbaran candlelight dinner",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 6 hours",
      "activity::Jimbaran Candlelight Dinner",
      "__day__Day 9 · West Nusa Penida escape",
      "Breakfast at the hotel",
      "activity::West Nusa Penida Island Tour",
      "__day__Day 10 · Departure from Bali",
      "Breakfast at the hotel",
      "transfer::Private transfer to Denpasar Airport",
    ],
    accommodation: {
      name: "Aldeoz Grand Kancana Villa or similar",
      description: "3 nights · Breakfast · 1 Bedroom Pool Villa · 4★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/aldeoz-grand-kancana-villa/2.jpg", "/bali-media/hotels/aldeoz-grand-kancana-villa/1.webp"],
      similar: [],
    },
    activities: [
      { name: "Jimbaran Candlelight Dinner", day: 8, includes: ["Candlelit table set up on Jimbaran Beach", "Dinner included; wine is not"], optional: false, image: P.i_A140, description: "Dinner set up right on the sand at Jimbaran Beach, with the sound of the waves close by. Dinner included; wine is not." },
      { name: "West Nusa Penida Island Tour", day: 9, includes: ["Sightseeing at Kelingking Beach, Broken Beach, Angel’s Billabong and Crystal Bay", "Local island transfers by private vehicle", "A simple local lunch"], optional: false, image: P.i_A025, description: "A full-day speedboat trip to Nusa Penida's west coast. Kelingking Beach for its T-rex-shaped cliff, the natural arch at Broken Beach, the rock pool at Angel's Billabong, and Crystal Bay to finish." },
    ],
    program: { name: "Seminyak", description: "3 nights in Seminyak with Jimbaran Candlelight Dinner and West Nusa Penida Island Tour.", image: P.i_A140 },
  },
];

const detail = {
  slug: "bali-villa-candlelight-r08-09-4s",
  ctaHref: '/l/bali/enquiry/passengers/',
  cta: 'Design Your Escape',
  sub: 'Your travel plan, no obligation and tailor made',
  banner: 'Worry free planning: flexible rebooking and cancellation options on your land programme.',
  title: "Bali Villa Candlelight: Kuta, Ubud and Seminyak",
  shortTitle: "Bali Villa Candlelight: Kuta, Ubud and Seminyak",
  alt: "Bali Villa Candlelight: Kuta, Ubud and Seminyak — Bali",
  days: "10 days / 9 nights",
  stations: "3 stops",
  transport: 'Private air conditioned car with driver for every transfer and sightseeing day',
  tag: "Honeymoon",
  tags: ['Honeymoon', 'Culture'],
  price: 58930,
  live: "bali-villa-candlelight-r08-09-4s",
  fixedDiscountPercent: 10,
  routeLabel: 'This holiday takes you to',
  routeCities: ["Kuta", "Ubud", "Seminyak"],
  stats: { days: 10, cities: 3, hotels: 3, activities: 11, transfers: 8, tickets: 8 },
  meals: ["Daily breakfast at your Kuta hotel", "Daily breakfast at your Ubud hotel", "Daily breakfast at your Seminyak hotel", "Other lunches and dinners are not included, so you can try Bali's caf\u00e9s and warungs"],
  vehicles: [[2, 'Toyota Avanza or Daihatsu Xenia'], [5, 'Toyota Innova Reborn'], [10, 'Toyota Hiace']],
  transferDetails: [
    { day: 1, title: "Private transfer to your Kuta hotel", from: "Denpasar Airport", to: "Kuta Hotel", note: "Meet and greet at arrivals" },
    { day: 3, title: "Private car at your disposal for 12 hours", from: "Your Kuta hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 4, title: "Private transfer to your Ubud hotel", from: "Kuta Hotel", to: "Ubud Hotel", note: "Door to door, hotel to hotel" },
    { day: 5, title: "Private car at your disposal for 12 hours", from: "Your Ubud hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 6, title: "Private car at your disposal for 12 hours", from: "Your Ubud hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 7, title: "Private transfer to your Seminyak hotel", from: "Ubud Hotel", to: "Seminyak Hotel", note: "Door to door, hotel to hotel" },
    { day: 8, title: "Private car at your disposal for 6 hours", from: "Your Seminyak hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 10, title: "Private transfer to Denpasar Airport", from: "Seminyak Hotel", to: "Denpasar Airport", note: "Pick-up timed to your flight" },
  ],
  mealsByDay: [
    { day: 2, text: "Breakfast at your Kuta hotel" },
    { day: 3, text: "Breakfast at your Kuta hotel" },
    { day: 4, text: "Breakfast at your Ubud hotel" },
    { day: 5, text: "Breakfast at your Ubud hotel" },
    { day: 6, text: "Breakfast at your Ubud hotel" },
    { day: 7, text: "Breakfast at your Seminyak hotel" },
    { day: 8, text: "Breakfast at your Seminyak hotel, dinner included today" },
    { day: 9, text: "Breakfast at your Seminyak hotel" },
    { day: 10, text: "Breakfast at your Seminyak hotel" },
  ],
  mealsNote: 'Lunches and dinners other than any stated above are not included, so you can try Bali\'s cafés and warungs at your own pace.',
  gallery: heroGallery,
  services: [
    ["3 hotels", 'Accommodation'],
    ["11 experiences", 'Activities'],
    ["8 transfers", 'Transport'],
    ["9 meals", 'Meals'],
    ['24/7 support', '24/7 Support'],
    ['Customisation', 'Customise', 'Expert customisation'],
  ],
  expert: {
    name: 'Ananya', image: '/team/asia-2.webp', role: 'Bali expert at Hi Tours', createdBy: 'Trip created by',
    quote: "The route threads together Kuta, Ubud and Seminyak over 10 days, starting with 3 nights in Kuta. The highlights are Kintamani, Ubud and the Bali Swing and GWK Cultural Park, and there's still enough breathing room to actually enjoy Kuta.",
    quoteMore: "The single swing at Desa Swing moves fast, so hand your camera to your driver before you get on if you want a photo.",
    more: 'Read more', less: 'Read less',
  },
};

const route = { stops };
const notIncluded = "Not included: international flights; Bali visa on arrival and tourist levy; lunches and dinners other than any stated; travel insurance; tips and personal expenses.";
const glance = {
  h2: 'Tour summary',
  short: "10 days in 3 parts: 3 nights in Kuta with Kintamani, Ubud and the Bali Swing and GWK Cultural Park, then 3 nights in Ubud with Tirta Empul Temple and Goa Gajah (Elephant Cave), then 3 nights in Seminyak with Jimbaran Candlelight Dinner and West Nusa Penida Island Tour.",
  readMore: 'Read more', readLess: 'Read less', hide: 'Hide tour summary',
  intro: "Included: 3 nights in Kuta Central Park (Superior Room); 3 nights in Alam Puisi villa (1 Bedroom Pool Villa); 3 nights in Aldeoz Grand Kancana Villa (1 Bedroom Pool Villa) with daily breakfast; all listed activities and entrance tickets; all transfers by private car.",
  intro2: notIncluded,
  accommodationHeading: 'Hotel', highlightsHeading: 'Key highlights', dayHeading: 'Day', routeHeading: 'Route',
  days: [
    { title: "Day 1: Arrival in Kuta", text: "Denpasar Airport → Kuta", hotel: "Kuta Central Park or similar", highlights: ["Airport transfer", "Evening at leisure"] },
    { title: "Day 2: Kintamani, Ubud & Desa Swing", text: "Kuta → Kintamani → Kuta", hotel: "Kuta Central Park or similar", highlights: ["Breakfast", "Kintamani, Ubud and the Bali Swing"] },
    { title: "Day 3: South Bali: GWK, Uluwatu & Kecak", text: "Kuta → GWK → Uluwatu → Kuta", hotel: "Kuta Central Park or similar", highlights: ["Breakfast", "GWK Cultural Park", "Uluwatu Temple", "Kecak Fire Dance"] },
    { title: "Day 4: Kuta to Ubud", text: "Kuta → Ubud", hotel: "Kuta Central Park or similar", highlights: ["Breakfast", "Transfer to Ubud", "Evening at leisure"] },
    { title: "Day 5: Tirta Empul, Goa Gajah & Tegenungan", text: "Ubud → Tirta Empul → Goa Gajah → Tegenungan → Ubud", hotel: "Alam Puisi villa or similar", highlights: ["Breakfast", "Tirta Empul Temple", "Goa Gajah (Elephant Cave)", "Tegenungan Waterfall"] },
    { title: "Day 6: Besakih Temple & Penglipuran Village", text: "Ubud → Besakih → Penglipuran → Ubud", hotel: "Alam Puisi villa or similar", highlights: ["Breakfast", "Besakih Temple", "Penglipuran Village"] },
    { title: "Day 7: Ubud to Seminyak", text: "Ubud → Seminyak", hotel: "Alam Puisi villa or similar", highlights: ["Breakfast", "Transfer to Seminyak", "Evening at leisure"] },
    { title: "Day 8: Jimbaran candlelight dinner", text: "Seminyak → Jimbaran → Seminyak", hotel: "Aldeoz Grand Kancana Villa or similar", highlights: ["Breakfast", "Jimbaran Candlelight Dinner"] },
    { title: "Day 9: West Nusa Penida escape", text: "Seminyak → Nusa Penida → Seminyak", hotel: "Aldeoz Grand Kancana Villa or similar", highlights: ["Breakfast", "West Nusa Penida Island Tour"] },
    { title: "Day 10: Departure from Bali", text: "Seminyak → Denpasar Airport", hotel: "No overnight stay", highlights: ["Breakfast", "Airport transfer"] },
  ],
  outro: notIncluded,
};

const crumbs = [
  { label: 'Destinations', href: '/#destinations' },
  { label: 'Asia', href: '/asia' },
  { label: 'Bali', href: '/asia/bali' },
  { label: detail.title },
];

export const baliVillaCandlelightKutaUbudSeminyakR08N09S4BySlug = { [detail.slug]: { detail, route, glance, crumbs } };

export const baliVillaCandlelightKutaUbudSeminyakR08N09S4Product = {
  slug: "book/bali-villa-candlelight-r08-09-4s", liveKey: "bali-villa-candlelight-r08-09-4s", places: ["Kuta", "Ubud", "Seminyak"], href: "/asia/book/bali-villa-candlelight-r08-09-4s",
  tag: detail.tag, styles: detail.tags, title: detail.title, alt: detail.alt,
  days: 10, stops: 3, hotels: 3, cities: 3, activities: 11, transfers: 8, meals: 9,
  price: 58930, noSale: true, fixedDiscountPercent: 10, images: cardImages, stars: [4],
};
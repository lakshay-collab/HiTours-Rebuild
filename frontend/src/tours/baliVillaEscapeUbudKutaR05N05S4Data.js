// Bali Villa Escape: Ubud and Kuta: 5 nights, priced live from the supplier data (see backend/bali10_live.py).
// Source package id bali-villa-escape-r05-05-4s from the Bali_Book_and_Go supplier import.
const stored = (url) => `${process.env.REACT_APP_BACKEND_URL}/api/media?u=${encodeURIComponent(url)}`;
const img = (p) => stored(`https://media1.thrillophilia.com/filestore/${p}?w=1400&dpr=1`);
const DAY_MARK = '__day__';

const P = {
  i_A084: "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg",
  i_A140: "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg",
  i_T051: "/bali-media/tickets/uluwatu-temple/1.jpg",
  i_T061: "/bali-media/tickets/kecak-dance/1.jpeg",
  i_T062: "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg",
};

const heroGallery = ["/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/3.jpg", "/bali-media/tickets/uluwatu-temple/2.jpeg", "/bali-media/tickets/kecak-dance/2.jpeg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg"];
const cardImages = ["/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/3.jpg", "/bali-media/tickets/uluwatu-temple/2.jpeg"];

const stops = [
  {
    letter: "A", name: "Ubud", dayLabel: "Day 1 to 3",
    images: [P.i_A084],
    dayImages: { 1: ["/bali-media/destinations/ubud/5.jpg", "/bali-media/hotels/alam-puisi-villa/2.jpg", "/bali-media/hotels/alam-puisi-villa/1.jpg"], 2: ["/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/3.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/1.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg"], 3: ["/bali-media/hotels/kuta-central-park/2.jpg", "/bali-media/hotels/kuta-central-park/1.jpg", "/bali-media/destinations/kuta/8.jpg"] },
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
    letter: "B", name: "Kuta", dayLabel: "Day 3 to 6",
    images: [P.i_T062, P.i_T051, P.i_T061, P.i_A140],
    dayImages: { 3: ["/bali-media/tickets/legian-beach/1.jpg", "/bali-media/destinations/kuta/4.jpg", "/bali-media/tickets/kuta-beach/2.jpg"], 4: ["/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg", "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg", "/bali-media/tickets/uluwatu-temple/1.jpg", "/bali-media/tickets/uluwatu-temple/2.jpeg"], 5: ["/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg", "/bali-media/destinations/kuta/2.jpg"], 6: ["/bali-media/destinations/kuta/10.jpg", "/bali-media/destinations/kuta/6.jpg", "/bali-media/destinations/kuta/5.jpg"] },
    bullets: [
      "__day__Day 3 · Ubud to Kuta",
      "Breakfast at the hotel",
      "transfer::Private transfer to your Kuta hotel",
      "__day__Day 4 · South Bali: GWK, Uluwatu & Kecak",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::GWK Cultural Park, entrance ticket included",
      "activity::Uluwatu Temple, entrance ticket included",
      "activity::Kecak Fire Dance, entrance ticket included",
      "__day__Day 5 · Jimbaran candlelight dinner",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 6 hours",
      "activity::Jimbaran Candlelight Dinner",
      "__day__Day 6 · Departure from Bali",
      "Breakfast at the hotel",
      "transfer::Private transfer to Denpasar Airport",
    ],
    accommodation: {
      name: "Kuta Central Park or similar",
      description: "3 nights · Breakfast · Superior Room · 4★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/kuta-central-park/2.jpg", "/bali-media/hotels/kuta-central-park/1.jpg"],
      similar: [{ name: "Bliss Surfer Hotel", stars: 4, room: "Deluxe Room", image: "/bali-media/hotels/bliss-surfer/2.jpg" }, { name: "Golden Tulip Jineng Resort", stars: 4, room: "Deluxe City View", image: "/bali-media/hotels/golden-tulip-jineng-resort/1.jpg" }, { name: "Risata Resort and Spa", stars: 4, room: "Superior Room", image: "/bali-media/hotels/risata-resort-and-spa/2.jpg" }],
    },
    activities: [
      { name: "GWK Cultural Park", day: 4, includes: ["Entrance ticket to Garuda Wisnu Kencana (GWK) Cultural Park", "Sightseeing around the giant Garuda statue and grounds"], optional: false, image: P.i_T062, description: "Home to the giant Garuda Wisnu Kencana statue and a wide cultural park with Balinese performances." },
      { name: "Uluwatu Temple", day: 4, includes: ["Entrance ticket to Uluwatu Temple", "Sightseeing at the clifftop sea temple"], optional: false, image: P.i_T051, description: "A sea temple perched on a cliff above the surf, one of Bali's most photographed sights." },
      { name: "Kecak Fire Dance", day: 4, includes: ["Pre-booked entry to the Kecak fire dance", "Reserved seating in the temple amphitheatre"], optional: false, image: P.i_T061, description: "A traditional Balinese dance performed by firelight in the temple amphitheatre, with a chanting chorus in place of instruments." },
      { name: "Jimbaran Candlelight Dinner", day: 5, includes: ["Candlelit table set up on Jimbaran Beach", "Dinner included; wine is not"], optional: false, image: P.i_A140, description: "Dinner set up right on the sand at Jimbaran Beach, with the sound of the waves close by. Dinner included; wine is not." },
    ],
    program: { name: "Kuta", description: "3 nights in Kuta with GWK Cultural Park, Uluwatu Temple and Kecak Fire Dance.", image: P.i_T062 },
  },
];

const detail = {
  slug: "bali-villa-escape-r05-05-4s",
  ctaHref: '/l/bali/enquiry/passengers/',
  cta: 'Design Your Escape',
  sub: 'Your travel plan, no obligation and tailor made',
  banner: 'Worry free planning: flexible rebooking and cancellation options on your land programme.',
  title: "Bali Villa Escape: Ubud and Kuta",
  shortTitle: "Bali Villa Escape: Ubud and Kuta",
  alt: "Bali Villa Escape: Ubud and Kuta — Bali",
  days: "6 days / 5 nights",
  stations: "2 stops",
  transport: 'Private air conditioned car with driver for every transfer and sightseeing day',
  tag: "Honeymoon",
  tags: ['Honeymoon', 'Culture'],
  price: 27250,
  live: "bali-villa-escape-r05-05-4s",
  fixedDiscountPercent: 10,
  routeLabel: 'This holiday takes you to',
  routeCities: ["Ubud", "Kuta"],
  stats: { days: 6, cities: 2, hotels: 2, activities: 5, transfers: 5, tickets: 3 },
  meals: ["Daily breakfast at your Ubud hotel", "Daily breakfast at your Kuta hotel", "Other lunches and dinners are not included, so you can try Bali's caf\u00e9s and warungs"],
  vehicles: [[2, 'Toyota Avanza or Daihatsu Xenia'], [5, 'Toyota Innova Reborn'], [10, 'Toyota Hiace']],
  transferDetails: [
    { day: 1, title: "Private transfer to your Ubud hotel", from: "Denpasar Airport", to: "Ubud Hotel", note: "Meet and greet at arrivals" },
    { day: 3, title: "Private transfer to your Kuta hotel", from: "Ubud Hotel", to: "Kuta Hotel", note: "Door to door, hotel to hotel" },
    { day: 4, title: "Private car at your disposal for 12 hours", from: "Your Kuta hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 5, title: "Private car at your disposal for 6 hours", from: "Your Kuta hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 6, title: "Private transfer to Denpasar Airport", from: "Kuta Hotel", to: "Denpasar Airport", note: "Pick-up timed to your flight" },
  ],
  mealsByDay: [
    { day: 2, text: "Breakfast at your Ubud hotel" },
    { day: 3, text: "Breakfast at your Kuta hotel" },
    { day: 4, text: "Breakfast at your Kuta hotel" },
    { day: 5, text: "Breakfast at your Kuta hotel, dinner included today" },
    { day: 6, text: "Breakfast at your Kuta hotel" },
  ],
  mealsNote: 'Lunches and dinners other than any stated above are not included, so you can try Bali\'s cafés and warungs at your own pace.',
  gallery: heroGallery,
  services: [
    ["2 hotels", 'Accommodation'],
    ["5 experiences", 'Activities'],
    ["5 transfers", 'Transport'],
    ["5 meals", 'Meals'],
    ['24/7 support', '24/7 Support'],
    ['Customisation', 'Customise', 'Expert customisation'],
  ],
  expert: {
    name: 'Ananya', image: '/team/asia-2.webp', role: 'Bali expert at Hi Tours', createdBy: 'Trip created by',
    quote: "6 days across 2 stops — Ubud and Kuta — paced so you settle in rather than rush between hotels. The highlights are Kintamani, Ubud and the Bali Swing and GWK Cultural Park, and there's still enough breathing room to actually enjoy Kuta.",
    quoteMore: "The single swing at Desa Swing moves fast, so hand your camera to your driver before you get on if you want a photo.",
    more: 'Read more', less: 'Read less',
  },
};

const route = { stops };
const notIncluded = "Not included: international flights; Bali visa on arrival and tourist levy; lunches and dinners other than any stated; travel insurance; tips and personal expenses.";
const glance = {
  h2: 'Tour summary',
  short: "6 days in 2 parts: 2 nights in Ubud with Kintamani, Ubud and the Bali Swing, then 3 nights in Kuta with GWK Cultural Park and Uluwatu Temple.",
  readMore: 'Read more', readLess: 'Read less', hide: 'Hide tour summary',
  intro: "Included: 2 nights in Alam Puisi villa (1 Bedroom Pool Villa); 3 nights in Kuta Central Park (Superior Room) with daily breakfast; all listed activities and entrance tickets; all transfers by private car.",
  intro2: notIncluded,
  accommodationHeading: 'Hotel', highlightsHeading: 'Key highlights', dayHeading: 'Day', routeHeading: 'Route',
  days: [
    { title: "Day 1: Arrival in Ubud", text: "Denpasar Airport → Ubud", hotel: "Alam Puisi villa or similar", highlights: ["Airport transfer", "Evening at leisure"] },
    { title: "Day 2: Kintamani, Ubud & Desa Swing", text: "Ubud → Kintamani → Ubud", hotel: "Alam Puisi villa or similar", highlights: ["Breakfast", "Kintamani, Ubud and the Bali Swing"] },
    { title: "Day 3: Ubud to Kuta", text: "Ubud → Kuta", hotel: "Alam Puisi villa or similar", highlights: ["Breakfast", "Transfer to Kuta", "Evening at leisure"] },
    { title: "Day 4: South Bali: GWK, Uluwatu & Kecak", text: "Kuta → GWK → Uluwatu → Kuta", hotel: "Kuta Central Park or similar", highlights: ["Breakfast", "GWK Cultural Park", "Uluwatu Temple", "Kecak Fire Dance"] },
    { title: "Day 5: Jimbaran candlelight dinner", text: "Kuta → Jimbaran → Kuta", hotel: "Kuta Central Park or similar", highlights: ["Breakfast", "Jimbaran Candlelight Dinner"] },
    { title: "Day 6: Departure from Bali", text: "Kuta → Denpasar Airport", hotel: "No overnight stay", highlights: ["Breakfast", "Airport transfer"] },
  ],
  outro: notIncluded,
};

const crumbs = [
  { label: 'Destinations', href: '/#destinations' },
  { label: 'Asia', href: '/asia' },
  { label: 'Bali', href: '/asia/bali' },
  { label: detail.title },
];

export const baliVillaEscapeUbudKutaR05N05S4BySlug = { [detail.slug]: { detail, route, glance, crumbs } };

export const baliVillaEscapeUbudKutaR05N05S4Product = {
  slug: "book/bali-villa-escape-r05-05-4s", liveKey: "bali-villa-escape-r05-05-4s", places: ["Ubud", "Kuta"], href: "/asia/book/bali-villa-escape-r05-05-4s",
  tag: detail.tag, styles: detail.tags, title: detail.title, alt: detail.alt,
  days: 6, stops: 2, hotels: 2, cities: 2, activities: 5, transfers: 5, meals: 5,
  price: 27250, noSale: true, fixedDiscountPercent: 10, images: cardImages, stars: [4],
};
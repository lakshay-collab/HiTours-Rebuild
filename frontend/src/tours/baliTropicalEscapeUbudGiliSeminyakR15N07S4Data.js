// Bali Tropical Escape: Ubud, Gili and Seminyak: 7 nights, priced live from the supplier data (see backend/bali10_live.py).
// Source package id bali-tropical-escape-r15-07-4s from the Bali_Book_and_Go supplier import.
const stored = (url) => `${process.env.REACT_APP_BACKEND_URL}/api/media?u=${encodeURIComponent(url)}`;
const img = (p) => stored(`https://media1.thrillophilia.com/filestore/${p}?w=1400&dpr=1`);
const DAY_MARK = '__day__';

const P = {
  i_A084: "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/1.jpg",
  i_A140: "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg",
  i_T051: "/bali-media/tickets/uluwatu-temple/2.jpeg",
  i_T061: "/bali-media/tickets/kecak-dance/2.jpeg",
  i_T062: "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg",
};

const heroGallery = ["/bali-media/tickets/uluwatu-temple/1.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg", "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg", "/bali-media/tickets/kecak-dance/1.jpeg"];
const cardImages = ["/bali-media/tickets/uluwatu-temple/1.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg", "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg"];

const stops = [
  {
    letter: "A", name: "Ubud", dayLabel: "Day 1 to 3",
    images: [P.i_A084],
    dayImages: { 1: ["/bali-media/destinations/ubud/9.jpg", "/bali-media/hotels/alam-puisi-villa/2.jpg", "/bali-media/hotels/alam-puisi-villa/1.jpg"], 2: ["/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/3.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/1.jpg", "/bali-media/activities/full-day-kintamani-volcano-ubud-tour-and-desa-swing/2.jpg"], 3: ["/bali-media/hotels/aston-sunset-gili/2.jpg", "/bali-media/hotels/aston-sunset-gili/1.jpg", "/bali-media/destinations/gili/3.jpg"] },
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
    letter: "B", name: "Gili", dayLabel: "Day 3 to 5",
    images: [],
    dayImages: { 3: ["/bali-media/destinations/gili/5.jpg", "/bali-media/hotels/jambuluwuk-oceano-gili-trawangan-resort/2.jpg", "/bali-media/destinations/gili/1.jpg"], 4: ["/bali-media/destinations/gili/9.jpg", "/bali-media/destinations/gili/4.jpg", "/bali-media/destinations/gili/12.jpg"], 5: ["/bali-media/hotels/aldeoz-grand-kancana-villa/2.jpg", "/bali-media/hotels/aldeoz-grand-kancana-villa/1.webp", "/bali-media/destinations/seminyak/8.jpg"] },
    bullets: [
      "__day__Day 3 · Ubud to Gili",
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
    letter: "C", name: "Seminyak", dayLabel: "Day 5 to 8",
    images: [P.i_A140, P.i_T062, P.i_T051, P.i_T061],
    dayImages: { 5: ["/bali-media/hotels/impiana-villa/2.jpg", "/bali-media/destinations/seminyak/10.jpg", "/bali-media/destinations/seminyak/7.jpg"], 6: ["/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg", "/bali-media/destinations/seminyak/2.jpg"], 7: ["/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg", "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg", "/bali-media/tickets/uluwatu-temple/1.jpg", "/bali-media/tickets/uluwatu-temple/2.jpeg"], 8: ["/bali-media/hotels/impiana-villa/1.jpg", "/bali-media/destinations/seminyak/3.jpg", "/bali-media/destinations/seminyak/1.jpg"] },
    bullets: [
      "__day__Day 5 · Gili to Seminyak",
      "Breakfast at the hotel",
      "transfer::Speedboat and road transfer to your Seminyak hotel",
      "__day__Day 6 · Jimbaran candlelight dinner",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 6 hours",
      "activity::Jimbaran Candlelight Dinner",
      "__day__Day 7 · South Bali: GWK, Uluwatu & Kecak",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::GWK Cultural Park, entrance ticket included",
      "activity::Uluwatu Temple, entrance ticket included",
      "activity::Kecak Fire Dance, entrance ticket included",
      "__day__Day 8 · Departure from Bali",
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
      { name: "Jimbaran Candlelight Dinner", day: 6, includes: ["Candlelit table set up on Jimbaran Beach", "Dinner included; wine is not"], optional: false, image: P.i_A140, description: "Dinner set up right on the sand at Jimbaran Beach, with the sound of the waves close by. Dinner included; wine is not." },
      { name: "GWK Cultural Park", day: 7, includes: ["Entrance ticket to Garuda Wisnu Kencana (GWK) Cultural Park", "Sightseeing around the giant Garuda statue and grounds"], optional: false, image: P.i_T062, description: "Home to the giant Garuda Wisnu Kencana statue and a wide cultural park with Balinese performances." },
      { name: "Uluwatu Temple", day: 7, includes: ["Entrance ticket to Uluwatu Temple", "Sightseeing at the clifftop sea temple"], optional: false, image: P.i_T051, description: "A sea temple perched on a cliff above the surf, one of Bali's most photographed sights." },
      { name: "Kecak Fire Dance", day: 7, includes: ["Pre-booked entry to the Kecak fire dance", "Reserved seating in the temple amphitheatre"], optional: false, image: P.i_T061, description: "A traditional Balinese dance performed by firelight in the temple amphitheatre, with a chanting chorus in place of instruments." },
    ],
    program: { name: "Seminyak", description: "3 nights in Seminyak with Jimbaran Candlelight Dinner, GWK Cultural Park and Uluwatu Temple.", image: P.i_A140 },
  },
];

const detail = {
  slug: "bali-tropical-escape-r15-07-4s",
  ctaHref: '/l/bali/enquiry/passengers/',
  cta: 'Design Your Escape',
  sub: 'Your travel plan, no obligation and tailor made',
  banner: 'Worry free planning: flexible rebooking and cancellation options on your land programme.',
  title: "Bali Tropical Escape: Ubud, Gili and Seminyak",
  shortTitle: "Bali Tropical Escape: Ubud, Gili and Seminyak",
  alt: "Bali Tropical Escape: Ubud, Gili and Seminyak — Bali",
  days: "8 days / 7 nights",
  stations: "3 stops",
  transport: 'Private air conditioned car with driver for every transfer and sightseeing day',
  tag: "Honeymoon",
  tags: ['Honeymoon', 'Culture'],
  price: 42700,
  live: "bali-tropical-escape-r15-07-4s",
  fixedDiscountPercent: 10,
  routeLabel: 'This holiday takes you to',
  routeCities: ["Ubud", "Gili", "Seminyak"],
  stats: { days: 8, cities: 3, hotels: 3, activities: 5, transfers: 6, tickets: 3 },
  meals: ["Daily breakfast at your Ubud hotel", "Daily breakfast at your Gili hotel", "Daily breakfast at your Seminyak hotel", "Other lunches and dinners are not included, so you can try Bali's caf\u00e9s and warungs"],
  vehicles: [[2, 'Toyota Avanza or Daihatsu Xenia'], [5, 'Toyota Innova Reborn'], [10, 'Toyota Hiace']],
  transferDetails: [
    { day: 1, title: "Private transfer to your Ubud hotel", from: "Denpasar Airport", to: "Ubud Hotel", note: "Meet and greet at arrivals" },
    { day: 3, title: "Speedboat and road transfer to your Gili Trawangan hotel", from: "Ubud hotel", to: "Gili Trawangan hotel", note: "Includes the mainland road journey and the boat crossing" },
    { day: 5, title: "Speedboat and road transfer to your Seminyak hotel", from: "Gili Trawangan hotel", to: "Seminyak hotel", note: "Includes the mainland road journey and the boat crossing" },
    { day: 6, title: "Private car at your disposal for 6 hours", from: "Your Seminyak hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 7, title: "Private car at your disposal for 12 hours", from: "Your Seminyak hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 8, title: "Private transfer to Denpasar Airport", from: "Seminyak Hotel", to: "Denpasar Airport", note: "Pick-up timed to your flight" },
  ],
  mealsByDay: [
    { day: 2, text: "Breakfast at your Ubud hotel" },
    { day: 3, text: "Breakfast at your Gili hotel" },
    { day: 4, text: "Breakfast at your Gili hotel" },
    { day: 5, text: "Breakfast at your Seminyak hotel" },
    { day: 6, text: "Breakfast at your Seminyak hotel, dinner included today" },
    { day: 7, text: "Breakfast at your Seminyak hotel" },
    { day: 8, text: "Breakfast at your Seminyak hotel" },
  ],
  mealsNote: 'Lunches and dinners other than any stated above are not included, so you can try Bali\'s cafés and warungs at your own pace.',
  gallery: heroGallery,
  services: [
    ["3 hotels", 'Accommodation'],
    ["5 experiences", 'Activities'],
    ["6 transfers", 'Transport'],
    ["7 meals", 'Meals'],
    ['24/7 support', '24/7 Support'],
    ['Customisation', 'Customise', 'Expert customisation'],
  ],
  expert: {
    name: 'Ananya', image: '/team/asia-2.webp', role: 'Bali expert at Hi Tours', createdBy: 'Trip created by',
    quote: "The route threads together Ubud, Gili and Seminyak over 8 days, starting with 2 nights in Ubud. Expect Kintamani, Ubud and the Bali Swing and Jimbaran Candlelight Dinner along the way, with real downtime between the sightseeing days.",
    quoteMore: "The single swing at Desa Swing moves fast, so hand your camera to your driver before you get on if you want a photo.",
    more: 'Read more', less: 'Read less',
  },
};

const route = { stops };
const notIncluded = "Not included: international flights; Bali visa on arrival and tourist levy; lunches and dinners other than any stated; travel insurance; tips and personal expenses.";
const glance = {
  h2: 'Tour summary',
  short: "8 days in 3 parts: 2 nights in Ubud with Kintamani, Ubud and the Bali Swing, then 2 nights in Gili, then 3 nights in Seminyak with Jimbaran Candlelight Dinner and GWK Cultural Park.",
  readMore: 'Read more', readLess: 'Read less', hide: 'Hide tour summary',
  intro: "Included: 2 nights in Alam Puisi villa (1 Bedroom Pool Villa); 2 nights in Aston Sunset Gili (Deluxe Garden View); 3 nights in Aldeoz Grand Kancana Villa (1 Bedroom Pool Villa) with daily breakfast; all listed activities and entrance tickets; all transfers by private car.",
  intro2: notIncluded,
  accommodationHeading: 'Hotel', highlightsHeading: 'Key highlights', dayHeading: 'Day', routeHeading: 'Route',
  days: [
    { title: "Day 1: Arrival in Ubud", text: "Denpasar Airport → Ubud", hotel: "Alam Puisi villa or similar", highlights: ["Airport transfer", "Evening at leisure"] },
    { title: "Day 2: Kintamani, Ubud & Desa Swing", text: "Ubud → Kintamani → Ubud", hotel: "Alam Puisi villa or similar", highlights: ["Breakfast", "Kintamani, Ubud and the Bali Swing"] },
    { title: "Day 3: Ubud to Gili", text: "Ubud → Gili Trawangan", hotel: "Alam Puisi villa or similar", highlights: ["Breakfast", "Transfer to Gili", "Evening at leisure"] },
    { title: "Day 4: Day at leisure", text: "Gili", hotel: "Aston Sunset Gili or similar", highlights: ["Breakfast", "Day at leisure"] },
    { title: "Day 5: Gili to Seminyak", text: "Gili Trawangan → Seminyak", hotel: "Aston Sunset Gili or similar", highlights: ["Breakfast", "Transfer to Seminyak", "Evening at leisure"] },
    { title: "Day 6: Jimbaran candlelight dinner", text: "Seminyak → Jimbaran → Seminyak", hotel: "Aldeoz Grand Kancana Villa or similar", highlights: ["Breakfast", "Jimbaran Candlelight Dinner"] },
    { title: "Day 7: South Bali: GWK, Uluwatu & Kecak", text: "Seminyak → GWK → Uluwatu → Seminyak", hotel: "Aldeoz Grand Kancana Villa or similar", highlights: ["Breakfast", "GWK Cultural Park", "Uluwatu Temple", "Kecak Fire Dance"] },
    { title: "Day 8: Departure from Bali", text: "Seminyak → Denpasar Airport", hotel: "No overnight stay", highlights: ["Breakfast", "Airport transfer"] },
  ],
  outro: notIncluded,
};

const crumbs = [
  { label: 'Destinations', href: '/#destinations' },
  { label: 'Asia', href: '/asia' },
  { label: 'Bali', href: '/asia/bali' },
  { label: detail.title },
];

export const baliTropicalEscapeUbudGiliSeminyakR15N07S4BySlug = { [detail.slug]: { detail, route, glance, crumbs } };

export const baliTropicalEscapeUbudGiliSeminyakR15N07S4Product = {
  slug: "book/bali-tropical-escape-r15-07-4s", liveKey: "bali-tropical-escape-r15-07-4s", places: ["Ubud", "Gili", "Seminyak"], href: "/asia/book/bali-tropical-escape-r15-07-4s",
  tag: detail.tag, styles: detail.tags, title: detail.title, alt: detail.alt,
  days: 8, stops: 3, hotels: 3, cities: 3, activities: 5, transfers: 6, meals: 7,
  price: 42700, noSale: true, fixedDiscountPercent: 10, images: cardImages, stars: [4],
};
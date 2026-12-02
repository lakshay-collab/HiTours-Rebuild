// Bali Candlelight Honeymoon: Seminyak, Gili and Kuta: 6 nights, priced live from the supplier data (see backend/bali10_live.py).
// Source package id bali-candlelight-honeymoon-r13-06-5s from the Bali_Book_and_Go supplier import.
const stored = (url) => `${process.env.REACT_APP_BACKEND_URL}/api/media?u=${encodeURIComponent(url)}`;
const img = (p) => stored(`https://media1.thrillophilia.com/filestore/${p}?w=1400&dpr=1`);
const DAY_MARK = '__day__';

const P = {
  i_A120: "/bali-media/activities/bali-hai-sunset-dinner-cruise/2.jpg",
  i_A141: "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg",
};

const heroGallery = ["/bali-media/activities/bali-hai-sunset-dinner-cruise/1.jpeg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg", "/bali-media/destinations/seminyak/5.jpg", "/bali-media/destinations/gili/11.jpg", "/bali-media/destinations/kuta/5.jpg"];
const cardImages = ["/bali-media/activities/bali-hai-sunset-dinner-cruise/1.jpeg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg", "/bali-media/destinations/seminyak/5.jpg"];

const stops = [
  {
    letter: "A", name: "Seminyak", dayLabel: "Day 1 to 4",
    images: [P.i_A120, P.i_A141],
    dayImages: { 1: ["/bali-media/destinations/seminyak/9.jpg", "/bali-media/hotels/impiana-villa/2.jpg", "/bali-media/hotels/impiana-villa/1.jpg"], 2: ["/bali-media/activities/bali-hai-sunset-dinner-cruise/2.jpg", "/bali-media/activities/bali-hai-sunset-dinner-cruise/1.jpeg", "/bali-media/destinations/seminyak/5.jpg"], 3: ["/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg", "/bali-media/destinations/seminyak/4.jpg"], 4: ["/bali-media/hotels/jambuluwuk-oceano-gili-trawangan-resort/2.jpg", "/bali-media/hotels/jambuluwuk-oceano-gili-trawangan-resort/1.jpg", "/bali-media/hotels/ombak-sunset/2.jpg"] },
    bullets: [
      "__day__Day 1 · Arrival in Seminyak",
      "transfer::Private transfer to your Seminyak hotel",
      "__day__Day 2 · Bali Hai sunset dinner cruise",
      "Breakfast at the hotel",
      "activity::Bali Hai Sunset Dinner Cruise",
      "__day__Day 3 · Deluxe candlelight dinner",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 6 hours",
      "activity::Jimbaran Candlelight Dinner (Deluxe)",
    ],
    accommodation: {
      name: "Impiana Villa or similar",
      description: "3 nights · Breakfast · 1 Bedroom Pool Villa · 5★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/impiana-villa/2.jpg", "/bali-media/hotels/impiana-villa/1.jpg"],
      similar: [],
    },
    activities: [
      { name: "Bali Hai Sunset Dinner Cruise", day: 2, includes: ["Bali Hai II sunset dinner cruise from Benoa Harbour", "Private round-trip hotel transfers", "Welcome drink and canapés", "International buffet dinner", "Live music and dance performances on board"], optional: false, image: P.i_A120, description: "An evening cruise out of Benoa Harbour with dinner and live music on board as the sun goes down over the water." },
      { name: "Jimbaran Candlelight Dinner (Deluxe)", day: 3, includes: ["Deluxe candlelit table set up on Jimbaran Beach", "Dinner included; wine is not"], optional: false, image: P.i_A141, description: "A deluxe candlelit dinner setup on the sand at Jimbaran Beach, with a more elaborate table and seating. Dinner included; wine is not." },
    ],
    program: { name: "Seminyak", description: "3 nights in Seminyak with Bali Hai Sunset Dinner Cruise and Jimbaran Candlelight Dinner (Deluxe).", image: P.i_A120 },
  },
  {
    letter: "B", name: "Gili", dayLabel: "Day 4 to 6",
    images: [],
    dayImages: { 4: ["/bali-media/destinations/gili/10.jpg", "/bali-media/hotels/ombak-sunset/1.jpg", "/bali-media/destinations/gili/3.jpg"], 5: ["/bali-media/destinations/gili/5.jpg", "/bali-media/hotels/aston-sunset-gili/2.jpg", "/bali-media/destinations/gili/1.jpg"], 6: ["/bali-media/hotels/rama-beach-resort-and-villas/2.jpg", "/bali-media/hotels/rama-beach-resort-and-villas/1.jpg", "/bali-media/destinations/kuta/6.jpg"] },
    bullets: [
      "__day__Day 4 · Seminyak to Gili",
      "Breakfast at the hotel",
      "transfer::Speedboat and road transfer to your Gili Trawangan hotel",
      "__day__Day 5 · Day at leisure",
      "Breakfast at the hotel",
    ],
    accommodation: {
      name: "Jambuluwuk Oceano Gili Trawangan Resort or similar",
      description: "2 nights · Breakfast · Deluxe Garden · 5★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/jambuluwuk-oceano-gili-trawangan-resort/2.jpg", "/bali-media/hotels/jambuluwuk-oceano-gili-trawangan-resort/1.jpg"],
      similar: [],
    },
    activities: [
    ],
    program: { name: "Gili", description: "2 nights in Gili, with hotel-based leisure time.", image: undefined },
  },
  {
    letter: "C", name: "Kuta", dayLabel: "Day 6 to 7",
    images: [],
    dayImages: { 6: ["/bali-media/destinations/kuta/5.jpg", "/bali-media/destinations/kuta/3.jpg", "/bali-media/tickets/kuta-beach/1.jpg"], 7: ["/bali-media/destinations/kuta/1.jpg", "/bali-media/tickets/legian-beach/2.jpg", "/bali-media/destinations/kuta/7.jpg"] },
    bullets: [
      "__day__Day 6 · Gili to Kuta",
      "Breakfast at the hotel",
      "transfer::Speedboat and road transfer to your Kuta hotel",
      "__day__Day 7 · Departure from Bali",
      "Breakfast at the hotel",
      "transfer::Private transfer to Denpasar Airport",
    ],
    accommodation: {
      name: "Rama Beach Resort & Villas or similar",
      description: "1 nights · Breakfast · Deluxe Room · 5★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/rama-beach-resort-and-villas/2.jpg", "/bali-media/hotels/rama-beach-resort-and-villas/1.jpg"],
      similar: [{ name: "Ramayana Suites & Resort", stars: 5, room: "Grand Deluxe Room", image: "/bali-media/hotels/ramayana-suites-and-resort/1.jpg" }, { name: "Bintang Bali Resort", stars: 5, room: "Deluxe Room", image: "/bali-media/hotels/bintang-bali-resort/1.jpg" }, { name: "The Anvaya Beach Resort Bali", stars: 5, room: "Deluxe Room", image: "/bali-media/hotels/the-anvaya-beach-resort-bali/2.jpg" }],
    },
    activities: [
    ],
    program: { name: "Kuta", description: "1 night in Kuta, with hotel-based leisure time.", image: undefined },
  },
];

const detail = {
  slug: "bali-candlelight-honeymoon-r13-06-5s",
  ctaHref: '/l/bali/enquiry/passengers/',
  cta: 'Design Your Escape',
  sub: 'Your travel plan, no obligation and tailor made',
  banner: 'Worry free planning: flexible rebooking and cancellation options on your land programme.',
  title: "Bali Candlelight Honeymoon: Seminyak, Gili and Kuta",
  shortTitle: "Bali Candlelight Honeymoon: Seminyak, Gili and Kuta",
  alt: "Bali Candlelight Honeymoon: Seminyak, Gili and Kuta — Bali",
  days: "7 days / 6 nights",
  stations: "3 stops",
  transport: 'Private air conditioned car with driver for every transfer and sightseeing day',
  tag: "Honeymoon",
  tags: ['Honeymoon', 'Culture'],
  price: 54510,
  live: "bali-candlelight-honeymoon-r13-06-5s",
  fixedDiscountPercent: 10,
  routeLabel: 'This holiday takes you to',
  routeCities: ["Seminyak", "Gili", "Kuta"],
  stats: { days: 7, cities: 3, hotels: 3, activities: 2, transfers: 5, tickets: 0 },
  meals: ["Daily breakfast at your Seminyak hotel", "Daily breakfast at your Gili hotel", "Daily breakfast at your Kuta hotel", "Other lunches and dinners are not included, so you can try Bali's caf\u00e9s and warungs"],
  vehicles: [[2, 'Toyota Avanza or Daihatsu Xenia'], [5, 'Toyota Innova Reborn'], [10, 'Toyota Hiace']],
  transferDetails: [
    { day: 1, title: "Private transfer to your Seminyak hotel", from: "Denpasar Airport", to: "Seminyak Hotel", note: "Meet and greet at arrivals" },
    { day: 3, title: "Private car at your disposal for 6 hours", from: "Your Seminyak hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 4, title: "Speedboat and road transfer to your Gili Trawangan hotel", from: "Seminyak hotel", to: "Gili Trawangan hotel", note: "Includes the mainland road journey and the boat crossing" },
    { day: 6, title: "Speedboat and road transfer to your Kuta hotel", from: "Gili Trawangan hotel", to: "Kuta hotel", note: "Includes the mainland road journey and the boat crossing" },
    { day: 7, title: "Private transfer to Denpasar Airport", from: "Kuta Hotel", to: "Denpasar Airport", note: "Pick-up timed to your flight" },
  ],
  mealsByDay: [
    { day: 2, text: "Breakfast at your Seminyak hotel, dinner included today" },
    { day: 3, text: "Breakfast at your Seminyak hotel, dinner included today" },
    { day: 4, text: "Breakfast at your Gili hotel" },
    { day: 5, text: "Breakfast at your Gili hotel" },
    { day: 6, text: "Breakfast at your Kuta hotel" },
    { day: 7, text: "Breakfast at your Kuta hotel" },
  ],
  mealsNote: 'Lunches and dinners other than any stated above are not included, so you can try Bali\'s cafés and warungs at your own pace.',
  gallery: heroGallery,
  services: [
    ["3 hotels", 'Accommodation'],
    ["2 experiences", 'Activities'],
    ["5 transfers", 'Transport'],
    ["6 meals", 'Meals'],
    ['24/7 support', '24/7 Support'],
    ['Customisation', 'Customise', 'Expert customisation'],
  ],
  expert: {
    name: 'Ananya', image: '/team/asia-2.webp', role: 'Bali expert at Hi Tours', createdBy: 'Trip created by',
    quote: "This 7-day Bali route moves through Seminyak, Gili and Kuta, with the most time spent in Seminyak. The highlights are Bali Hai Sunset Dinner Cruise and Jimbaran Candlelight Dinner (Deluxe), and there's still enough breathing room to actually enjoy Seminyak.",
    quoteMore: "Book a seat on the upper deck if you can — the sunset view over Benoa Harbour is best from up there.",
    more: 'Read more', less: 'Read less',
  },
};

const route = { stops };
const notIncluded = "Not included: international flights; Bali visa on arrival and tourist levy; lunches and dinners other than any stated; travel insurance; tips and personal expenses.";
const glance = {
  h2: 'Tour summary',
  short: "7 days in 3 parts: 3 nights in Seminyak with Bali Hai Sunset Dinner Cruise and Jimbaran Candlelight Dinner (Deluxe), then 2 nights in Gili, then 1 night in Kuta.",
  readMore: 'Read more', readLess: 'Read less', hide: 'Hide tour summary',
  intro: "Included: 3 nights in Impiana Villa (1 Bedroom Pool Villa); 2 nights in Jambuluwuk Oceano Gili Trawangan Resort (Deluxe Garden); 1 nights in Rama Beach Resort & Villas (Deluxe Room) with daily breakfast; all listed activities and entrance tickets; all transfers by private car.",
  intro2: notIncluded,
  accommodationHeading: 'Hotel', highlightsHeading: 'Key highlights', dayHeading: 'Day', routeHeading: 'Route',
  days: [
    { title: "Day 1: Arrival in Seminyak", text: "Denpasar Airport → Seminyak", hotel: "Impiana Villa or similar", highlights: ["Airport transfer", "Evening at leisure"] },
    { title: "Day 2: Bali Hai sunset dinner cruise", text: "Seminyak → Benoa → Seminyak", hotel: "Impiana Villa or similar", highlights: ["Breakfast", "Bali Hai Sunset Dinner Cruise"] },
    { title: "Day 3: Deluxe candlelight dinner", text: "Seminyak → Jimbaran → Seminyak", hotel: "Impiana Villa or similar", highlights: ["Breakfast", "Jimbaran Candlelight Dinner (Deluxe)"] },
    { title: "Day 4: Seminyak to Gili", text: "Seminyak → Gili Trawangan", hotel: "Impiana Villa or similar", highlights: ["Breakfast", "Transfer to Gili", "Evening at leisure"] },
    { title: "Day 5: Day at leisure", text: "Gili", hotel: "Jambuluwuk Oceano Gili Trawangan Resort or similar", highlights: ["Breakfast", "Day at leisure"] },
    { title: "Day 6: Gili to Kuta", text: "Gili Trawangan → Kuta", hotel: "Jambuluwuk Oceano Gili Trawangan Resort or similar", highlights: ["Breakfast", "Transfer to Kuta", "Evening at leisure"] },
    { title: "Day 7: Departure from Bali", text: "Kuta → Denpasar Airport", hotel: "No overnight stay", highlights: ["Breakfast", "Airport transfer"] },
  ],
  outro: notIncluded,
};

const crumbs = [
  { label: 'Destinations', href: '/#destinations' },
  { label: 'Asia', href: '/asia' },
  { label: 'Bali', href: '/asia/bali' },
  { label: detail.title },
];

export const baliCandlelightHoneymoonSeminyakGiliKutaR13N06S5BySlug = { [detail.slug]: { detail, route, glance, crumbs } };

export const baliCandlelightHoneymoonSeminyakGiliKutaR13N06S5Product = {
  slug: "book/bali-candlelight-honeymoon-r13-06-5s", liveKey: "bali-candlelight-honeymoon-r13-06-5s", places: ["Seminyak", "Gili", "Kuta"], href: "/asia/book/bali-candlelight-honeymoon-r13-06-5s",
  tag: detail.tag, styles: detail.tags, title: detail.title, alt: detail.alt,
  days: 7, stops: 3, hotels: 3, cities: 3, activities: 2, transfers: 5, meals: 6,
  price: 54510, noSale: true, fixedDiscountPercent: 10, images: cardImages, stars: [5],
};
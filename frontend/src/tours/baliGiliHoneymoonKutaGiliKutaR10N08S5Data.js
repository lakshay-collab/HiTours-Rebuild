// Bali Gili Honeymoon: Kuta, Gili and Kuta: 8 nights, priced live from the supplier data (see backend/bali10_live.py).
// Source package id bali-gili-honeymoon-r10-08-5s from the Bali_Book_and_Go supplier import.
const stored = (url) => `${process.env.REACT_APP_BACKEND_URL}/api/media?u=${encodeURIComponent(url)}`;
const img = (p) => stored(`https://media1.thrillophilia.com/filestore/${p}?w=1400&dpr=1`);
const DAY_MARK = '__day__';

const P = {
  i_A034: "/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/2.jpg",
  i_A141: "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg",
  i_T051: "/bali-media/tickets/uluwatu-temple/2.jpeg",
  i_T061: "/bali-media/tickets/kecak-dance/2.jpeg",
  i_T062: "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg",
};

const heroGallery = ["/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg", "/bali-media/tickets/uluwatu-temple/1.jpg", "/bali-media/tickets/kecak-dance/1.jpeg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg", "/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/1.jpg"];
const cardImages = ["/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg", "/bali-media/tickets/uluwatu-temple/1.jpg", "/bali-media/tickets/kecak-dance/1.jpeg"];

const stops = [
  {
    letter: "A", name: "Kuta", dayLabel: "Day 1 to 4",
    images: [P.i_T062, P.i_T051, P.i_T061, P.i_A141],
    dayImages: { 1: ["/bali-media/destinations/kuta/5.jpg", "/bali-media/hotels/rama-beach-resort-and-villas/2.jpg", "/bali-media/hotels/rama-beach-resort-and-villas/1.jpg"], 2: ["/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg", "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg", "/bali-media/tickets/uluwatu-temple/1.jpg", "/bali-media/tickets/uluwatu-temple/2.jpeg"], 3: ["/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg", "/bali-media/destinations/kuta/3.jpg"], 4: ["/bali-media/hotels/jambuluwuk-oceano-gili-trawangan-resort/2.jpg", "/bali-media/hotels/jambuluwuk-oceano-gili-trawangan-resort/1.jpg", "/bali-media/destinations/gili/8.jpg"] },
    bullets: [
      "__day__Day 1 · Arrival in Kuta",
      "transfer::Private transfer to your Kuta hotel",
      "__day__Day 2 · South Bali: GWK, Uluwatu & Kecak",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::GWK Cultural Park, entrance ticket included",
      "activity::Uluwatu Temple, entrance ticket included",
      "activity::Kecak Fire Dance, entrance ticket included",
      "__day__Day 3 · Deluxe candlelight dinner",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 6 hours",
      "activity::Jimbaran Candlelight Dinner (Deluxe)",
    ],
    accommodation: {
      name: "Rama Beach Resort & Villas or similar",
      description: "3 nights · Breakfast · Deluxe Room · 5★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/rama-beach-resort-and-villas/2.jpg", "/bali-media/hotels/rama-beach-resort-and-villas/1.jpg"],
      similar: [{ name: "Ramayana Suites & Resort", stars: 5, room: "Grand Deluxe Room", image: "/bali-media/hotels/ramayana-suites-and-resort/1.jpg" }, { name: "Bintang Bali Resort", stars: 5, room: "Deluxe Room", image: "/bali-media/hotels/bintang-bali-resort/1.jpg" }, { name: "The Anvaya Beach Resort Bali", stars: 5, room: "Deluxe Room", image: "/bali-media/hotels/the-anvaya-beach-resort-bali/2.jpg" }],
    },
    activities: [
      { name: "GWK Cultural Park", day: 2, includes: ["Entrance ticket to Garuda Wisnu Kencana (GWK) Cultural Park", "Sightseeing around the giant Garuda statue and grounds"], optional: false, image: P.i_T062, description: "Home to the giant Garuda Wisnu Kencana statue and a wide cultural park with Balinese performances." },
      { name: "Uluwatu Temple", day: 2, includes: ["Entrance ticket to Uluwatu Temple", "Sightseeing at the clifftop sea temple"], optional: false, image: P.i_T051, description: "A sea temple perched on a cliff above the surf, one of Bali's most photographed sights." },
      { name: "Kecak Fire Dance", day: 2, includes: ["Pre-booked entry to the Kecak fire dance", "Reserved seating in the temple amphitheatre"], optional: false, image: P.i_T061, description: "A traditional Balinese dance performed by firelight in the temple amphitheatre, with a chanting chorus in place of instruments." },
      { name: "Jimbaran Candlelight Dinner (Deluxe)", day: 3, includes: ["Deluxe candlelit table set up on Jimbaran Beach", "Dinner included; wine is not"], optional: false, image: P.i_A141, description: "A deluxe candlelit dinner setup on the sand at Jimbaran Beach, with a more elaborate table and seating. Dinner included; wine is not." },
    ],
    program: { name: "Kuta", description: "3 nights in Kuta with GWK Cultural Park, Uluwatu Temple and Kecak Fire Dance.", image: P.i_T062 },
  },
  {
    letter: "B", name: "Gili", dayLabel: "Day 4 to 7",
    images: [],
    dayImages: { 4: ["/bali-media/destinations/gili/6.jpg", "/bali-media/hotels/ombak-sunset/2.jpg", "/bali-media/destinations/gili/10.jpg"], 5: ["/bali-media/hotels/ombak-sunset/1.jpg", "/bali-media/destinations/gili/3.jpg", "/bali-media/destinations/gili/5.jpg"], 6: ["/bali-media/hotels/aston-sunset-gili/2.jpg", "/bali-media/destinations/gili/1.jpg", "/bali-media/destinations/gili/9.jpg"], 7: ["/bali-media/tickets/kuta-beach/1.jpg", "/bali-media/destinations/kuta/1.jpg", "/bali-media/tickets/legian-beach/2.jpg"] },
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
      name: "Jambuluwuk Oceano Gili Trawangan Resort or similar",
      description: "3 nights · Breakfast · Deluxe Garden · 5★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/jambuluwuk-oceano-gili-trawangan-resort/2.jpg", "/bali-media/hotels/jambuluwuk-oceano-gili-trawangan-resort/1.jpg"],
      similar: [],
    },
    activities: [
    ],
    program: { name: "Gili", description: "3 nights in Gili, with hotel-based leisure time.", image: undefined },
  },
  {
    letter: "C", name: "Kuta", dayLabel: "Day 7 to 9",
    images: [P.i_A034],
    dayImages: { 7: ["/bali-media/destinations/kuta/7.jpg", "/bali-media/destinations/kuta/9.jpg", "/bali-media/destinations/kuta/8.jpg"], 8: ["/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/3.jpeg", "/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/2.jpg", "/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/1.jpg"], 9: ["/bali-media/tickets/legian-beach/1.jpg", "/bali-media/destinations/kuta/4.jpg", "/bali-media/tickets/kuta-beach/2.jpg"] },
    bullets: [
      "__day__Day 7 · Gili to Kuta",
      "Breakfast at the hotel",
      "transfer::Speedboat and road transfer to your Kuta hotel",
      "__day__Day 8 · East & West Nusa Penida",
      "Breakfast at the hotel",
      "activity::East & West Nusa Penida Island Tour",
      "__day__Day 9 · Departure from Bali",
      "Breakfast at the hotel",
      "transfer::Private transfer to Denpasar Airport",
    ],
    accommodation: {
      name: "Rama Beach Resort & Villas or similar",
      description: "2 nights · Breakfast · Deluxe Room · 5★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/rama-beach-resort-and-villas/2.jpg", "/bali-media/hotels/rama-beach-resort-and-villas/1.jpg"],
      similar: [{ name: "Ramayana Suites & Resort", stars: 5, room: "Grand Deluxe Room", image: "/bali-media/hotels/ramayana-suites-and-resort/1.jpg" }, { name: "Bintang Bali Resort", stars: 5, room: "Deluxe Room", image: "/bali-media/hotels/bintang-bali-resort/1.jpg" }, { name: "The Anvaya Beach Resort Bali", stars: 5, room: "Deluxe Room", image: "/bali-media/hotels/the-anvaya-beach-resort-bali/2.jpg" }],
    },
    activities: [
      { name: "East & West Nusa Penida Island Tour", day: 8, includes: ["Sightseeing at Broken Beach, Angel’s Billabong, Kelingking Beach and Diamond Beach", "Local island transfers by private vehicle", "A simple local lunch"], optional: false, image: P.i_A034, description: "A full-day speedboat trip covering both coasts of Nusa Penida, from Kelingking Beach and Broken Beach on the west to the eastern viewpoints, with time for photos along the way." },
    ],
    program: { name: "Kuta", description: "2 nights in Kuta with East & West Nusa Penida Island Tour.", image: P.i_A034 },
  },
];

const detail = {
  slug: "bali-gili-honeymoon-r10-08-5s",
  ctaHref: '/l/bali/enquiry/passengers/',
  cta: 'Design Your Escape',
  sub: 'Your travel plan, no obligation and tailor made',
  banner: 'Worry free planning: flexible rebooking and cancellation options on your land programme.',
  title: "Bali Gili Honeymoon: Kuta, Gili and Kuta",
  shortTitle: "Bali Gili Honeymoon: Kuta, Gili and Kuta",
  alt: "Bali Gili Honeymoon: Kuta, Gili and Kuta — Bali",
  days: "9 days / 8 nights",
  stations: "3 stops",
  transport: 'Private air conditioned car with driver for every transfer and sightseeing day',
  tag: "Honeymoon",
  tags: ['Honeymoon', 'Culture'],
  price: 44520,
  live: "bali-gili-honeymoon-r10-08-5s",
  fixedDiscountPercent: 10,
  routeLabel: 'This holiday takes you to',
  routeCities: ["Kuta", "Gili", "Kuta"],
  stats: { days: 9, cities: 3, hotels: 3, activities: 5, transfers: 6, tickets: 3 },
  meals: ["Daily breakfast at your Kuta hotel", "Daily breakfast at your Gili hotel", "Daily breakfast at your Kuta hotel", "Other lunches and dinners are not included, so you can try Bali's caf\u00e9s and warungs"],
  vehicles: [[2, 'Toyota Avanza or Daihatsu Xenia'], [5, 'Toyota Innova Reborn'], [10, 'Toyota Hiace']],
  transferDetails: [
    { day: 1, title: "Private transfer to your Kuta hotel", from: "Denpasar Airport", to: "Kuta Hotel", note: "Meet and greet at arrivals" },
    { day: 2, title: "Private car at your disposal for 12 hours", from: "Your Kuta hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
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
    ["5 experiences", 'Activities'],
    ["6 transfers", 'Transport'],
    ["8 meals", 'Meals'],
    ['24/7 support', '24/7 Support'],
    ['Customisation', 'Customise', 'Expert customisation'],
  ],
  expert: {
    name: 'Ananya', image: '/team/asia-2.webp', role: 'Bali expert at Hi Tours', createdBy: 'Trip created by',
    quote: "9 days across 3 stops — Kuta, Gili and Kuta — paced so you settle in rather than rush between hotels. Expect GWK Cultural Park and Uluwatu Temple along the way, with real downtime between the sightseeing days.",
    quoteMore: "The Garuda statue is most dramatic from the lower plaza looking straight up, especially in the late-afternoon light.",
    more: 'Read more', less: 'Read less',
  },
};

const route = { stops };
const notIncluded = "Not included: international flights; Bali visa on arrival and tourist levy; lunches and dinners other than any stated; travel insurance; tips and personal expenses.";
const glance = {
  h2: 'Tour summary',
  short: "9 days in 3 parts: 3 nights in Kuta with GWK Cultural Park and Uluwatu Temple, then 3 nights in Gili, then 2 nights in Kuta with East & West Nusa Penida Island Tour.",
  readMore: 'Read more', readLess: 'Read less', hide: 'Hide tour summary',
  intro: "Included: 3 nights in Rama Beach Resort & Villas (Deluxe Room); 3 nights in Jambuluwuk Oceano Gili Trawangan Resort (Deluxe Garden); 2 nights in Rama Beach Resort & Villas (Deluxe Room) with daily breakfast; all listed activities and entrance tickets; all transfers by private car.",
  intro2: notIncluded,
  accommodationHeading: 'Hotel', highlightsHeading: 'Key highlights', dayHeading: 'Day', routeHeading: 'Route',
  days: [
    { title: "Day 1: Arrival in Kuta", text: "Denpasar Airport → Kuta", hotel: "Rama Beach Resort & Villas or similar", highlights: ["Airport transfer", "Evening at leisure"] },
    { title: "Day 2: South Bali: GWK, Uluwatu & Kecak", text: "Kuta → GWK → Uluwatu → Kuta", hotel: "Rama Beach Resort & Villas or similar", highlights: ["Breakfast", "GWK Cultural Park", "Uluwatu Temple", "Kecak Fire Dance"] },
    { title: "Day 3: Deluxe candlelight dinner", text: "Kuta → Jimbaran → Kuta", hotel: "Rama Beach Resort & Villas or similar", highlights: ["Breakfast", "Jimbaran Candlelight Dinner (Deluxe)"] },
    { title: "Day 4: Kuta to Gili", text: "Kuta → Gili Trawangan", hotel: "Rama Beach Resort & Villas or similar", highlights: ["Breakfast", "Transfer to Gili", "Evening at leisure"] },
    { title: "Day 5: Day at leisure", text: "Gili", hotel: "Jambuluwuk Oceano Gili Trawangan Resort or similar", highlights: ["Breakfast", "Day at leisure"] },
    { title: "Day 6: Day at leisure", text: "Gili", hotel: "Jambuluwuk Oceano Gili Trawangan Resort or similar", highlights: ["Breakfast", "Day at leisure"] },
    { title: "Day 7: Gili to Kuta", text: "Gili Trawangan → Kuta", hotel: "Jambuluwuk Oceano Gili Trawangan Resort or similar", highlights: ["Breakfast", "Transfer to Kuta", "Evening at leisure"] },
    { title: "Day 8: East & West Nusa Penida", text: "Kuta → Nusa Penida → Kuta", hotel: "No overnight stay", highlights: ["Breakfast", "East & West Nusa Penida Island Tour"] },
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

export const baliGiliHoneymoonKutaGiliKutaR10N08S5BySlug = { [detail.slug]: { detail, route, glance, crumbs } };

export const baliGiliHoneymoonKutaGiliKutaR10N08S5Product = {
  slug: "book/bali-gili-honeymoon-r10-08-5s", liveKey: "bali-gili-honeymoon-r10-08-5s", places: ["Kuta", "Gili", "Kuta"], href: "/asia/book/bali-gili-honeymoon-r10-08-5s",
  tag: detail.tag, styles: detail.tags, title: detail.title, alt: detail.alt,
  days: 9, stops: 3, hotels: 3, cities: 3, activities: 5, transfers: 6, meals: 8,
  price: 44520, noSale: true, fixedDiscountPercent: 10, images: cardImages, stars: [5],
};
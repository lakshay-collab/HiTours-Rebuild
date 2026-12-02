// Bali Honeymoon Bliss: Kuta: 7 nights, priced live from the supplier data (see backend/bali10_live.py).
// Source package id bali-honeymoon-bliss-r01-07-5s from the Bali_Book_and_Go supplier import.
const stored = (url) => `${process.env.REACT_APP_BACKEND_URL}/api/media?u=${encodeURIComponent(url)}`;
const img = (p) => stored(`https://media1.thrillophilia.com/filestore/${p}?w=1400&dpr=1`);
const DAY_MARK = '__day__';

const P = {
  i_A034: "/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/1.jpg",
  i_A120: "/bali-media/activities/bali-hai-sunset-dinner-cruise/1.jpeg",
  i_A127: "/bali-media/activities/lembongan-island-reef-cruise-by-bali-hai/3.jpg",
  i_A141: "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg",
  i_T018: "/bali-media/tickets/lempuyang-temple-heavens-gate/2.jpeg",
  i_T046: "/bali-media/tickets/tirta-gangga/2.jpeg",
  i_T051: "/bali-media/tickets/uluwatu-temple/2.jpeg",
  i_T061: "/bali-media/tickets/kecak-dance/2.jpeg",
  i_T062: "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg",
};

const heroGallery = ["/bali-media/tickets/uluwatu-temple/1.jpg", "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg", "/bali-media/tickets/kecak-dance/1.jpeg", "/bali-media/activities/bali-hai-sunset-dinner-cruise/2.jpg", "/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/3.jpeg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg", "/bali-media/activities/lembongan-island-reef-cruise-by-bali-hai/2.jpg", "/bali-media/tickets/lempuyang-temple-heavens-gate/1.jpg", "/bali-media/tickets/tirta-gangga/1.jpg"];
const cardImages = ["/bali-media/tickets/uluwatu-temple/1.jpg", "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg", "/bali-media/tickets/kecak-dance/1.jpeg"];

const stops = [
  {
    letter: "A", name: "Kuta", dayLabel: "Day 1 to 8",
    images: [P.i_T062, P.i_T051, P.i_T061, P.i_A120, P.i_A034, P.i_A141, P.i_A127, P.i_T018, P.i_T046],
    dayImages: { 1: ["/bali-media/destinations/kuta/3.jpg", "/bali-media/hotels/rama-beach-resort-and-villas/2.jpg", "/bali-media/hotels/rama-beach-resort-and-villas/1.jpg"], 2: ["/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg", "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg", "/bali-media/tickets/uluwatu-temple/1.jpg", "/bali-media/tickets/uluwatu-temple/2.jpeg"], 3: ["/bali-media/activities/bali-hai-sunset-dinner-cruise/2.jpg", "/bali-media/activities/bali-hai-sunset-dinner-cruise/1.jpeg", "/bali-media/tickets/kuta-beach/1.jpg"], 4: ["/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/3.jpeg", "/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/2.jpg", "/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/1.jpg"], 5: ["/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg", "/bali-media/destinations/kuta/1.jpg"], 6: ["/bali-media/activities/lembongan-island-reef-cruise-by-bali-hai/2.jpg", "/bali-media/activities/lembongan-island-reef-cruise-by-bali-hai/1.jpg", "/bali-media/activities/lembongan-island-reef-cruise-by-bali-hai/3.jpg"], 7: ["/bali-media/tickets/lempuyang-temple-heavens-gate/2.jpeg", "/bali-media/tickets/lempuyang-temple-heavens-gate/1.jpg", "/bali-media/tickets/tirta-gangga/2.jpeg", "/bali-media/tickets/tirta-gangga/1.jpg"], 8: ["/bali-media/tickets/legian-beach/2.jpg", "/bali-media/destinations/kuta/7.jpg", "/bali-media/destinations/kuta/9.jpg"] },
    bullets: [
      "__day__Day 1 · Arrival in Kuta",
      "transfer::Private transfer to your Kuta hotel",
      "__day__Day 2 · South Bali: GWK, Uluwatu & Kecak",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::GWK Cultural Park, entrance ticket included",
      "activity::Uluwatu Temple, entrance ticket included",
      "activity::Kecak Fire Dance, entrance ticket included",
      "__day__Day 3 · Bali Hai sunset dinner cruise",
      "Breakfast at the hotel",
      "activity::Bali Hai Sunset Dinner Cruise",
      "__day__Day 4 · East & West Nusa Penida",
      "Breakfast at the hotel",
      "activity::East & West Nusa Penida Island Tour",
      "__day__Day 5 · Deluxe Jimbaran candlelight dinner",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 6 hours",
      "activity::Jimbaran Candlelight Dinner (Deluxe)",
      "__day__Day 6 · Bali Hai Lembongan reef cruise",
      "Breakfast at the hotel",
      "activity::Lembongan Island Reef Cruise by Bali Hai",
      "__day__Day 7 · Gate of Heaven & Tirta Gangga",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::Lempuyang Temple (Heaven's Gate), entrance ticket included",
      "activity::Tirta Gangga, entrance ticket included",
      "__day__Day 8 · Departure from Bali",
      "Breakfast at the hotel",
      "transfer::Private transfer to Denpasar Airport",
    ],
    accommodation: {
      name: "Rama Beach Resort & Villas or similar",
      description: "7 nights · Breakfast · Deluxe Room · 5★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/rama-beach-resort-and-villas/2.jpg", "/bali-media/hotels/rama-beach-resort-and-villas/1.jpg"],
      similar: [{ name: "Ramayana Suites & Resort", stars: 5, room: "Grand Deluxe Room", image: "/bali-media/hotels/ramayana-suites-and-resort/1.jpg" }, { name: "Bintang Bali Resort", stars: 5, room: "Deluxe Room", image: "/bali-media/hotels/bintang-bali-resort/1.jpg" }, { name: "The Anvaya Beach Resort Bali", stars: 5, room: "Deluxe Room", image: "/bali-media/hotels/the-anvaya-beach-resort-bali/2.jpg" }],
    },
    activities: [
      { name: "GWK Cultural Park", day: 2, includes: ["Entrance ticket to Garuda Wisnu Kencana (GWK) Cultural Park", "Sightseeing around the giant Garuda statue and grounds"], optional: false, image: P.i_T062, description: "Home to the giant Garuda Wisnu Kencana statue and a wide cultural park with Balinese performances." },
      { name: "Uluwatu Temple", day: 2, includes: ["Entrance ticket to Uluwatu Temple", "Sightseeing at the clifftop sea temple"], optional: false, image: P.i_T051, description: "A sea temple perched on a cliff above the surf, one of Bali's most photographed sights." },
      { name: "Kecak Fire Dance", day: 2, includes: ["Pre-booked entry to the Kecak fire dance", "Reserved seating in the temple amphitheatre"], optional: false, image: P.i_T061, description: "A traditional Balinese dance performed by firelight in the temple amphitheatre, with a chanting chorus in place of instruments." },
      { name: "Bali Hai Sunset Dinner Cruise", day: 3, includes: ["Bali Hai II sunset dinner cruise from Benoa Harbour", "Private round-trip hotel transfers", "Welcome drink and canapés", "International buffet dinner", "Live music and dance performances on board"], optional: false, image: P.i_A120, description: "An evening cruise out of Benoa Harbour with dinner and live music on board as the sun goes down over the water." },
      { name: "East & West Nusa Penida Island Tour", day: 4, includes: ["Sightseeing at Broken Beach, Angel’s Billabong, Kelingking Beach and Diamond Beach", "Local island transfers by private vehicle", "A simple local lunch"], optional: false, image: P.i_A034, description: "A full-day speedboat trip covering both coasts of Nusa Penida, from Kelingking Beach and Broken Beach on the west to the eastern viewpoints, with time for photos along the way." },
      { name: "Jimbaran Candlelight Dinner (Deluxe)", day: 5, includes: ["Deluxe candlelit table set up on Jimbaran Beach", "Dinner included; wine is not"], optional: false, image: P.i_A141, description: "A deluxe candlelit dinner setup on the sand at Jimbaran Beach, with a more elaborate table and seating. Dinner included; wine is not." },
      { name: "Lembongan Island Reef Cruise by Bali Hai", day: 6, includes: ["Full-day Bali Hai II cruise from Benoa Harbour, with transfers", "Access to the floating pontoon in Lembongan Bay", "Snorkelling, banana boat rides and a waterslide", "International buffet lunch and refreshments", "Time to explore Nusa Lembongan’s village and coastline"], optional: false, image: P.i_A127, description: "Sail from Benoa Harbour to Nusa Lembongan aboard the Bali Hai II catamaran, with transfers included. From the floating pontoon in Lembongan Bay, snorkel over colourful coral and soak up a day on the water." },
      { name: "Lempuyang Temple (Heaven's Gate)", day: 7, includes: ["Entrance ticket to Lempuyang Temple", "Sightseeing at the \"Gates of Heaven\" viewpoint"], optional: false, image: P.i_T018, description: "Bali's famous \"Gates of Heaven\", with Mount Agung framed between the split gateway on a clear day." },
      { name: "Tirta Gangga", day: 7, includes: ["Entrance ticket to Tirta Gangga", "Sightseeing across the former royal water palace"], optional: false, image: P.i_T046, description: "A former royal water palace with ornamental pools, stepping stones and fountains." },
    ],
    program: { name: "Kuta", description: "7 nights in Kuta with GWK Cultural Park, Uluwatu Temple and Kecak Fire Dance.", image: P.i_T062 },
  },
];

const detail = {
  slug: "bali-honeymoon-bliss-r01-07-5s",
  ctaHref: '/l/bali/enquiry/passengers/',
  cta: 'Design Your Escape',
  sub: 'Your travel plan, no obligation and tailor made',
  banner: 'Worry free planning: flexible rebooking and cancellation options on your land programme.',
  title: "Bali Honeymoon Bliss: Kuta",
  shortTitle: "Bali Honeymoon Bliss: Kuta",
  alt: "Bali Honeymoon Bliss: Kuta — Bali",
  days: "8 days / 7 nights",
  stations: "1 stop",
  transport: 'Private air conditioned car with driver for every transfer and sightseeing day',
  tag: "Honeymoon",
  tags: ['Honeymoon', 'Culture'],
  price: 66640,
  live: "bali-honeymoon-bliss-r01-07-5s",
  fixedDiscountPercent: 10,
  routeLabel: 'This holiday takes you to',
  routeCities: ["Kuta"],
  stats: { days: 8, cities: 1, hotels: 1, activities: 9, transfers: 5, tickets: 5 },
  meals: ["Daily breakfast at your Kuta hotel", "Other lunches and dinners are not included, so you can try Bali's caf\u00e9s and warungs"],
  vehicles: [[2, 'Toyota Avanza or Daihatsu Xenia'], [5, 'Toyota Innova Reborn'], [10, 'Toyota Hiace']],
  transferDetails: [
    { day: 1, title: "Private transfer to your Kuta hotel", from: "Denpasar Airport", to: "Kuta Hotel", note: "Meet and greet at arrivals" },
    { day: 2, title: "Private car at your disposal for 12 hours", from: "Your Kuta hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 5, title: "Private car at your disposal for 6 hours", from: "Your Kuta hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 7, title: "Private car at your disposal for 12 hours", from: "Your Kuta hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 8, title: "Private transfer to Denpasar Airport", from: "Kuta Hotel", to: "Denpasar Airport", note: "Pick-up timed to your flight" },
  ],
  mealsByDay: [
    { day: 2, text: "Breakfast at your Kuta hotel" },
    { day: 3, text: "Breakfast at your Kuta hotel, dinner included today" },
    { day: 4, text: "Breakfast at your Kuta hotel" },
    { day: 5, text: "Breakfast at your Kuta hotel, dinner included today" },
    { day: 6, text: "Breakfast at your Kuta hotel" },
    { day: 7, text: "Breakfast at your Kuta hotel" },
    { day: 8, text: "Breakfast at your Kuta hotel" },
  ],
  mealsNote: 'Lunches and dinners other than any stated above are not included, so you can try Bali\'s cafés and warungs at your own pace.',
  gallery: heroGallery,
  services: [
    ["1 hotel", 'Accommodation'],
    ["9 experiences", 'Activities'],
    ["5 transfers", 'Transport'],
    ["7 meals", 'Meals'],
    ['24/7 support', '24/7 Support'],
    ['Customisation', 'Customise', 'Expert customisation'],
  ],
  expert: {
    name: 'Ananya', image: '/team/asia-2.webp', role: 'Bali expert at Hi Tours', createdBy: 'Trip created by',
    quote: "A 7-night stay in Kuta, 5-star throughout, with the sightseeing spaced out over the full trip. The highlights are GWK Cultural Park and Uluwatu Temple, and there's still enough breathing room to actually enjoy Kuta.",
    quoteMore: "The Garuda statue is most dramatic from the lower plaza looking straight up, especially in the late-afternoon light.",
    more: 'Read more', less: 'Read less',
  },
};

const route = { stops };
const notIncluded = "Not included: international flights; Bali visa on arrival and tourist levy; lunches and dinners other than any stated; travel insurance; tips and personal expenses.";
const glance = {
  h2: 'Tour summary',
  short: "8 days in 1 part: 7 nights in Kuta with GWK Cultural Park and Uluwatu Temple.",
  readMore: 'Read more', readLess: 'Read less', hide: 'Hide tour summary',
  intro: "Included: 7 nights in Rama Beach Resort & Villas (Deluxe Room) with daily breakfast; all listed activities and entrance tickets; all transfers by private car.",
  intro2: notIncluded,
  accommodationHeading: 'Hotel', highlightsHeading: 'Key highlights', dayHeading: 'Day', routeHeading: 'Route',
  days: [
    { title: "Day 1: Arrival in Kuta", text: "Denpasar Airport → Kuta", hotel: "Rama Beach Resort & Villas or similar", highlights: ["Airport transfer", "Evening at leisure"] },
    { title: "Day 2: South Bali: GWK, Uluwatu & Kecak", text: "Kuta → GWK → Uluwatu → Kuta", hotel: "Rama Beach Resort & Villas or similar", highlights: ["Breakfast", "GWK Cultural Park", "Uluwatu Temple", "Kecak Fire Dance"] },
    { title: "Day 3: Bali Hai sunset dinner cruise", text: "Kuta → Benoa → Kuta", hotel: "Rama Beach Resort & Villas or similar", highlights: ["Breakfast", "Bali Hai Sunset Dinner Cruise"] },
    { title: "Day 4: East & West Nusa Penida", text: "Kuta → Nusa Penida → Kuta", hotel: "Rama Beach Resort & Villas or similar", highlights: ["Breakfast", "East & West Nusa Penida Island Tour"] },
    { title: "Day 5: Deluxe Jimbaran candlelight dinner", text: "Kuta → Jimbaran → Kuta", hotel: "Rama Beach Resort & Villas or similar", highlights: ["Breakfast", "Jimbaran Candlelight Dinner (Deluxe)"] },
    { title: "Day 6: Bali Hai Lembongan reef cruise", text: "Kuta → Lembongan → Kuta", hotel: "Rama Beach Resort & Villas or similar", highlights: ["Breakfast", "Lembongan Island Reef Cruise by Bali Hai"] },
    { title: "Day 7: Gate of Heaven & Tirta Gangga", text: "Kuta → Lempuyang → Tirta Gangga → Kuta", hotel: "Rama Beach Resort & Villas or similar", highlights: ["Breakfast", "Lempuyang Temple (Heaven's Gate)", "Tirta Gangga"] },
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

export const baliHoneymoonBlissKutaR01N07S5BySlug = { [detail.slug]: { detail, route, glance, crumbs } };

export const baliHoneymoonBlissKutaR01N07S5Product = {
  slug: "book/bali-honeymoon-bliss-r01-07-5s", liveKey: "bali-honeymoon-bliss-r01-07-5s", places: ["Kuta"], href: "/asia/book/bali-honeymoon-bliss-r01-07-5s",
  tag: detail.tag, styles: detail.tags, title: detail.title, alt: detail.alt,
  days: 8, stops: 1, hotels: 1, cities: 1, activities: 9, transfers: 5, meals: 7,
  price: 66640, noSale: true, fixedDiscountPercent: 10, images: cardImages, stars: [5],
};
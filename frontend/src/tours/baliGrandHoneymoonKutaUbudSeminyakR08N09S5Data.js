// Bali Grand Honeymoon: Kuta, Ubud and Seminyak: 9 nights, priced live from the supplier data (see backend/bali10_live.py).
// Source package id bali-grand-honeymoon-r08-09-5s from the Bali_Book_and_Go supplier import.
const stored = (url) => `${process.env.REACT_APP_BACKEND_URL}/api/media?u=${encodeURIComponent(url)}`;
const img = (p) => stored(`https://media1.thrillophilia.com/filestore/${p}?w=1400&dpr=1`);
const DAY_MARK = '__day__';

const P = {
  i_A034: "/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/3.jpeg",
  i_A127: "/bali-media/activities/lembongan-island-reef-cruise-by-bali-hai/1.jpg",
  i_A138: "/bali-media/activities/traditional-balinese-massage/3.jpg",
  i_A141: "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg",
  i_T022: "/bali-media/tickets/kintamani/1.jpeg",
  i_T042: "/bali-media/tickets/tegalalang-rice-terrace/1.jpeg",
  i_T049: "/bali-media/tickets/ubud-palace/2.jpg",
  i_T051: "/bali-media/tickets/uluwatu-temple/1.jpg",
  i_T061: "/bali-media/tickets/kecak-dance/1.jpeg",
  i_T062: "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg",
};

const heroGallery = ["/bali-media/tickets/uluwatu-temple/2.jpeg", "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg", "/bali-media/tickets/kecak-dance/2.jpeg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg", "/bali-media/tickets/kintamani/2.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/2.jpg", "/bali-media/tickets/ubud-palace/1.jpeg", "/bali-media/activities/traditional-balinese-massage/1.jpg", "/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/2.jpg", "/bali-media/activities/lembongan-island-reef-cruise-by-bali-hai/3.jpg"];
const cardImages = ["/bali-media/tickets/uluwatu-temple/2.jpeg", "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg", "/bali-media/tickets/kecak-dance/2.jpeg"];

const stops = [
  {
    letter: "A", name: "Kuta", dayLabel: "Day 1 to 4",
    images: [P.i_T062, P.i_T051, P.i_T061, P.i_A141],
    dayImages: { 1: ["/bali-media/tickets/legian-beach/1.jpg", "/bali-media/hotels/rama-beach-resort-and-villas/2.jpg", "/bali-media/hotels/rama-beach-resort-and-villas/1.jpg"], 2: ["/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg", "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg", "/bali-media/tickets/uluwatu-temple/1.jpg", "/bali-media/tickets/uluwatu-temple/2.jpeg"], 3: ["/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg", "/bali-media/destinations/kuta/4.jpg"], 4: ["/bali-media/hotels/the-royal-pita-maha/2.jpg", "/bali-media/hotels/the-royal-pita-maha/1.jpg", "/bali-media/destinations/ubud/2.jpg"] },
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
    letter: "B", name: "Ubud", dayLabel: "Day 4 to 7",
    images: [P.i_T022, P.i_T042, P.i_T049, P.i_A138],
    dayImages: { 4: ["/bali-media/tickets/sacred-monkey-forest-near-ulundanu/2.jpg", "/bali-media/tickets/campuhan-ridge-walk/1.jpg", "/bali-media/tickets/gunung-kawi-temple-sebatu/1.jpg"], 5: ["/bali-media/tickets/kintamani/1.jpeg", "/bali-media/tickets/kintamani/2.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/1.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/2.jpg"], 6: ["/bali-media/activities/traditional-balinese-massage/1.jpg", "/bali-media/activities/traditional-balinese-massage/2.jpg", "/bali-media/activities/traditional-balinese-massage/3.jpg"], 7: ["/bali-media/hotels/impiana-villa/2.jpg", "/bali-media/hotels/impiana-villa/1.jpg", "/bali-media/hotels/aldeoz-grand-kancana-villa/1.webp"] },
    bullets: [
      "__day__Day 4 · Kuta to Ubud",
      "Breakfast at the hotel",
      "transfer::Private transfer to your Ubud hotel",
      "__day__Day 5 · Kintamani, Tegalalang & Ubud Palace",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::Kintamani Viewpoint, entrance ticket included",
      "activity::Tegalalang Rice Terrace, entrance ticket included",
      "activity::Ubud Palace, entrance ticket included",
      "__day__Day 6 · Deluxe Balinese spa & leisure",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 6 hours",
      "activity::Traditional Balinese Massage",
    ],
    accommodation: {
      name: "The Royal Pita Maha or similar",
      description: "3 nights · Breakfast · Deluxe Pool Villa · 5★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/the-royal-pita-maha/2.jpg", "/bali-media/hotels/the-royal-pita-maha/1.jpg"],
      similar: [],
    },
    activities: [
      { name: "Kintamani Viewpoint", day: 5, includes: ["Entrance to the Kintamani viewpoint", "Views over active Mount Batur and its volcanic landscape"], optional: false, image: P.i_T022, description: "A clifftop viewpoint over active Mount Batur and its volcanic landscape." },
      { name: "Tegalalang Rice Terrace", day: 5, includes: ["Entrance ticket to Tegalalang Rice Terrace", "Sightseeing across the stepped hillside terraces"], optional: false, image: P.i_T042, description: "Ubud's best-known rice terrace, its steep tiers cut into the hillside." },
      { name: "Ubud Palace", day: 5, includes: ["Entrance ticket to Ubud Palace (Puri Saren Agung)", "Sightseeing at the historic royal residence"], optional: false, image: P.i_T049, description: "Puri Saren Agung, the historic seat of the Ubud royal family, known for its Balinese architecture." },
      { name: "Traditional Balinese Massage", day: 6, includes: ["60-minute traditional Balinese full-body massage", "Deluxe spa setting"], optional: false, image: P.i_A138, description: "A relaxing hour of traditional Balinese massage, a good way to unwind between days of sightseeing." },
    ],
    program: { name: "Ubud", description: "3 nights in Ubud with Kintamani Viewpoint, Tegalalang Rice Terrace and Ubud Palace.", image: P.i_T022 },
  },
  {
    letter: "C", name: "Seminyak", dayLabel: "Day 7 to 10",
    images: [P.i_A034, P.i_A127],
    dayImages: { 7: ["/bali-media/destinations/seminyak/3.jpg", "/bali-media/destinations/seminyak/1.jpg", "/bali-media/destinations/seminyak/9.jpg"], 8: ["/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/3.jpeg", "/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/2.jpg", "/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/1.jpg"], 9: ["/bali-media/activities/lembongan-island-reef-cruise-by-bali-hai/2.jpg", "/bali-media/activities/lembongan-island-reef-cruise-by-bali-hai/1.jpg", "/bali-media/activities/lembongan-island-reef-cruise-by-bali-hai/3.jpg"], 10: ["/bali-media/destinations/seminyak/5.jpg", "/bali-media/destinations/seminyak/4.jpg", "/bali-media/destinations/seminyak/6.jpg"] },
    bullets: [
      "__day__Day 7 · Ubud to Seminyak",
      "Breakfast at the hotel",
      "transfer::Private transfer to your Seminyak hotel",
      "__day__Day 8 · East & West Nusa Penida",
      "Breakfast at the hotel",
      "activity::East & West Nusa Penida Island Tour",
      "__day__Day 9 · Bali Hai Lembongan reef cruise",
      "Breakfast at the hotel",
      "activity::Lembongan Island Reef Cruise by Bali Hai",
      "__day__Day 10 · Departure from Bali",
      "Breakfast at the hotel",
      "transfer::Private transfer to Denpasar Airport",
    ],
    accommodation: {
      name: "Impiana Villa or similar",
      description: "3 nights · Breakfast · 1 Bedroom Pool Villa · 5★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/impiana-villa/2.jpg", "/bali-media/hotels/impiana-villa/1.jpg"],
      similar: [],
    },
    activities: [
      { name: "East & West Nusa Penida Island Tour", day: 8, includes: ["Sightseeing at Broken Beach, Angel’s Billabong, Kelingking Beach and Diamond Beach", "Local island transfers by private vehicle", "A simple local lunch"], optional: false, image: P.i_A034, description: "A full-day speedboat trip covering both coasts of Nusa Penida, from Kelingking Beach and Broken Beach on the west to the eastern viewpoints, with time for photos along the way." },
      { name: "Lembongan Island Reef Cruise by Bali Hai", day: 9, includes: ["Full-day Bali Hai II cruise from Benoa Harbour, with transfers", "Access to the floating pontoon in Lembongan Bay", "Snorkelling, banana boat rides and a waterslide", "International buffet lunch and refreshments", "Time to explore Nusa Lembongan’s village and coastline"], optional: false, image: P.i_A127, description: "Sail from Benoa Harbour to Nusa Lembongan aboard the Bali Hai II catamaran, with transfers included. From the floating pontoon in Lembongan Bay, snorkel over colourful coral and soak up a day on the water." },
    ],
    program: { name: "Seminyak", description: "3 nights in Seminyak with East & West Nusa Penida Island Tour and Lembongan Island Reef Cruise by Bali Hai.", image: P.i_A034 },
  },
];

const detail = {
  slug: "bali-grand-honeymoon-r08-09-5s",
  ctaHref: '/l/bali/enquiry/passengers/',
  cta: 'Design Your Escape',
  sub: 'Your travel plan, no obligation and tailor made',
  banner: 'Worry free planning: flexible rebooking and cancellation options on your land programme.',
  title: "Bali Grand Honeymoon: Kuta, Ubud and Seminyak",
  shortTitle: "Bali Grand Honeymoon: Kuta, Ubud and Seminyak",
  alt: "Bali Grand Honeymoon: Kuta, Ubud and Seminyak — Bali",
  days: "10 days / 9 nights",
  stations: "3 stops",
  transport: 'Private air conditioned car with driver for every transfer and sightseeing day',
  tag: "Honeymoon",
  tags: ['Honeymoon', 'Culture'],
  price: 137890,
  live: "bali-grand-honeymoon-r08-09-5s",
  fixedDiscountPercent: 10,
  routeLabel: 'This holiday takes you to',
  routeCities: ["Kuta", "Ubud", "Seminyak"],
  stats: { days: 10, cities: 3, hotels: 3, activities: 10, transfers: 8, tickets: 6 },
  meals: ["Daily breakfast at your Kuta hotel", "Daily breakfast at your Ubud hotel", "Daily breakfast at your Seminyak hotel", "Other lunches and dinners are not included, so you can try Bali's caf\u00e9s and warungs"],
  vehicles: [[2, 'Toyota Avanza or Daihatsu Xenia'], [5, 'Toyota Innova Reborn'], [10, 'Toyota Hiace']],
  transferDetails: [
    { day: 1, title: "Private transfer to your Kuta hotel", from: "Denpasar Airport", to: "Kuta Hotel", note: "Meet and greet at arrivals" },
    { day: 2, title: "Private car at your disposal for 12 hours", from: "Your Kuta hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 3, title: "Private car at your disposal for 6 hours", from: "Your Kuta hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 4, title: "Private transfer to your Ubud hotel", from: "Kuta Hotel", to: "Ubud Hotel", note: "Door to door, hotel to hotel" },
    { day: 5, title: "Private car at your disposal for 12 hours", from: "Your Ubud hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 6, title: "Private car at your disposal for 6 hours", from: "Your Ubud hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 7, title: "Private transfer to your Seminyak hotel", from: "Ubud Hotel", to: "Seminyak Hotel", note: "Door to door, hotel to hotel" },
    { day: 10, title: "Private transfer to Denpasar Airport", from: "Seminyak Hotel", to: "Denpasar Airport", note: "Pick-up timed to your flight" },
  ],
  mealsByDay: [
    { day: 2, text: "Breakfast at your Kuta hotel" },
    { day: 3, text: "Breakfast at your Kuta hotel, dinner included today" },
    { day: 4, text: "Breakfast at your Ubud hotel" },
    { day: 5, text: "Breakfast at your Ubud hotel" },
    { day: 6, text: "Breakfast at your Ubud hotel" },
    { day: 7, text: "Breakfast at your Seminyak hotel" },
    { day: 8, text: "Breakfast at your Seminyak hotel" },
    { day: 9, text: "Breakfast at your Seminyak hotel" },
    { day: 10, text: "Breakfast at your Seminyak hotel" },
  ],
  mealsNote: 'Lunches and dinners other than any stated above are not included, so you can try Bali\'s cafés and warungs at your own pace.',
  gallery: heroGallery,
  services: [
    ["3 hotels", 'Accommodation'],
    ["10 experiences", 'Activities'],
    ["8 transfers", 'Transport'],
    ["9 meals", 'Meals'],
    ['24/7 support', '24/7 Support'],
    ['Customisation', 'Customise', 'Expert customisation'],
  ],
  expert: {
    name: 'Ananya', image: '/team/asia-2.webp', role: 'Bali expert at Hi Tours', createdBy: 'Trip created by',
    quote: "This 10-day Bali route moves through Kuta, Ubud and Seminyak, with the most time spent in Kuta. Expect GWK Cultural Park and Uluwatu Temple along the way, with real downtime between the sightseeing days. It's a well-paced mix of sightseeing and real rest.",
    quoteMore: "The Garuda statue is most dramatic from the lower plaza looking straight up, especially in the late-afternoon light.",
    more: 'Read more', less: 'Read less',
  },
};

const route = { stops };
const notIncluded = "Not included: international flights; Bali visa on arrival and tourist levy; lunches and dinners other than any stated; travel insurance; tips and personal expenses.";
const glance = {
  h2: 'Tour summary',
  short: "10 days in 3 parts: 3 nights in Kuta with GWK Cultural Park and Uluwatu Temple, then 3 nights in Ubud with Kintamani Viewpoint and Tegalalang Rice Terrace, then 3 nights in Seminyak with East & West Nusa Penida Island Tour and Lembongan Island Reef Cruise by Bali Hai.",
  readMore: 'Read more', readLess: 'Read less', hide: 'Hide tour summary',
  intro: "Included: 3 nights in Rama Beach Resort & Villas (Deluxe Room); 3 nights in The Royal Pita Maha (Deluxe Pool Villa); 3 nights in Impiana Villa (1 Bedroom Pool Villa) with daily breakfast; all listed activities and entrance tickets; all transfers by private car.",
  intro2: notIncluded,
  accommodationHeading: 'Hotel', highlightsHeading: 'Key highlights', dayHeading: 'Day', routeHeading: 'Route',
  days: [
    { title: "Day 1: Arrival in Kuta", text: "Denpasar Airport → Kuta", hotel: "Rama Beach Resort & Villas or similar", highlights: ["Airport transfer", "Evening at leisure"] },
    { title: "Day 2: South Bali: GWK, Uluwatu & Kecak", text: "Kuta → GWK → Uluwatu → Kuta", hotel: "Rama Beach Resort & Villas or similar", highlights: ["Breakfast", "GWK Cultural Park", "Uluwatu Temple", "Kecak Fire Dance"] },
    { title: "Day 3: Deluxe candlelight dinner", text: "Kuta → Jimbaran → Kuta", hotel: "Rama Beach Resort & Villas or similar", highlights: ["Breakfast", "Jimbaran Candlelight Dinner (Deluxe)"] },
    { title: "Day 4: Kuta to Ubud", text: "Kuta → Ubud", hotel: "Rama Beach Resort & Villas or similar", highlights: ["Breakfast", "Transfer to Ubud", "Evening at leisure"] },
    { title: "Day 5: Kintamani, Tegalalang & Ubud Palace", text: "Ubud → Kintamani → Tegalalang → Ubud Palace → Ubud", hotel: "The Royal Pita Maha or similar", highlights: ["Breakfast", "Kintamani Viewpoint", "Tegalalang Rice Terrace", "Ubud Palace"] },
    { title: "Day 6: Deluxe Balinese spa & leisure", text: "Your Ubud → Sightseeing for the day, and back", hotel: "The Royal Pita Maha or similar", highlights: ["Breakfast", "Traditional Balinese Massage"] },
    { title: "Day 7: Ubud to Seminyak", text: "Ubud → Seminyak", hotel: "The Royal Pita Maha or similar", highlights: ["Breakfast", "Transfer to Seminyak", "Evening at leisure"] },
    { title: "Day 8: East & West Nusa Penida", text: "Seminyak → Nusa Penida → Seminyak", hotel: "Impiana Villa or similar", highlights: ["Breakfast", "East & West Nusa Penida Island Tour"] },
    { title: "Day 9: Bali Hai Lembongan reef cruise", text: "Seminyak → Lembongan → Seminyak", hotel: "Impiana Villa or similar", highlights: ["Breakfast", "Lembongan Island Reef Cruise by Bali Hai"] },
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

export const baliGrandHoneymoonKutaUbudSeminyakR08N09S5BySlug = { [detail.slug]: { detail, route, glance, crumbs } };

export const baliGrandHoneymoonKutaUbudSeminyakR08N09S5Product = {
  slug: "book/bali-grand-honeymoon-r08-09-5s", liveKey: "bali-grand-honeymoon-r08-09-5s", places: ["Kuta", "Ubud", "Seminyak"], href: "/asia/book/bali-grand-honeymoon-r08-09-5s",
  tag: detail.tag, styles: detail.tags, title: detail.title, alt: detail.alt,
  days: 10, stops: 3, hotels: 3, cities: 3, activities: 10, transfers: 8, meals: 9,
  price: 137890, noSale: true, fixedDiscountPercent: 10, images: cardImages, stars: [5],
};
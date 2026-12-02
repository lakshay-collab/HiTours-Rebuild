// Bali Grand Romance: Seminyak, Ubud and Kuta: 9 nights, priced live from the supplier data (see backend/bali10_live.py).
// Source package id bali-grand-romance-r09-09-5s from the Bali_Book_and_Go supplier import.
const stored = (url) => `${process.env.REACT_APP_BACKEND_URL}/api/media?u=${encodeURIComponent(url)}`;
const img = (p) => stored(`https://media1.thrillophilia.com/filestore/${p}?w=1400&dpr=1`);
const DAY_MARK = '__day__';

const P = {
  i_A034: "/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/2.jpg",
  i_A120: "/bali-media/activities/bali-hai-sunset-dinner-cruise/1.jpeg",
  i_A138: "/bali-media/activities/traditional-balinese-massage/2.jpg",
  i_A141: "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg",
  i_T022: "/bali-media/tickets/kintamani/2.jpeg",
  i_T042: "/bali-media/tickets/tegalalang-rice-terrace/2.jpg",
  i_T049: "/bali-media/tickets/ubud-palace/1.jpeg",
  i_T051: "/bali-media/tickets/uluwatu-temple/2.jpeg",
  i_T061: "/bali-media/tickets/kecak-dance/2.jpeg",
  i_T062: "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg",
};

const heroGallery = ["/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/1.jpg", "/bali-media/activities/bali-hai-sunset-dinner-cruise/2.jpg", "/bali-media/tickets/kintamani/1.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/1.jpeg", "/bali-media/tickets/ubud-palace/2.jpg", "/bali-media/activities/traditional-balinese-massage/3.jpg", "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg", "/bali-media/tickets/uluwatu-temple/1.jpg", "/bali-media/tickets/kecak-dance/1.jpeg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg"];
const cardImages = ["/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/1.jpg", "/bali-media/activities/bali-hai-sunset-dinner-cruise/2.jpg", "/bali-media/tickets/kintamani/1.jpeg"];

const stops = [
  {
    letter: "A", name: "Seminyak", dayLabel: "Day 1 to 4",
    images: [P.i_A120, P.i_A034],
    dayImages: { 1: ["/bali-media/destinations/seminyak/7.jpg", "/bali-media/hotels/impiana-villa/2.jpg", "/bali-media/hotels/impiana-villa/1.jpg"], 2: ["/bali-media/activities/bali-hai-sunset-dinner-cruise/2.jpg", "/bali-media/activities/bali-hai-sunset-dinner-cruise/1.jpeg", "/bali-media/hotels/aldeoz-grand-kancana-villa/2.jpg"], 3: ["/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/3.jpeg", "/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/2.jpg", "/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/1.jpg"], 4: ["/bali-media/hotels/the-royal-pita-maha/2.jpg", "/bali-media/hotels/the-royal-pita-maha/1.jpg", "/bali-media/destinations/ubud/2.jpg"] },
    bullets: [
      "__day__Day 1 · Arrival in Seminyak",
      "transfer::Private transfer to your Seminyak hotel",
      "__day__Day 2 · Bali Hai sunset dinner cruise",
      "Breakfast at the hotel",
      "activity::Bali Hai Sunset Dinner Cruise",
      "__day__Day 3 · East & West Nusa Penida",
      "Breakfast at the hotel",
      "activity::East & West Nusa Penida Island Tour",
    ],
    accommodation: {
      name: "Impiana Villa or similar",
      description: "3 nights · Breakfast · 1 Bedroom Pool Villa · 5★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/impiana-villa/2.jpg", "/bali-media/hotels/impiana-villa/1.jpg"],
      similar: [],
    },
    activities: [
      { name: "Bali Hai Sunset Dinner Cruise", day: 2, includes: ["Bali Hai II sunset dinner cruise from Benoa Harbour", "Private round-trip hotel transfers", "Welcome drink and canapés", "International buffet dinner", "Live music and dance performances on board"], optional: false, image: P.i_A120, description: "An evening cruise out of Benoa Harbour with dinner and live music on board as the sun goes down over the water." },
      { name: "East & West Nusa Penida Island Tour", day: 3, includes: ["Sightseeing at Broken Beach, Angel’s Billabong, Kelingking Beach and Diamond Beach", "Local island transfers by private vehicle", "A simple local lunch"], optional: false, image: P.i_A034, description: "A full-day speedboat trip covering both coasts of Nusa Penida, from Kelingking Beach and Broken Beach on the west to the eastern viewpoints, with time for photos along the way." },
    ],
    program: { name: "Seminyak", description: "3 nights in Seminyak with Bali Hai Sunset Dinner Cruise and East & West Nusa Penida Island Tour.", image: P.i_A120 },
  },
  {
    letter: "B", name: "Ubud", dayLabel: "Day 4 to 7",
    images: [P.i_T022, P.i_T042, P.i_T049, P.i_A138],
    dayImages: { 4: ["/bali-media/tickets/sacred-monkey-forest-near-ulundanu/2.jpg", "/bali-media/tickets/campuhan-ridge-walk/1.jpg", "/bali-media/tickets/gunung-kawi-temple-sebatu/1.jpg"], 5: ["/bali-media/tickets/kintamani/1.jpeg", "/bali-media/tickets/kintamani/2.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/1.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/2.jpg"], 6: ["/bali-media/activities/traditional-balinese-massage/1.jpg", "/bali-media/activities/traditional-balinese-massage/2.jpg", "/bali-media/activities/traditional-balinese-massage/3.jpg"], 7: ["/bali-media/hotels/rama-beach-resort-and-villas/2.jpg", "/bali-media/hotels/rama-beach-resort-and-villas/1.jpg", "/bali-media/tickets/kuta-beach/2.jpg"] },
    bullets: [
      "__day__Day 4 · Seminyak to Ubud",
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
    letter: "C", name: "Kuta", dayLabel: "Day 7 to 10",
    images: [P.i_T062, P.i_T051, P.i_T061, P.i_A141],
    dayImages: { 7: ["/bali-media/destinations/kuta/2.jpg", "/bali-media/destinations/kuta/10.jpg", "/bali-media/destinations/kuta/6.jpg"], 8: ["/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg", "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg", "/bali-media/tickets/uluwatu-temple/1.jpg", "/bali-media/tickets/uluwatu-temple/2.jpeg"], 9: ["/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg", "/bali-media/destinations/kuta/5.jpg"], 10: ["/bali-media/destinations/kuta/3.jpg", "/bali-media/tickets/kuta-beach/1.jpg", "/bali-media/destinations/kuta/1.jpg"] },
    bullets: [
      "__day__Day 7 · Ubud to Kuta",
      "Breakfast at the hotel",
      "transfer::Private transfer to your Kuta hotel",
      "__day__Day 8 · South Bali: GWK, Uluwatu & Kecak",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::GWK Cultural Park, entrance ticket included",
      "activity::Uluwatu Temple, entrance ticket included",
      "activity::Kecak Fire Dance, entrance ticket included",
      "__day__Day 9 · Deluxe Jimbaran candlelight dinner",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 6 hours",
      "activity::Jimbaran Candlelight Dinner (Deluxe)",
      "__day__Day 10 · Departure from Bali",
      "Breakfast at the hotel",
      "transfer::Private transfer to Denpasar Airport",
    ],
    accommodation: {
      name: "Rama Beach Resort & Villas or similar",
      description: "3 nights · Breakfast · Deluxe Room · 5★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/rama-beach-resort-and-villas/2.jpg", "/bali-media/hotels/rama-beach-resort-and-villas/1.jpg"],
      similar: [{ name: "Ramayana Suites & Resort", stars: 5, room: "Grand Deluxe Room", image: "/bali-media/hotels/ramayana-suites-and-resort/1.jpg" }, { name: "Bintang Bali Resort", stars: 5, room: "Deluxe Room", image: "/bali-media/hotels/bintang-bali-resort/1.jpg" }, { name: "The Anvaya Beach Resort Bali", stars: 5, room: "Deluxe Room", image: "/bali-media/hotels/the-anvaya-beach-resort-bali/2.jpg" }],
    },
    activities: [
      { name: "GWK Cultural Park", day: 8, includes: ["Entrance ticket to Garuda Wisnu Kencana (GWK) Cultural Park", "Sightseeing around the giant Garuda statue and grounds"], optional: false, image: P.i_T062, description: "Home to the giant Garuda Wisnu Kencana statue and a wide cultural park with Balinese performances." },
      { name: "Uluwatu Temple", day: 8, includes: ["Entrance ticket to Uluwatu Temple", "Sightseeing at the clifftop sea temple"], optional: false, image: P.i_T051, description: "A sea temple perched on a cliff above the surf, one of Bali's most photographed sights." },
      { name: "Kecak Fire Dance", day: 8, includes: ["Pre-booked entry to the Kecak fire dance", "Reserved seating in the temple amphitheatre"], optional: false, image: P.i_T061, description: "A traditional Balinese dance performed by firelight in the temple amphitheatre, with a chanting chorus in place of instruments." },
      { name: "Jimbaran Candlelight Dinner (Deluxe)", day: 9, includes: ["Deluxe candlelit table set up on Jimbaran Beach", "Dinner included; wine is not"], optional: false, image: P.i_A141, description: "A deluxe candlelit dinner setup on the sand at Jimbaran Beach, with a more elaborate table and seating. Dinner included; wine is not." },
    ],
    program: { name: "Kuta", description: "3 nights in Kuta with GWK Cultural Park, Uluwatu Temple and Kecak Fire Dance.", image: P.i_T062 },
  },
];

const detail = {
  slug: "bali-grand-romance-r09-09-5s",
  ctaHref: '/l/bali/enquiry/passengers/',
  cta: 'Design Your Escape',
  sub: 'Your travel plan, no obligation and tailor made',
  banner: 'Worry free planning: flexible rebooking and cancellation options on your land programme.',
  title: "Bali Grand Romance: Seminyak, Ubud and Kuta",
  shortTitle: "Bali Grand Romance: Seminyak, Ubud and Kuta",
  alt: "Bali Grand Romance: Seminyak, Ubud and Kuta — Bali",
  days: "10 days / 9 nights",
  stations: "3 stops",
  transport: 'Private air conditioned car with driver for every transfer and sightseeing day',
  tag: "Honeymoon",
  tags: ['Honeymoon', 'Culture'],
  price: 133390,
  live: "bali-grand-romance-r09-09-5s",
  fixedDiscountPercent: 10,
  routeLabel: 'This holiday takes you to',
  routeCities: ["Seminyak", "Ubud", "Kuta"],
  stats: { days: 10, cities: 3, hotels: 3, activities: 10, transfers: 8, tickets: 6 },
  meals: ["Daily breakfast at your Seminyak hotel", "Daily breakfast at your Ubud hotel", "Daily breakfast at your Kuta hotel", "Other lunches and dinners are not included, so you can try Bali's caf\u00e9s and warungs"],
  vehicles: [[2, 'Toyota Avanza or Daihatsu Xenia'], [5, 'Toyota Innova Reborn'], [10, 'Toyota Hiace']],
  transferDetails: [
    { day: 1, title: "Private transfer to your Seminyak hotel", from: "Denpasar Airport", to: "Seminyak Hotel", note: "Meet and greet at arrivals" },
    { day: 4, title: "Private transfer to your Ubud hotel", from: "Seminyak Hotel", to: "Ubud Hotel", note: "Door to door, hotel to hotel" },
    { day: 5, title: "Private car at your disposal for 12 hours", from: "Your Ubud hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 6, title: "Private car at your disposal for 6 hours", from: "Your Ubud hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 7, title: "Private transfer to your Kuta hotel", from: "Ubud Hotel", to: "Kuta Hotel", note: "Door to door, hotel to hotel" },
    { day: 8, title: "Private car at your disposal for 12 hours", from: "Your Kuta hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 9, title: "Private car at your disposal for 6 hours", from: "Your Kuta hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 10, title: "Private transfer to Denpasar Airport", from: "Kuta Hotel", to: "Denpasar Airport", note: "Pick-up timed to your flight" },
  ],
  mealsByDay: [
    { day: 2, text: "Breakfast at your Seminyak hotel, dinner included today" },
    { day: 3, text: "Breakfast at your Seminyak hotel" },
    { day: 4, text: "Breakfast at your Ubud hotel" },
    { day: 5, text: "Breakfast at your Ubud hotel" },
    { day: 6, text: "Breakfast at your Ubud hotel" },
    { day: 7, text: "Breakfast at your Kuta hotel" },
    { day: 8, text: "Breakfast at your Kuta hotel" },
    { day: 9, text: "Breakfast at your Kuta hotel, dinner included today" },
    { day: 10, text: "Breakfast at your Kuta hotel" },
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
    quote: "The route threads together Seminyak, Ubud and Kuta over 10 days, starting with 3 nights in Seminyak. The highlights are Bali Hai Sunset Dinner Cruise and East & West Nusa Penida Island Tour, and there's still enough breathing room to actually enjoy Seminyak.",
    quoteMore: "Book a seat on the upper deck if you can — the sunset view over Benoa Harbour is best from up there.",
    more: 'Read more', less: 'Read less',
  },
};

const route = { stops };
const notIncluded = "Not included: international flights; Bali visa on arrival and tourist levy; lunches and dinners other than any stated; travel insurance; tips and personal expenses.";
const glance = {
  h2: 'Tour summary',
  short: "10 days in 3 parts: 3 nights in Seminyak with Bali Hai Sunset Dinner Cruise and East & West Nusa Penida Island Tour, then 3 nights in Ubud with Kintamani Viewpoint and Tegalalang Rice Terrace, then 3 nights in Kuta with GWK Cultural Park and Uluwatu Temple.",
  readMore: 'Read more', readLess: 'Read less', hide: 'Hide tour summary',
  intro: "Included: 3 nights in Impiana Villa (1 Bedroom Pool Villa); 3 nights in The Royal Pita Maha (Deluxe Pool Villa); 3 nights in Rama Beach Resort & Villas (Deluxe Room) with daily breakfast; all listed activities and entrance tickets; all transfers by private car.",
  intro2: notIncluded,
  accommodationHeading: 'Hotel', highlightsHeading: 'Key highlights', dayHeading: 'Day', routeHeading: 'Route',
  days: [
    { title: "Day 1: Arrival in Seminyak", text: "Denpasar Airport → Seminyak", hotel: "Impiana Villa or similar", highlights: ["Airport transfer", "Evening at leisure"] },
    { title: "Day 2: Bali Hai sunset dinner cruise", text: "Seminyak → Benoa → Seminyak", hotel: "Impiana Villa or similar", highlights: ["Breakfast", "Bali Hai Sunset Dinner Cruise"] },
    { title: "Day 3: East & West Nusa Penida", text: "Seminyak → Nusa Penida → Seminyak", hotel: "Impiana Villa or similar", highlights: ["Breakfast", "East & West Nusa Penida Island Tour"] },
    { title: "Day 4: Seminyak to Ubud", text: "Seminyak → Ubud", hotel: "Impiana Villa or similar", highlights: ["Breakfast", "Transfer to Ubud", "Evening at leisure"] },
    { title: "Day 5: Kintamani, Tegalalang & Ubud Palace", text: "Ubud → Kintamani → Tegalalang → Ubud Palace → Ubud", hotel: "The Royal Pita Maha or similar", highlights: ["Breakfast", "Kintamani Viewpoint", "Tegalalang Rice Terrace", "Ubud Palace"] },
    { title: "Day 6: Deluxe Balinese spa & leisure", text: "Your Ubud → Sightseeing for the day, and back", hotel: "The Royal Pita Maha or similar", highlights: ["Breakfast", "Traditional Balinese Massage"] },
    { title: "Day 7: Ubud to Kuta", text: "Ubud → Kuta", hotel: "The Royal Pita Maha or similar", highlights: ["Breakfast", "Transfer to Kuta", "Evening at leisure"] },
    { title: "Day 8: South Bali: GWK, Uluwatu & Kecak", text: "Kuta → GWK → Uluwatu → Kuta", hotel: "Rama Beach Resort & Villas or similar", highlights: ["Breakfast", "GWK Cultural Park", "Uluwatu Temple", "Kecak Fire Dance"] },
    { title: "Day 9: Deluxe Jimbaran candlelight dinner", text: "Kuta → Jimbaran → Kuta", hotel: "Rama Beach Resort & Villas or similar", highlights: ["Breakfast", "Jimbaran Candlelight Dinner (Deluxe)"] },
    { title: "Day 10: Departure from Bali", text: "Kuta → Denpasar Airport", hotel: "No overnight stay", highlights: ["Breakfast", "Airport transfer"] },
  ],
  outro: notIncluded,
};

const crumbs = [
  { label: 'Destinations', href: '/#destinations' },
  { label: 'Asia', href: '/asia' },
  { label: 'Bali', href: '/asia/bali' },
  { label: detail.title },
];

export const baliGrandRomanceSeminyakUbudKutaR09N09S5BySlug = { [detail.slug]: { detail, route, glance, crumbs } };

export const baliGrandRomanceSeminyakUbudKutaR09N09S5Product = {
  slug: "book/bali-grand-romance-r09-09-5s", liveKey: "bali-grand-romance-r09-09-5s", places: ["Seminyak", "Ubud", "Kuta"], href: "/asia/book/bali-grand-romance-r09-09-5s",
  tag: detail.tag, styles: detail.tags, title: detail.title, alt: detail.alt,
  days: 10, stops: 3, hotels: 3, cities: 3, activities: 10, transfers: 8, meals: 9,
  price: 133390, noSale: true, fixedDiscountPercent: 10, images: cardImages, stars: [5],
};
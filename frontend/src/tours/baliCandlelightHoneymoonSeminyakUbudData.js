// Bali Candlelight Honeymoon: Seminyak and Ubud: 7 nights, priced live from the supplier data (see backend/bali10_live.py).
// Source package id bali-candlelight-honeymoon-r06-07-5s from the Bali_Book_and_Go supplier import.
const stored = (url) => `${process.env.REACT_APP_BACKEND_URL}/api/media?u=${encodeURIComponent(url)}`;
const img = (p) => stored(`https://media1.thrillophilia.com/filestore/${p}?w=1400&dpr=1`);
const DAY_MARK = '__day__';

const P = {
  i_A034: "/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/2.jpg",
  i_A120: "/bali-media/activities/bali-hai-sunset-dinner-cruise/1.jpeg",
  i_A141: "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg",
  i_T007: "/bali-media/tickets/besakih-temple/2.jpg",
  i_T022: "/bali-media/tickets/kintamani/1.jpeg",
  i_T042: "/bali-media/tickets/tegalalang-rice-terrace/1.jpeg",
  i_T049: "/bali-media/tickets/ubud-palace/2.jpg",
  i_T054: "/bali-media/tickets/penglipuran-village/1.jpg",
};

const heroGallery = ["/bali-media/activities/bali-hai-sunset-dinner-cruise/2.jpg", "/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/1.jpg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg", "/bali-media/tickets/kintamani/2.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/2.jpg", "/bali-media/tickets/ubud-palace/1.jpeg", "/bali-media/tickets/besakih-temple/1.jpg", "/bali-media/tickets/penglipuran-village/2.jpeg"];
const cardImages = ["/bali-media/activities/bali-hai-sunset-dinner-cruise/2.jpg", "/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/1.jpg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg"];

const stops = [
  {
    letter: "A", name: "Seminyak", dayLabel: "Day 1 to 5",
    images: [P.i_A120, P.i_A034, P.i_A141],
    dayImages: { 1: ["/bali-media/destinations/seminyak/2.jpg", "/bali-media/hotels/impiana-villa/2.jpg", "/bali-media/hotels/impiana-villa/1.jpg"], 2: ["/bali-media/activities/bali-hai-sunset-dinner-cruise/2.jpg", "/bali-media/activities/bali-hai-sunset-dinner-cruise/1.jpeg", "/bali-media/hotels/aldeoz-grand-kancana-villa/1.webp"], 3: ["/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/3.jpeg", "/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/2.jpg", "/bali-media/activities/east-and-west-nusa-penida-mixed-island-tour/1.jpg"], 4: ["/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg", "/bali-media/destinations/seminyak/3.jpg"], 5: ["/bali-media/hotels/the-royal-pita-maha/2.jpg", "/bali-media/hotels/the-royal-pita-maha/1.jpg", "/bali-media/destinations/ubud/1.jpg"] },
    bullets: [
      "__day__Day 1 · Arrival in Seminyak",
      "transfer::Private transfer to your Seminyak hotel",
      "__day__Day 2 · Bali Hai sunset dinner cruise",
      "Breakfast at the hotel",
      "activity::Bali Hai Sunset Dinner Cruise",
      "__day__Day 3 · East & West Nusa Penida",
      "Breakfast at the hotel",
      "activity::East & West Nusa Penida Island Tour",
      "__day__Day 4 · Deluxe candlelight dinner",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 6 hours",
      "activity::Jimbaran Candlelight Dinner (Deluxe)",
    ],
    accommodation: {
      name: "Impiana Villa or similar",
      description: "4 nights · Breakfast · 1 Bedroom Pool Villa · 5★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/impiana-villa/2.jpg", "/bali-media/hotels/impiana-villa/1.jpg"],
      similar: [],
    },
    activities: [
      { name: "Bali Hai Sunset Dinner Cruise", day: 2, includes: ["Bali Hai II sunset dinner cruise from Benoa Harbour", "Private round-trip hotel transfers", "Welcome drink and canapés", "International buffet dinner", "Live music and dance performances on board"], optional: false, image: P.i_A120, description: "An evening cruise out of Benoa Harbour with dinner and live music on board as the sun goes down over the water." },
      { name: "East & West Nusa Penida Island Tour", day: 3, includes: ["Sightseeing at Broken Beach, Angel’s Billabong, Kelingking Beach and Diamond Beach", "Local island transfers by private vehicle", "A simple local lunch"], optional: false, image: P.i_A034, description: "A full-day speedboat trip covering both coasts of Nusa Penida, from Kelingking Beach and Broken Beach on the west to the eastern viewpoints, with time for photos along the way." },
      { name: "Jimbaran Candlelight Dinner (Deluxe)", day: 4, includes: ["Deluxe candlelit table set up on Jimbaran Beach", "Dinner included; wine is not"], optional: false, image: P.i_A141, description: "A deluxe candlelit dinner setup on the sand at Jimbaran Beach, with a more elaborate table and seating. Dinner included; wine is not." },
    ],
    program: { name: "Seminyak", description: "4 nights in Seminyak with Bali Hai Sunset Dinner Cruise, East & West Nusa Penida Island Tour and Jimbaran Candlelight Dinner (Deluxe).", image: P.i_A120 },
  },
  {
    letter: "B", name: "Ubud", dayLabel: "Day 5 to 8",
    images: [P.i_T022, P.i_T042, P.i_T049, P.i_T007, P.i_T054],
    dayImages: { 5: ["/bali-media/destinations/ubud/4.jpg", "/bali-media/destinations/ubud/9.jpg", "/bali-media/destinations/ubud/3.jpg"], 6: ["/bali-media/tickets/kintamani/1.jpeg", "/bali-media/tickets/kintamani/2.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/1.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/2.jpg"], 7: ["/bali-media/tickets/besakih-temple/1.jpg", "/bali-media/tickets/besakih-temple/2.jpg", "/bali-media/tickets/penglipuran-village/2.jpeg", "/bali-media/tickets/penglipuran-village/1.jpg"], 8: ["/bali-media/tickets/sacred-monkey-forest-near-ulundanu/1.jpg", "/bali-media/tickets/campuhan-ridge-walk/2.jpg", "/bali-media/destinations/ubud/5.jpg"] },
    bullets: [
      "__day__Day 5 · Seminyak to Ubud",
      "Breakfast at the hotel",
      "transfer::Private transfer to your Ubud hotel",
      "__day__Day 6 · Kintamani, Tegalalang & Ubud Palace",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::Kintamani Viewpoint, entrance ticket included",
      "activity::Tegalalang Rice Terrace, entrance ticket included",
      "activity::Ubud Palace, entrance ticket included",
      "__day__Day 7 · Besakih Temple & Penglipuran Village",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::Besakih Temple, entrance ticket included",
      "activity::Penglipuran Village, entrance ticket included",
      "__day__Day 8 · Departure from Bali",
      "Breakfast at the hotel",
      "transfer::Private transfer to Denpasar Airport",
    ],
    accommodation: {
      name: "The Royal Pita Maha or similar",
      description: "3 nights · Breakfast · Deluxe Pool Villa · 5★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/the-royal-pita-maha/2.jpg", "/bali-media/hotels/the-royal-pita-maha/1.jpg"],
      similar: [],
    },
    activities: [
      { name: "Kintamani Viewpoint", day: 6, includes: ["Entrance to the Kintamani viewpoint", "Views over active Mount Batur and its volcanic landscape"], optional: false, image: P.i_T022, description: "A clifftop viewpoint over active Mount Batur and its volcanic landscape." },
      { name: "Tegalalang Rice Terrace", day: 6, includes: ["Entrance ticket to Tegalalang Rice Terrace", "Sightseeing across the stepped hillside terraces"], optional: false, image: P.i_T042, description: "Ubud's best-known rice terrace, its steep tiers cut into the hillside." },
      { name: "Ubud Palace", day: 6, includes: ["Entrance ticket to Ubud Palace (Puri Saren Agung)", "Sightseeing at the historic royal residence"], optional: false, image: P.i_T049, description: "Puri Saren Agung, the historic seat of the Ubud royal family, known for its Balinese architecture." },
      { name: "Besakih Temple", day: 7, includes: ["Entrance ticket to Besakih Temple", "Sightseeing across Bali’s largest and holiest temple complex"], optional: false, image: P.i_T007, description: "Bali's largest and holiest temple complex, spread across the slopes of Mount Agung." },
      { name: "Penglipuran Village", day: 7, includes: ["Entrance ticket to Penglipuran Village", "Sightseeing through the traditional, car-free village lane"], optional: false, image: P.i_T054, description: "A traditional Balinese village known for its uniform architecture and car-free central lane." },
    ],
    program: { name: "Ubud", description: "3 nights in Ubud with Kintamani Viewpoint, Tegalalang Rice Terrace and Ubud Palace.", image: P.i_T022 },
  },
];

const detail = {
  slug: "bali-candlelight-honeymoon-r06-07-5s",
  ctaHref: '/l/bali/enquiry/passengers/',
  cta: 'Design Your Escape',
  sub: 'Your travel plan, no obligation and tailor made',
  banner: 'Worry free planning: flexible rebooking and cancellation options on your land programme.',
  title: "Bali Candlelight Honeymoon: Seminyak and Ubud",
  shortTitle: "Bali Candlelight Honeymoon: Seminyak and Ubud",
  alt: "Bali Candlelight Honeymoon: Seminyak and Ubud — Bali",
  days: "8 days / 7 nights",
  stations: "2 stops",
  transport: 'Private air conditioned car with driver for every transfer and sightseeing day',
  tag: "Honeymoon",
  tags: ['Honeymoon', 'Culture'],
  price: 127950,
  live: "bali-candlelight-honeymoon-r06-07-5s",
  fixedDiscountPercent: 10,
  routeLabel: 'This holiday takes you to',
  routeCities: ["Seminyak", "Ubud"],
  stats: { days: 8, cities: 2, hotels: 2, activities: 8, transfers: 6, tickets: 5 },
  meals: ["Daily breakfast at your Seminyak hotel", "Daily breakfast at your Ubud hotel", "Other lunches and dinners are not included, so you can try Bali's caf\u00e9s and warungs"],
  vehicles: [[2, 'Toyota Avanza or Daihatsu Xenia'], [5, 'Toyota Innova Reborn'], [10, 'Toyota Hiace']],
  transferDetails: [
    { day: 1, title: "Private transfer to your Seminyak hotel", from: "Denpasar Airport", to: "Seminyak Hotel", note: "Meet and greet at arrivals" },
    { day: 4, title: "Private car at your disposal for 6 hours", from: "Your Seminyak hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 5, title: "Private transfer to your Ubud hotel", from: "Seminyak Hotel", to: "Ubud Hotel", note: "Door to door, hotel to hotel" },
    { day: 6, title: "Private car at your disposal for 12 hours", from: "Your Ubud hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 7, title: "Private car at your disposal for 12 hours", from: "Your Ubud hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 8, title: "Private transfer to Denpasar Airport", from: "Ubud Hotel", to: "Denpasar Airport", note: "Pick-up timed to your flight" },
  ],
  mealsByDay: [
    { day: 2, text: "Breakfast at your Seminyak hotel, dinner included today" },
    { day: 3, text: "Breakfast at your Seminyak hotel" },
    { day: 4, text: "Breakfast at your Seminyak hotel, dinner included today" },
    { day: 5, text: "Breakfast at your Ubud hotel" },
    { day: 6, text: "Breakfast at your Ubud hotel" },
    { day: 7, text: "Breakfast at your Ubud hotel" },
    { day: 8, text: "Breakfast at your Ubud hotel" },
  ],
  mealsNote: 'Lunches and dinners other than any stated above are not included, so you can try Bali\'s cafés and warungs at your own pace.',
  gallery: heroGallery,
  services: [
    ["2 hotels", 'Accommodation'],
    ["8 experiences", 'Activities'],
    ["6 transfers", 'Transport'],
    ["7 meals", 'Meals'],
    ['24/7 support', '24/7 Support'],
    ['Customisation', 'Customise', 'Expert customisation'],
  ],
  expert: {
    name: 'Ananya', image: '/team/asia-2.webp', role: 'Bali expert at Hi Tours', createdBy: 'Trip created by',
    quote: "A 2-stop Bali itinerary covering Seminyak and Ubud, built around 4 nights in Seminyak before you move on. The highlights are Bali Hai Sunset Dinner Cruise and East & West Nusa Penida Island Tour, and there's still enough breathing room to actually enjoy Seminyak.",
    quoteMore: "Book a seat on the upper deck if you can — the sunset view over Benoa Harbour is best from up there.",
    more: 'Read more', less: 'Read less',
  },
};

const route = { stops };
const notIncluded = "Not included: international flights; Bali visa on arrival and tourist levy; lunches and dinners other than any stated; travel insurance; tips and personal expenses.";
const glance = {
  h2: 'Tour summary',
  short: "8 days in 2 parts: 4 nights in Seminyak with Bali Hai Sunset Dinner Cruise and East & West Nusa Penida Island Tour, then 3 nights in Ubud with Kintamani Viewpoint and Tegalalang Rice Terrace.",
  readMore: 'Read more', readLess: 'Read less', hide: 'Hide tour summary',
  intro: "Included: 4 nights in Impiana Villa (1 Bedroom Pool Villa); 3 nights in The Royal Pita Maha (Deluxe Pool Villa) with daily breakfast; all listed activities and entrance tickets; all transfers by private car.",
  intro2: notIncluded,
  accommodationHeading: 'Hotel', highlightsHeading: 'Key highlights', dayHeading: 'Day', routeHeading: 'Route',
  days: [
    { title: "Day 1: Arrival in Seminyak", text: "Denpasar Airport → Seminyak", hotel: "Impiana Villa or similar", highlights: ["Airport transfer", "Evening at leisure"] },
    { title: "Day 2: Bali Hai sunset dinner cruise", text: "Seminyak → Benoa → Seminyak", hotel: "Impiana Villa or similar", highlights: ["Breakfast", "Bali Hai Sunset Dinner Cruise"] },
    { title: "Day 3: East & West Nusa Penida", text: "Seminyak → Nusa Penida → Seminyak", hotel: "Impiana Villa or similar", highlights: ["Breakfast", "East & West Nusa Penida Island Tour"] },
    { title: "Day 4: Deluxe candlelight dinner", text: "Seminyak → Jimbaran → Seminyak", hotel: "Impiana Villa or similar", highlights: ["Breakfast", "Jimbaran Candlelight Dinner (Deluxe)"] },
    { title: "Day 5: Seminyak to Ubud", text: "Seminyak → Ubud", hotel: "Impiana Villa or similar", highlights: ["Breakfast", "Transfer to Ubud", "Evening at leisure"] },
    { title: "Day 6: Kintamani, Tegalalang & Ubud Palace", text: "Ubud → Kintamani → Tegalalang → Ubud Palace → Ubud", hotel: "The Royal Pita Maha or similar", highlights: ["Breakfast", "Kintamani Viewpoint", "Tegalalang Rice Terrace", "Ubud Palace"] },
    { title: "Day 7: Besakih Temple & Penglipuran Village", text: "Ubud → Besakih → Penglipuran → Ubud", hotel: "The Royal Pita Maha or similar", highlights: ["Breakfast", "Besakih Temple", "Penglipuran Village"] },
    { title: "Day 8: Departure from Bali", text: "Ubud → Denpasar Airport", hotel: "No overnight stay", highlights: ["Breakfast", "Airport transfer"] },
  ],
  outro: notIncluded,
};

const crumbs = [
  { label: 'Destinations', href: '/#destinations' },
  { label: 'Asia', href: '/asia' },
  { label: 'Bali', href: '/asia/bali' },
  { label: detail.title },
];

export const baliCandlelightHoneymoonSeminyakUbudBySlug = { [detail.slug]: { detail, route, glance, crumbs } };

export const baliCandlelightHoneymoonSeminyakUbudProduct = {
  slug: "book/bali-candlelight-honeymoon-r06-07-5s", liveKey: "bali-candlelight-honeymoon-r06-07-5s", places: ["Seminyak", "Ubud"], href: "/asia/book/bali-candlelight-honeymoon-r06-07-5s",
  tag: detail.tag, styles: detail.tags, title: detail.title, alt: detail.alt,
  days: 8, stops: 2, hotels: 2, cities: 2, activities: 8, transfers: 6, meals: 7,
  price: 127950, noSale: true, fixedDiscountPercent: 10, images: cardImages, stars: [5],
};
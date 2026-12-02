// Bali Signature Retreat: Ubud and Seminyak: 4 nights, priced live from the supplier data (see backend/bali10_live.py).
// Source package id bali-signature-retreat-r07-04-5s from the Bali_Book_and_Go supplier import.
const stored = (url) => `${process.env.REACT_APP_BACKEND_URL}/api/media?u=${encodeURIComponent(url)}`;
const img = (p) => stored(`https://media1.thrillophilia.com/filestore/${p}?w=1400&dpr=1`);
const DAY_MARK = '__day__';

const P = {
  i_A120: "/bali-media/activities/bali-hai-sunset-dinner-cruise/1.jpeg",
  i_T022: "/bali-media/tickets/kintamani/2.jpeg",
  i_T042: "/bali-media/tickets/tegalalang-rice-terrace/2.jpg",
  i_T049: "/bali-media/tickets/ubud-palace/1.jpeg",
};

const heroGallery = ["/bali-media/tickets/tegalalang-rice-terrace/1.jpeg", "/bali-media/tickets/kintamani/1.jpeg", "/bali-media/tickets/ubud-palace/2.jpg", "/bali-media/activities/bali-hai-sunset-dinner-cruise/2.jpg", "/bali-media/destinations/ubud/6.jpg"];
const cardImages = ["/bali-media/tickets/tegalalang-rice-terrace/1.jpeg", "/bali-media/tickets/kintamani/1.jpeg", "/bali-media/tickets/ubud-palace/2.jpg"];

const stops = [
  {
    letter: "A", name: "Ubud", dayLabel: "Day 1 to 3",
    images: [P.i_T022, P.i_T042, P.i_T049],
    dayImages: { 1: ["/bali-media/destinations/ubud/10.jpg", "/bali-media/hotels/the-royal-pita-maha/2.jpg", "/bali-media/hotels/the-royal-pita-maha/1.jpg"], 2: ["/bali-media/tickets/kintamani/1.jpeg", "/bali-media/tickets/kintamani/2.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/1.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/2.jpg"], 3: ["/bali-media/hotels/impiana-villa/2.jpg", "/bali-media/hotels/impiana-villa/1.jpg", "/bali-media/hotels/aldeoz-grand-kancana-villa/1.webp"] },
    bullets: [
      "__day__Day 1 · Arrival in Ubud",
      "transfer::Private transfer to your Ubud hotel",
      "__day__Day 2 · Kintamani, Tegalalang & Ubud Palace",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::Kintamani Viewpoint, entrance ticket included",
      "activity::Tegalalang Rice Terrace, entrance ticket included",
      "activity::Ubud Palace, entrance ticket included",
    ],
    accommodation: {
      name: "The Royal Pita Maha or similar",
      description: "2 nights · Breakfast · Deluxe Pool Villa · 5★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/the-royal-pita-maha/2.jpg", "/bali-media/hotels/the-royal-pita-maha/1.jpg"],
      similar: [],
    },
    activities: [
      { name: "Kintamani Viewpoint", day: 2, includes: ["Entrance to the Kintamani viewpoint", "Views over active Mount Batur and its volcanic landscape"], optional: false, image: P.i_T022, description: "A clifftop viewpoint over active Mount Batur and its volcanic landscape." },
      { name: "Tegalalang Rice Terrace", day: 2, includes: ["Entrance ticket to Tegalalang Rice Terrace", "Sightseeing across the stepped hillside terraces"], optional: false, image: P.i_T042, description: "Ubud's best-known rice terrace, its steep tiers cut into the hillside." },
      { name: "Ubud Palace", day: 2, includes: ["Entrance ticket to Ubud Palace (Puri Saren Agung)", "Sightseeing at the historic royal residence"], optional: false, image: P.i_T049, description: "Puri Saren Agung, the historic seat of the Ubud royal family, known for its Balinese architecture." },
    ],
    program: { name: "Ubud", description: "2 nights in Ubud with Kintamani Viewpoint, Tegalalang Rice Terrace and Ubud Palace.", image: P.i_T022 },
  },
  {
    letter: "B", name: "Seminyak", dayLabel: "Day 3 to 5",
    images: [P.i_A120],
    dayImages: { 3: ["/bali-media/destinations/seminyak/3.jpg", "/bali-media/destinations/seminyak/1.jpg", "/bali-media/destinations/seminyak/9.jpg"], 4: ["/bali-media/activities/bali-hai-sunset-dinner-cruise/2.jpg", "/bali-media/activities/bali-hai-sunset-dinner-cruise/1.jpeg", "/bali-media/destinations/seminyak/5.jpg"], 5: ["/bali-media/destinations/seminyak/4.jpg", "/bali-media/destinations/seminyak/6.jpg", "/bali-media/destinations/seminyak/8.jpg"] },
    bullets: [
      "__day__Day 3 · Ubud to Seminyak",
      "Breakfast at the hotel",
      "transfer::Private transfer to your Seminyak hotel",
      "__day__Day 4 · Bali Hai sunset dinner cruise",
      "Breakfast at the hotel",
      "activity::Bali Hai Sunset Dinner Cruise",
      "__day__Day 5 · Departure from Bali",
      "Breakfast at the hotel",
      "transfer::Private transfer to Denpasar Airport",
    ],
    accommodation: {
      name: "Impiana Villa or similar",
      description: "2 nights · Breakfast · 1 Bedroom Pool Villa · 5★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/impiana-villa/2.jpg", "/bali-media/hotels/impiana-villa/1.jpg"],
      similar: [],
    },
    activities: [
      { name: "Bali Hai Sunset Dinner Cruise", day: 4, includes: ["Bali Hai II sunset dinner cruise from Benoa Harbour", "Private round-trip hotel transfers", "Welcome drink and canapés", "International buffet dinner", "Live music and dance performances on board"], optional: false, image: P.i_A120, description: "An evening cruise out of Benoa Harbour with dinner and live music on board as the sun goes down over the water." },
    ],
    program: { name: "Seminyak", description: "2 nights in Seminyak with Bali Hai Sunset Dinner Cruise.", image: P.i_A120 },
  },
];

const detail = {
  slug: "bali-signature-retreat-r07-04-5s",
  ctaHref: '/l/bali/enquiry/passengers/',
  cta: 'Design Your Escape',
  sub: 'Your travel plan, no obligation and tailor made',
  banner: 'Worry free planning: flexible rebooking and cancellation options on your land programme.',
  title: "Bali Signature Retreat: Ubud and Seminyak",
  shortTitle: "Bali Signature Retreat: Ubud and Seminyak",
  alt: "Bali Signature Retreat: Ubud and Seminyak — Bali",
  days: "5 days / 4 nights",
  stations: "2 stops",
  transport: 'Private air conditioned car with driver for every transfer and sightseeing day',
  tag: "Honeymoon",
  tags: ['Honeymoon', 'Culture'],
  price: 74740,
  live: "bali-signature-retreat-r07-04-5s",
  fixedDiscountPercent: 10,
  routeLabel: 'This holiday takes you to',
  routeCities: ["Ubud", "Seminyak"],
  stats: { days: 5, cities: 2, hotels: 2, activities: 4, transfers: 4, tickets: 3 },
  meals: ["Daily breakfast at your Ubud hotel", "Daily breakfast at your Seminyak hotel", "Other lunches and dinners are not included, so you can try Bali's caf\u00e9s and warungs"],
  vehicles: [[2, 'Toyota Avanza or Daihatsu Xenia'], [5, 'Toyota Innova Reborn'], [10, 'Toyota Hiace']],
  transferDetails: [
    { day: 1, title: "Private transfer to your Ubud hotel", from: "Denpasar Airport", to: "Ubud Hotel", note: "Meet and greet at arrivals" },
    { day: 2, title: "Private car at your disposal for 12 hours", from: "Your Ubud hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 3, title: "Private transfer to your Seminyak hotel", from: "Ubud Hotel", to: "Seminyak Hotel", note: "Door to door, hotel to hotel" },
    { day: 5, title: "Private transfer to Denpasar Airport", from: "Seminyak Hotel", to: "Denpasar Airport", note: "Pick-up timed to your flight" },
  ],
  mealsByDay: [
    { day: 2, text: "Breakfast at your Ubud hotel" },
    { day: 3, text: "Breakfast at your Seminyak hotel" },
    { day: 4, text: "Breakfast at your Seminyak hotel, dinner included today" },
    { day: 5, text: "Breakfast at your Seminyak hotel" },
  ],
  mealsNote: 'Lunches and dinners other than any stated above are not included, so you can try Bali\'s cafés and warungs at your own pace.',
  gallery: heroGallery,
  services: [
    ["2 hotels", 'Accommodation'],
    ["4 experiences", 'Activities'],
    ["4 transfers", 'Transport'],
    ["4 meals", 'Meals'],
    ['24/7 support', '24/7 Support'],
    ['Customisation', 'Customise', 'Expert customisation'],
  ],
  expert: {
    name: 'Ananya', image: '/team/asia-2.webp', role: 'Bali expert at Hi Tours', createdBy: 'Trip created by',
    quote: "A 2-stop Bali itinerary covering Ubud and Seminyak, built around 2 nights in Ubud before you move on. Between Kintamani Viewpoint and Tegalalang Rice Terrace, there's a good balance of culture, scenery and proper rest.",
    quoteMore: "Mount Batur is often clearest in the early morning before clouds roll in later in the day.",
    more: 'Read more', less: 'Read less',
  },
};

const route = { stops };
const notIncluded = "Not included: international flights; Bali visa on arrival and tourist levy; lunches and dinners other than any stated; travel insurance; tips and personal expenses.";
const glance = {
  h2: 'Tour summary',
  short: "5 days in 2 parts: 2 nights in Ubud with Kintamani Viewpoint and Tegalalang Rice Terrace, then 2 nights in Seminyak with Bali Hai Sunset Dinner Cruise.",
  readMore: 'Read more', readLess: 'Read less', hide: 'Hide tour summary',
  intro: "Included: 2 nights in The Royal Pita Maha (Deluxe Pool Villa); 2 nights in Impiana Villa (1 Bedroom Pool Villa) with daily breakfast; all listed activities and entrance tickets; all transfers by private car.",
  intro2: notIncluded,
  accommodationHeading: 'Hotel', highlightsHeading: 'Key highlights', dayHeading: 'Day', routeHeading: 'Route',
  days: [
    { title: "Day 1: Arrival in Ubud", text: "Denpasar Airport → Ubud", hotel: "The Royal Pita Maha or similar", highlights: ["Airport transfer", "Evening at leisure"] },
    { title: "Day 2: Kintamani, Tegalalang & Ubud Palace", text: "Ubud → Kintamani → Tegalalang → Ubud Palace → Ubud", hotel: "The Royal Pita Maha or similar", highlights: ["Breakfast", "Kintamani Viewpoint", "Tegalalang Rice Terrace", "Ubud Palace"] },
    { title: "Day 3: Ubud to Seminyak", text: "Ubud → Seminyak", hotel: "The Royal Pita Maha or similar", highlights: ["Breakfast", "Transfer to Seminyak", "Evening at leisure"] },
    { title: "Day 4: Bali Hai sunset dinner cruise", text: "Seminyak → Benoa → Seminyak", hotel: "Impiana Villa or similar", highlights: ["Breakfast", "Bali Hai Sunset Dinner Cruise"] },
    { title: "Day 5: Departure from Bali", text: "Seminyak → Denpasar Airport", hotel: "No overnight stay", highlights: ["Breakfast", "Airport transfer"] },
  ],
  outro: notIncluded,
};

const crumbs = [
  { label: 'Destinations', href: '/#destinations' },
  { label: 'Asia', href: '/asia' },
  { label: 'Bali', href: '/asia/bali' },
  { label: detail.title },
];

export const baliSignatureRetreatUbudSeminyakR07N04S5BySlug = { [detail.slug]: { detail, route, glance, crumbs } };

export const baliSignatureRetreatUbudSeminyakR07N04S5Product = {
  slug: "book/bali-signature-retreat-r07-04-5s", liveKey: "bali-signature-retreat-r07-04-5s", places: ["Ubud", "Seminyak"], href: "/asia/book/bali-signature-retreat-r07-04-5s",
  tag: detail.tag, styles: detail.tags, title: detail.title, alt: detail.alt,
  days: 5, stops: 2, hotels: 2, cities: 2, activities: 4, transfers: 4, meals: 4,
  price: 74740, noSale: true, fixedDiscountPercent: 10, images: cardImages, stars: [5],
};
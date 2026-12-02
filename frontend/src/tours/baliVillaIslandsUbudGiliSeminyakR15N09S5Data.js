// Bali Villa & Islands: Ubud, Gili and Seminyak: 9 nights, priced live from the supplier data (see backend/bali10_live.py).
// Source package id bali-villa-islands-r15-09-5s from the Bali_Book_and_Go supplier import.
const stored = (url) => `${process.env.REACT_APP_BACKEND_URL}/api/media?u=${encodeURIComponent(url)}`;
const img = (p) => stored(`https://media1.thrillophilia.com/filestore/${p}?w=1400&dpr=1`);
const DAY_MARK = '__day__';

const P = {
  i_A120: "/bali-media/activities/bali-hai-sunset-dinner-cruise/2.jpg",
  i_A138: "/bali-media/activities/traditional-balinese-massage/2.jpg",
  i_A141: "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg",
  i_T022: "/bali-media/tickets/kintamani/2.jpeg",
  i_T042: "/bali-media/tickets/tegalalang-rice-terrace/2.jpg",
  i_T049: "/bali-media/tickets/ubud-palace/1.jpeg",
};

const heroGallery = ["/bali-media/tickets/ubud-palace/2.jpg", "/bali-media/tickets/kintamani/1.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/1.jpeg", "/bali-media/activities/traditional-balinese-massage/3.jpg", "/bali-media/activities/bali-hai-sunset-dinner-cruise/1.jpeg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg"];
const cardImages = ["/bali-media/tickets/ubud-palace/2.jpg", "/bali-media/tickets/kintamani/1.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/1.jpeg"];

const stops = [
  {
    letter: "A", name: "Ubud", dayLabel: "Day 1 to 4",
    images: [P.i_T022, P.i_T042, P.i_T049, P.i_A138],
    dayImages: { 1: ["/bali-media/destinations/ubud/5.jpg", "/bali-media/hotels/the-royal-pita-maha/2.jpg", "/bali-media/hotels/the-royal-pita-maha/1.jpg"], 2: ["/bali-media/tickets/kintamani/1.jpeg", "/bali-media/tickets/kintamani/2.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/1.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/2.jpg"], 3: ["/bali-media/activities/traditional-balinese-massage/1.jpg", "/bali-media/activities/traditional-balinese-massage/2.jpg", "/bali-media/activities/traditional-balinese-massage/3.jpg"], 4: ["/bali-media/hotels/jambuluwuk-oceano-gili-trawangan-resort/2.jpg", "/bali-media/hotels/jambuluwuk-oceano-gili-trawangan-resort/1.jpg", "/bali-media/hotels/ombak-sunset/1.jpg"] },
    bullets: [
      "__day__Day 1 · Arrival in Ubud",
      "transfer::Private transfer to your Ubud hotel",
      "__day__Day 2 · Kintamani, Tegalalang & Ubud Palace",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::Kintamani Viewpoint, entrance ticket included",
      "activity::Tegalalang Rice Terrace, entrance ticket included",
      "activity::Ubud Palace, entrance ticket included",
      "__day__Day 3 · Deluxe Balinese spa & leisure",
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
      { name: "Kintamani Viewpoint", day: 2, includes: ["Entrance to the Kintamani viewpoint", "Views over active Mount Batur and its volcanic landscape"], optional: false, image: P.i_T022, description: "A clifftop viewpoint over active Mount Batur and its volcanic landscape." },
      { name: "Tegalalang Rice Terrace", day: 2, includes: ["Entrance ticket to Tegalalang Rice Terrace", "Sightseeing across the stepped hillside terraces"], optional: false, image: P.i_T042, description: "Ubud's best-known rice terrace, its steep tiers cut into the hillside." },
      { name: "Ubud Palace", day: 2, includes: ["Entrance ticket to Ubud Palace (Puri Saren Agung)", "Sightseeing at the historic royal residence"], optional: false, image: P.i_T049, description: "Puri Saren Agung, the historic seat of the Ubud royal family, known for its Balinese architecture." },
      { name: "Traditional Balinese Massage", day: 3, includes: ["60-minute traditional Balinese full-body massage", "Deluxe spa setting"], optional: false, image: P.i_A138, description: "A relaxing hour of traditional Balinese massage, a good way to unwind between days of sightseeing." },
    ],
    program: { name: "Ubud", description: "3 nights in Ubud with Kintamani Viewpoint, Tegalalang Rice Terrace and Ubud Palace.", image: P.i_T022 },
  },
  {
    letter: "B", name: "Gili", dayLabel: "Day 4 to 7",
    images: [],
    dayImages: { 4: ["/bali-media/destinations/gili/3.jpg", "/bali-media/destinations/gili/5.jpg", "/bali-media/hotels/aston-sunset-gili/2.jpg"], 5: ["/bali-media/destinations/gili/1.jpg", "/bali-media/destinations/gili/9.jpg", "/bali-media/destinations/gili/4.jpg"], 6: ["/bali-media/destinations/gili/12.jpg", "/bali-media/destinations/gili/2.jpg", "/bali-media/destinations/gili/7.jpg"], 7: ["/bali-media/hotels/impiana-villa/2.jpg", "/bali-media/hotels/impiana-villa/1.jpg", "/bali-media/destinations/seminyak/7.jpg"] },
    bullets: [
      "__day__Day 4 · Ubud to Gili",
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
    letter: "C", name: "Seminyak", dayLabel: "Day 7 to 10",
    images: [P.i_A120, P.i_A141],
    dayImages: { 7: ["/bali-media/hotels/aldeoz-grand-kancana-villa/2.jpg", "/bali-media/destinations/seminyak/2.jpg", "/bali-media/hotels/aldeoz-grand-kancana-villa/1.webp"], 8: ["/bali-media/activities/bali-hai-sunset-dinner-cruise/2.jpg", "/bali-media/activities/bali-hai-sunset-dinner-cruise/1.jpeg", "/bali-media/destinations/seminyak/3.jpg"], 9: ["/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg", "/bali-media/destinations/seminyak/1.jpg"], 10: ["/bali-media/destinations/seminyak/9.jpg", "/bali-media/destinations/seminyak/5.jpg", "/bali-media/destinations/seminyak/4.jpg"] },
    bullets: [
      "__day__Day 7 · Gili to Seminyak",
      "Breakfast at the hotel",
      "transfer::Speedboat and road transfer to your Seminyak hotel",
      "__day__Day 8 · Bali Hai sunset dinner cruise",
      "Breakfast at the hotel",
      "activity::Bali Hai Sunset Dinner Cruise",
      "__day__Day 9 · Deluxe candlelight dinner",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 6 hours",
      "activity::Jimbaran Candlelight Dinner (Deluxe)",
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
      { name: "Bali Hai Sunset Dinner Cruise", day: 8, includes: ["Bali Hai II sunset dinner cruise from Benoa Harbour", "Private round-trip hotel transfers", "Welcome drink and canapés", "International buffet dinner", "Live music and dance performances on board"], optional: false, image: P.i_A120, description: "An evening cruise out of Benoa Harbour with dinner and live music on board as the sun goes down over the water." },
      { name: "Jimbaran Candlelight Dinner (Deluxe)", day: 9, includes: ["Deluxe candlelit table set up on Jimbaran Beach", "Dinner included; wine is not"], optional: false, image: P.i_A141, description: "A deluxe candlelit dinner setup on the sand at Jimbaran Beach, with a more elaborate table and seating. Dinner included; wine is not." },
    ],
    program: { name: "Seminyak", description: "3 nights in Seminyak with Bali Hai Sunset Dinner Cruise and Jimbaran Candlelight Dinner (Deluxe).", image: P.i_A120 },
  },
];

const detail = {
  slug: "bali-villa-islands-r15-09-5s",
  ctaHref: '/l/bali/enquiry/passengers/',
  cta: 'Design Your Escape',
  sub: 'Your travel plan, no obligation and tailor made',
  banner: 'Worry free planning: flexible rebooking and cancellation options on your land programme.',
  title: "Bali Villa & Islands: Ubud, Gili and Seminyak",
  shortTitle: "Bali Villa & Islands: Ubud, Gili and Seminyak",
  alt: "Bali Villa & Islands: Ubud, Gili and Seminyak — Bali",
  days: "10 days / 9 nights",
  stations: "3 stops",
  transport: 'Private air conditioned car with driver for every transfer and sightseeing day',
  tag: "Honeymoon",
  tags: ['Honeymoon', 'Culture'],
  price: 120800,
  live: "bali-villa-islands-r15-09-5s",
  fixedDiscountPercent: 10,
  routeLabel: 'This holiday takes you to',
  routeCities: ["Ubud", "Gili", "Seminyak"],
  stats: { days: 10, cities: 3, hotels: 3, activities: 6, transfers: 7, tickets: 3 },
  meals: ["Daily breakfast at your Ubud hotel", "Daily breakfast at your Gili hotel", "Daily breakfast at your Seminyak hotel", "Other lunches and dinners are not included, so you can try Bali's caf\u00e9s and warungs"],
  vehicles: [[2, 'Toyota Avanza or Daihatsu Xenia'], [5, 'Toyota Innova Reborn'], [10, 'Toyota Hiace']],
  transferDetails: [
    { day: 1, title: "Private transfer to your Ubud hotel", from: "Denpasar Airport", to: "Ubud Hotel", note: "Meet and greet at arrivals" },
    { day: 2, title: "Private car at your disposal for 12 hours", from: "Your Ubud hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 3, title: "Private car at your disposal for 6 hours", from: "Your Ubud hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 4, title: "Speedboat and road transfer to your Gili Trawangan hotel", from: "Ubud hotel", to: "Gili Trawangan hotel", note: "Includes the mainland road journey and the boat crossing" },
    { day: 7, title: "Speedboat and road transfer to your Seminyak hotel", from: "Gili Trawangan hotel", to: "Seminyak hotel", note: "Includes the mainland road journey and the boat crossing" },
    { day: 9, title: "Private car at your disposal for 6 hours", from: "Your Seminyak hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 10, title: "Private transfer to Denpasar Airport", from: "Seminyak Hotel", to: "Denpasar Airport", note: "Pick-up timed to your flight" },
  ],
  mealsByDay: [
    { day: 2, text: "Breakfast at your Ubud hotel" },
    { day: 3, text: "Breakfast at your Ubud hotel" },
    { day: 4, text: "Breakfast at your Gili hotel" },
    { day: 5, text: "Breakfast at your Gili hotel" },
    { day: 6, text: "Breakfast at your Gili hotel" },
    { day: 7, text: "Breakfast at your Seminyak hotel" },
    { day: 8, text: "Breakfast at your Seminyak hotel, dinner included today" },
    { day: 9, text: "Breakfast at your Seminyak hotel, dinner included today" },
    { day: 10, text: "Breakfast at your Seminyak hotel" },
  ],
  mealsNote: 'Lunches and dinners other than any stated above are not included, so you can try Bali\'s cafés and warungs at your own pace.',
  gallery: heroGallery,
  services: [
    ["3 hotels", 'Accommodation'],
    ["6 experiences", 'Activities'],
    ["7 transfers", 'Transport'],
    ["9 meals", 'Meals'],
    ['24/7 support', '24/7 Support'],
    ['Customisation', 'Customise', 'Expert customisation'],
  ],
  expert: {
    name: 'Ananya', image: '/team/asia-2.webp', role: 'Bali expert at Hi Tours', createdBy: 'Trip created by',
    quote: "This 10-day Bali route moves through Ubud, Gili and Seminyak, with the most time spent in Ubud. Expect Kintamani Viewpoint and Tegalalang Rice Terrace along the way, with real downtime between the sightseeing days. It's a well-paced mix of sightseeing and real rest.",
    quoteMore: "Mount Batur is often clearest in the early morning before clouds roll in later in the day.",
    more: 'Read more', less: 'Read less',
  },
};

const route = { stops };
const notIncluded = "Not included: international flights; Bali visa on arrival and tourist levy; lunches and dinners other than any stated; travel insurance; tips and personal expenses.";
const glance = {
  h2: 'Tour summary',
  short: "10 days in 3 parts: 3 nights in Ubud with Kintamani Viewpoint and Tegalalang Rice Terrace, then 3 nights in Gili, then 3 nights in Seminyak with Bali Hai Sunset Dinner Cruise and Jimbaran Candlelight Dinner (Deluxe).",
  readMore: 'Read more', readLess: 'Read less', hide: 'Hide tour summary',
  intro: "Included: 3 nights in The Royal Pita Maha (Deluxe Pool Villa); 3 nights in Jambuluwuk Oceano Gili Trawangan Resort (Deluxe Garden); 3 nights in Impiana Villa (1 Bedroom Pool Villa) with daily breakfast; all listed activities and entrance tickets; all transfers by private car.",
  intro2: notIncluded,
  accommodationHeading: 'Hotel', highlightsHeading: 'Key highlights', dayHeading: 'Day', routeHeading: 'Route',
  days: [
    { title: "Day 1: Arrival in Ubud", text: "Denpasar Airport → Ubud", hotel: "The Royal Pita Maha or similar", highlights: ["Airport transfer", "Evening at leisure"] },
    { title: "Day 2: Kintamani, Tegalalang & Ubud Palace", text: "Ubud → Kintamani → Tegalalang → Ubud Palace → Ubud", hotel: "The Royal Pita Maha or similar", highlights: ["Breakfast", "Kintamani Viewpoint", "Tegalalang Rice Terrace", "Ubud Palace"] },
    { title: "Day 3: Deluxe Balinese spa & leisure", text: "Your Ubud → Sightseeing for the day, and back", hotel: "The Royal Pita Maha or similar", highlights: ["Breakfast", "Traditional Balinese Massage"] },
    { title: "Day 4: Ubud to Gili", text: "Ubud → Gili Trawangan", hotel: "The Royal Pita Maha or similar", highlights: ["Breakfast", "Transfer to Gili", "Evening at leisure"] },
    { title: "Day 5: Day at leisure", text: "Gili", hotel: "Jambuluwuk Oceano Gili Trawangan Resort or similar", highlights: ["Breakfast", "Day at leisure"] },
    { title: "Day 6: Day at leisure", text: "Gili", hotel: "Jambuluwuk Oceano Gili Trawangan Resort or similar", highlights: ["Breakfast", "Day at leisure"] },
    { title: "Day 7: Gili to Seminyak", text: "Gili Trawangan → Seminyak", hotel: "Jambuluwuk Oceano Gili Trawangan Resort or similar", highlights: ["Breakfast", "Transfer to Seminyak", "Evening at leisure"] },
    { title: "Day 8: Bali Hai sunset dinner cruise", text: "Seminyak → Benoa → Seminyak", hotel: "Impiana Villa or similar", highlights: ["Breakfast", "Bali Hai Sunset Dinner Cruise"] },
    { title: "Day 9: Deluxe candlelight dinner", text: "Seminyak → Jimbaran → Seminyak", hotel: "Impiana Villa or similar", highlights: ["Breakfast", "Jimbaran Candlelight Dinner (Deluxe)"] },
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

export const baliVillaIslandsUbudGiliSeminyakR15N09S5BySlug = { [detail.slug]: { detail, route, glance, crumbs } };

export const baliVillaIslandsUbudGiliSeminyakR15N09S5Product = {
  slug: "book/bali-villa-islands-r15-09-5s", liveKey: "bali-villa-islands-r15-09-5s", places: ["Ubud", "Gili", "Seminyak"], href: "/asia/book/bali-villa-islands-r15-09-5s",
  tag: detail.tag, styles: detail.tags, title: detail.title, alt: detail.alt,
  days: 10, stops: 3, hotels: 3, cities: 3, activities: 6, transfers: 7, meals: 9,
  price: 120800, noSale: true, fixedDiscountPercent: 10, images: cardImages, stars: [5],
};
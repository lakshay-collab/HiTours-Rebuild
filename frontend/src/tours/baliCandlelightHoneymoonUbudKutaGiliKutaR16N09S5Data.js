// Bali Candlelight Honeymoon: Ubud, Kuta, Gili and Kuta: 9 nights, priced live from the supplier data (see backend/bali10_live.py).
// Source package id bali-candlelight-honeymoon-r16-09-5s from the Bali_Book_and_Go supplier import.
const stored = (url) => `${process.env.REACT_APP_BACKEND_URL}/api/media?u=${encodeURIComponent(url)}`;
const img = (p) => stored(`https://media1.thrillophilia.com/filestore/${p}?w=1400&dpr=1`);
const DAY_MARK = '__day__';

const P = {
  i_A138: "/bali-media/activities/traditional-balinese-massage/2.jpg",
  i_A141: "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg",
  i_T022: "/bali-media/tickets/kintamani/1.jpeg",
  i_T042: "/bali-media/tickets/tegalalang-rice-terrace/1.jpeg",
  i_T049: "/bali-media/tickets/ubud-palace/2.jpg",
  i_T051: "/bali-media/tickets/uluwatu-temple/1.jpg",
  i_T061: "/bali-media/tickets/kecak-dance/1.jpeg",
  i_T062: "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg",
};

const heroGallery = ["/bali-media/tickets/kintamani/2.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/2.jpg", "/bali-media/tickets/ubud-palace/1.jpeg", "/bali-media/activities/traditional-balinese-massage/3.jpg", "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg", "/bali-media/tickets/uluwatu-temple/2.jpeg", "/bali-media/tickets/kecak-dance/2.jpeg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg"];
const cardImages = ["/bali-media/tickets/kintamani/2.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/2.jpg", "/bali-media/tickets/ubud-palace/1.jpeg"];

const stops = [
  {
    letter: "A", name: "Ubud", dayLabel: "Day 1 to 4",
    images: [P.i_T022, P.i_T042, P.i_T049, P.i_A138],
    dayImages: { 1: ["/bali-media/tickets/campuhan-ridge-walk/1.jpg", "/bali-media/hotels/the-royal-pita-maha/2.jpg", "/bali-media/hotels/the-royal-pita-maha/1.jpg"], 2: ["/bali-media/tickets/kintamani/1.jpeg", "/bali-media/tickets/kintamani/2.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/1.jpeg", "/bali-media/tickets/tegalalang-rice-terrace/2.jpg"], 3: ["/bali-media/activities/traditional-balinese-massage/1.jpg", "/bali-media/activities/traditional-balinese-massage/2.jpg", "/bali-media/activities/traditional-balinese-massage/3.jpg"], 4: ["/bali-media/hotels/rama-beach-resort-and-villas/2.jpg", "/bali-media/hotels/rama-beach-resort-and-villas/1.jpg", "/bali-media/destinations/kuta/5.jpg"] },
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
    letter: "B", name: "Kuta", dayLabel: "Day 4 to 6",
    images: [P.i_T062, P.i_T051, P.i_T061],
    dayImages: { 4: ["/bali-media/destinations/kuta/3.jpg", "/bali-media/tickets/kuta-beach/1.jpg", "/bali-media/destinations/kuta/1.jpg"], 5: ["/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg", "/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg", "/bali-media/tickets/uluwatu-temple/1.jpg", "/bali-media/tickets/uluwatu-temple/2.jpeg"], 6: ["/bali-media/hotels/jambuluwuk-oceano-gili-trawangan-resort/2.jpg", "/bali-media/hotels/jambuluwuk-oceano-gili-trawangan-resort/1.jpg", "/bali-media/hotels/aston-sunset-gili/2.jpg"] },
    bullets: [
      "__day__Day 4 · Ubud to Kuta",
      "Breakfast at the hotel",
      "transfer::Private transfer to your Kuta hotel",
      "__day__Day 5 · South Bali: GWK, Uluwatu & Kecak",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 12 hours",
      "activity::GWK Cultural Park, entrance ticket included",
      "activity::Uluwatu Temple, entrance ticket included",
      "activity::Kecak Fire Dance, entrance ticket included",
    ],
    accommodation: {
      name: "Rama Beach Resort & Villas or similar",
      description: "2 nights · Breakfast · Deluxe Room · 5★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.",
      images: ["/bali-media/hotels/rama-beach-resort-and-villas/2.jpg", "/bali-media/hotels/rama-beach-resort-and-villas/1.jpg"],
      similar: [{ name: "Ramayana Suites & Resort", stars: 5, room: "Grand Deluxe Room", image: "/bali-media/hotels/ramayana-suites-and-resort/1.jpg" }, { name: "Bintang Bali Resort", stars: 5, room: "Deluxe Room", image: "/bali-media/hotels/bintang-bali-resort/1.jpg" }, { name: "The Anvaya Beach Resort Bali", stars: 5, room: "Deluxe Room", image: "/bali-media/hotels/the-anvaya-beach-resort-bali/2.jpg" }],
    },
    activities: [
      { name: "GWK Cultural Park", day: 5, includes: ["Entrance ticket to Garuda Wisnu Kencana (GWK) Cultural Park", "Sightseeing around the giant Garuda statue and grounds"], optional: false, image: P.i_T062, description: "Home to the giant Garuda Wisnu Kencana statue and a wide cultural park with Balinese performances." },
      { name: "Uluwatu Temple", day: 5, includes: ["Entrance ticket to Uluwatu Temple", "Sightseeing at the clifftop sea temple"], optional: false, image: P.i_T051, description: "A sea temple perched on a cliff above the surf, one of Bali's most photographed sights." },
      { name: "Kecak Fire Dance", day: 5, includes: ["Pre-booked entry to the Kecak fire dance", "Reserved seating in the temple amphitheatre"], optional: false, image: P.i_T061, description: "A traditional Balinese dance performed by firelight in the temple amphitheatre, with a chanting chorus in place of instruments." },
    ],
    program: { name: "Kuta", description: "2 nights in Kuta with GWK Cultural Park, Uluwatu Temple and Kecak Fire Dance.", image: P.i_T062 },
  },
  {
    letter: "C", name: "Gili", dayLabel: "Day 6 to 8",
    images: [],
    dayImages: { 6: ["/bali-media/destinations/gili/1.jpg", "/bali-media/destinations/gili/9.jpg", "/bali-media/destinations/gili/4.jpg"], 7: ["/bali-media/destinations/gili/12.jpg", "/bali-media/destinations/gili/2.jpg", "/bali-media/destinations/gili/7.jpg"], 8: ["/bali-media/tickets/legian-beach/2.jpg", "/bali-media/destinations/kuta/7.jpg", "/bali-media/destinations/kuta/9.jpg"] },
    bullets: [
      "__day__Day 6 · Kuta to Gili",
      "Breakfast at the hotel",
      "transfer::Speedboat and road transfer to your Gili Trawangan hotel",
      "__day__Day 7 · Day at leisure",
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
    letter: "D", name: "Kuta", dayLabel: "Day 8 to 10",
    images: [P.i_A141],
    dayImages: { 8: ["/bali-media/destinations/kuta/8.jpg", "/bali-media/tickets/legian-beach/1.jpg", "/bali-media/destinations/kuta/4.jpg"], 9: ["/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg", "/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg", "/bali-media/tickets/kuta-beach/2.jpg"], 10: ["/bali-media/destinations/kuta/2.jpg", "/bali-media/destinations/kuta/10.jpg", "/bali-media/destinations/kuta/6.jpg"] },
    bullets: [
      "__day__Day 8 · Gili to Kuta",
      "Breakfast at the hotel",
      "transfer::Speedboat and road transfer to your Kuta hotel",
      "__day__Day 9 · Deluxe candlelight dinner",
      "Breakfast at the hotel",
      "transfer::Private car at your disposal for 6 hours",
      "activity::Jimbaran Candlelight Dinner (Deluxe)",
      "__day__Day 10 · Departure from Bali",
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
      { name: "Jimbaran Candlelight Dinner (Deluxe)", day: 9, includes: ["Deluxe candlelit table set up on Jimbaran Beach", "Dinner included; wine is not"], optional: false, image: P.i_A141, description: "A deluxe candlelit dinner setup on the sand at Jimbaran Beach, with a more elaborate table and seating. Dinner included; wine is not." },
    ],
    program: { name: "Kuta", description: "2 nights in Kuta with Jimbaran Candlelight Dinner (Deluxe).", image: P.i_A141 },
  },
];

const detail = {
  slug: "bali-candlelight-honeymoon-r16-09-5s",
  ctaHref: '/l/bali/enquiry/passengers/',
  cta: 'Design Your Escape',
  sub: 'Your travel plan, no obligation and tailor made',
  banner: 'Worry free planning: flexible rebooking and cancellation options on your land programme.',
  title: "Bali Candlelight Honeymoon: Ubud, Kuta, Gili and Kuta",
  shortTitle: "Bali Candlelight Honeymoon: Ubud, Kuta, Gili and Kuta",
  alt: "Bali Candlelight Honeymoon: Ubud, Kuta, Gili and Kuta — Bali",
  days: "10 days / 9 nights",
  stations: "4 stops",
  transport: 'Private air conditioned car with driver for every transfer and sightseeing day',
  tag: "Honeymoon",
  tags: ['Honeymoon', 'Culture'],
  price: 98850,
  live: "bali-candlelight-honeymoon-r16-09-5s",
  fixedDiscountPercent: 10,
  routeLabel: 'This holiday takes you to',
  routeCities: ["Ubud", "Kuta", "Gili", "Kuta"],
  stats: { days: 10, cities: 4, hotels: 4, activities: 8, transfers: 9, tickets: 6 },
  meals: ["Daily breakfast at your Ubud hotel", "Daily breakfast at your Kuta hotel", "Daily breakfast at your Gili hotel", "Daily breakfast at your Kuta hotel", "Other lunches and dinners are not included, so you can try Bali's caf\u00e9s and warungs"],
  vehicles: [[2, 'Toyota Avanza or Daihatsu Xenia'], [5, 'Toyota Innova Reborn'], [10, 'Toyota Hiace']],
  transferDetails: [
    { day: 1, title: "Private transfer to your Ubud hotel", from: "Denpasar Airport", to: "Ubud Hotel", note: "Meet and greet at arrivals" },
    { day: 2, title: "Private car at your disposal for 12 hours", from: "Your Ubud hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 3, title: "Private car at your disposal for 6 hours", from: "Your Ubud hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 4, title: "Private transfer to your Kuta hotel", from: "Ubud Hotel", to: "Kuta Hotel", note: "Door to door, hotel to hotel" },
    { day: 5, title: "Private car at your disposal for 12 hours", from: "Your Kuta hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 6, title: "Speedboat and road transfer to your Gili Trawangan hotel", from: "Kuta hotel", to: "Gili Trawangan hotel", note: "Includes the mainland road journey and the boat crossing" },
    { day: 8, title: "Speedboat and road transfer to your Kuta hotel", from: "Gili Trawangan hotel", to: "Kuta hotel", note: "Includes the mainland road journey and the boat crossing" },
    { day: 9, title: "Private car at your disposal for 6 hours", from: "Your Kuta hotel", to: "Sightseeing for the day, and back", note: "Your driver stays with you all day" },
    { day: 10, title: "Private transfer to Denpasar Airport", from: "Kuta Hotel", to: "Denpasar Airport", note: "Pick-up timed to your flight" },
  ],
  mealsByDay: [
    { day: 2, text: "Breakfast at your Ubud hotel" },
    { day: 3, text: "Breakfast at your Ubud hotel" },
    { day: 4, text: "Breakfast at your Kuta hotel" },
    { day: 5, text: "Breakfast at your Kuta hotel" },
    { day: 6, text: "Breakfast at your Gili hotel" },
    { day: 7, text: "Breakfast at your Gili hotel" },
    { day: 8, text: "Breakfast at your Kuta hotel" },
    { day: 9, text: "Breakfast at your Kuta hotel, dinner included today" },
    { day: 10, text: "Breakfast at your Kuta hotel" },
  ],
  mealsNote: 'Lunches and dinners other than any stated above are not included, so you can try Bali\'s cafés and warungs at your own pace.',
  gallery: heroGallery,
  services: [
    ["4 hotels", 'Accommodation'],
    ["8 experiences", 'Activities'],
    ["9 transfers", 'Transport'],
    ["9 meals", 'Meals'],
    ['24/7 support', '24/7 Support'],
    ['Customisation', 'Customise', 'Expert customisation'],
  ],
  expert: {
    name: 'Ananya', image: '/team/asia-2.webp', role: 'Bali expert at Hi Tours', createdBy: 'Trip created by',
    quote: "The route threads together Ubud, Kuta, Gili and Kuta over 10 days, starting with 3 nights in Ubud. You'll get Kintamani Viewpoint and Tegalalang Rice Terrace, plus the kind of 5-star stays that make the longer days feel easy.",
    quoteMore: "Mount Batur is often clearest in the early morning before clouds roll in later in the day.",
    more: 'Read more', less: 'Read less',
  },
};

const route = { stops };
const notIncluded = "Not included: international flights; Bali visa on arrival and tourist levy; lunches and dinners other than any stated; travel insurance; tips and personal expenses.";
const glance = {
  h2: 'Tour summary',
  short: "10 days in 4 parts: 3 nights in Ubud with Kintamani Viewpoint and Tegalalang Rice Terrace, then 2 nights in Kuta with GWK Cultural Park and Uluwatu Temple, then 2 nights in Gili, then 2 nights in Kuta with Jimbaran Candlelight Dinner (Deluxe).",
  readMore: 'Read more', readLess: 'Read less', hide: 'Hide tour summary',
  intro: "Included: 3 nights in The Royal Pita Maha (Deluxe Pool Villa); 2 nights in Rama Beach Resort & Villas (Deluxe Room); 2 nights in Jambuluwuk Oceano Gili Trawangan Resort (Deluxe Garden); 2 nights in Rama Beach Resort & Villas (Deluxe Room) with daily breakfast; all listed activities and entrance tickets; all transfers by private car.",
  intro2: notIncluded,
  accommodationHeading: 'Hotel', highlightsHeading: 'Key highlights', dayHeading: 'Day', routeHeading: 'Route',
  days: [
    { title: "Day 1: Arrival in Ubud", text: "Denpasar Airport → Ubud", hotel: "The Royal Pita Maha or similar", highlights: ["Airport transfer", "Evening at leisure"] },
    { title: "Day 2: Kintamani, Tegalalang & Ubud Palace", text: "Ubud → Kintamani → Tegalalang → Ubud Palace → Ubud", hotel: "The Royal Pita Maha or similar", highlights: ["Breakfast", "Kintamani Viewpoint", "Tegalalang Rice Terrace", "Ubud Palace"] },
    { title: "Day 3: Deluxe Balinese spa & leisure", text: "Your Ubud → Sightseeing for the day, and back", hotel: "The Royal Pita Maha or similar", highlights: ["Breakfast", "Traditional Balinese Massage"] },
    { title: "Day 4: Ubud to Kuta", text: "Ubud → Kuta", hotel: "The Royal Pita Maha or similar", highlights: ["Breakfast", "Transfer to Kuta", "Evening at leisure"] },
    { title: "Day 5: South Bali: GWK, Uluwatu & Kecak", text: "Kuta → GWK → Uluwatu → Kuta", hotel: "Rama Beach Resort & Villas or similar", highlights: ["Breakfast", "GWK Cultural Park", "Uluwatu Temple", "Kecak Fire Dance"] },
    { title: "Day 6: Kuta to Gili", text: "Kuta → Gili Trawangan", hotel: "Rama Beach Resort & Villas or similar", highlights: ["Breakfast", "Transfer to Gili", "Evening at leisure"] },
    { title: "Day 7: Day at leisure", text: "Gili", hotel: "Jambuluwuk Oceano Gili Trawangan Resort or similar", highlights: ["Breakfast", "Day at leisure"] },
    { title: "Day 8: Gili to Kuta", text: "Gili Trawangan → Kuta", hotel: "Jambuluwuk Oceano Gili Trawangan Resort or similar", highlights: ["Breakfast", "Transfer to Kuta", "Evening at leisure"] },
    { title: "Day 9: Deluxe candlelight dinner", text: "Kuta → Jimbaran → Kuta", hotel: "No overnight stay", highlights: ["Breakfast", "Jimbaran Candlelight Dinner (Deluxe)"] },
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

export const baliCandlelightHoneymoonUbudKutaGiliKutaR16N09S5BySlug = { [detail.slug]: { detail, route, glance, crumbs } };

export const baliCandlelightHoneymoonUbudKutaGiliKutaR16N09S5Product = {
  slug: "book/bali-candlelight-honeymoon-r16-09-5s", liveKey: "bali-candlelight-honeymoon-r16-09-5s", places: ["Ubud", "Kuta", "Gili", "Kuta"], href: "/asia/book/bali-candlelight-honeymoon-r16-09-5s",
  tag: detail.tag, styles: detail.tags, title: detail.title, alt: detail.alt,
  days: 10, stops: 4, hotels: 4, cities: 4, activities: 8, transfers: 9, meals: 9,
  price: 98850, noSale: true, fixedDiscountPercent: 10, images: cardImages, stars: [5],
};
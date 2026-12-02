// Bali Candlelight Escape: 4 nights in Kuta, priced live from the supplier data (see backend/bali10_live.py).
// Source package id R01-04-4S from the Bali_Book_and_Go supplier import.
const stored = (url) => `${process.env.REACT_APP_BACKEND_URL}/api/media?u=${encodeURIComponent(url)}`;
const img = (p) => stored(`https://media1.thrillophilia.com/filestore/${p}?w=1400&dpr=1`);
const DAY_MARK = '__day__';

const P = {
  uluwatu: img('a62p0paetrwut5oyqetviies2zrd_uluwatu-temple.jpg'),
  kintamani: img('66bta6tykrqswxkgaqcapozcbqei_Kintamani%20Highlands,%20Bali%201.jpg'),
  market: img('p5qmu24btsi6rw9ye14yp9y3v9js_1464162732_things-to-do-in-bali-ubud-art-market.jpg'),
  palace: img('yr3fpbu13cn8stfjp0zts9b4f588_1470742724_ubud-royal-palace.jpg'),
  swing: img('zdfflm7tyi674x5kq67fmlott6x5_mtdner6njdwywrrajft196wfemll_shutterstock_1360413095.jpg'),
  kecak: img('usdgmsoaand8ytcb34q674qu6c2p_1470909118_Hanoman_Kecak_Dance_Uluwatu_sunset.jpg'),
  kuta: img('deriva74h0yzbv3z7xmdudk0w70b_1464167116_kuta-square.jpg'),
  // Real, verified photos (self-hosted from the Hi Tours WorkDrive library) -- these previously
  // reused the Uluwatu/Bali Swing photos as placeholders, which visually collided with other
  // packages' swing-tour covers on the listing page.
  gwk: '/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/1.jpeg',
  gwkAlt: '/bali-media/tickets/garuda-wisnu-kencana-gwk-cultural-park/2.jpeg',
  candlelight: '/bali-media/activities/candlelight-dinner-at-jimbaran-beach/1.jpg',
  candlelightAlt: '/bali-media/activities/candlelight-dinner-at-jimbaran-beach/2.jpeg',
};
const kutaHotel = [
  "https://cf.bstatic.com/xdata/images/hotel/max1024x768/23023644.jpg?k=b3fb1f37a88c553edac4388d905f238f8c731b9e2f9083f998ba4459b452af29&o=",
  "https://cf.bstatic.com/xdata/images/hotel/max1024x768/216025896.jpg?k=b25e41f7edf15f2a74f624874f1c9e89077172c9f0ef7b0c76c7492a8e07771d&o=",
].map(stored);

const heroGallery = [P.candlelight, P.uluwatu, P.kintamani, P.kecak, P.market];
const cardImages = [P.candlelight, P.uluwatu, P.kintamani];

const stops = [
  {
    letter: 'A', name: 'Kuta', dayLabel: 'Day 1 to 5',
    images: [P.kuta, P.uluwatu, P.kintamani, P.candlelight],
    dayImages: { 1: [P.kuta, kutaHotel[0]], 2: [P.kintamani, P.swing, P.market, P.palace], 3: [P.gwk, P.uluwatu, P.kecak], 4: [P.candlelight, P.kuta], 5: [P.kuta] },
    bullets: [
      `${DAY_MARK}Day 1 · Arrival in Kuta`,
      'flight::Arrive at Denpasar Airport',
      'transfer::Private transfer to your Kuta hotel',
      'hotel::Check in, evening at leisure',
      `${DAY_MARK}Day 2 · Kintamani, Ubud and the Bali Swing`,
      'Breakfast at the hotel',
      'transfer::Private car for the day',
      'activity::Batik factory, Celuk and Mas craft villages, and a coffee plantation visit',
      'activity::Mount Batur view from Kintamani',
      'activity::One swing at Desa Swing, then Ubud Art Market and Ubud Palace',
      'transfer::Return to your Kuta hotel',
      `${DAY_MARK}Day 3 · South Bali: GWK, Uluwatu and the Kecak dance`,
      'Breakfast at the hotel',
      'transfer::Private car for the day',
      'activity::Garuda Wisnu Kencana (GWK) Cultural Park, entrance ticket included',
      'activity::Uluwatu Temple, entrance ticket included',
      'activity::Kecak fire dance, pre-booked entry included',
      'transfer::Return to your Kuta hotel',
      `${DAY_MARK}Day 4 · A free day and a Jimbaran candlelight dinner`,
      'Breakfast, day at leisure',
      'transfer::Evening private car to Jimbaran Beach',
      'activity::Candlelight dinner on the sand at Jimbaran Beach',
      'transfer::Return to your Kuta hotel',
      `${DAY_MARK}Day 5 · Departure`,
      'Breakfast and check-out',
      'transfer::Private transfer to Denpasar Airport',
      'flight::Depart from Denpasar Airport',
    ],
    accommodation: {
      name: 'Kuta Central Park or similar',
      description: '4 nights · Breakfast · Superior room · 4★ · These are our featured hotels for this tour. Hotel allocation depends on availability and seasonality, so you may be assigned any hotel from our selection.',
      images: kutaHotel,
      similar: [
        { name: 'Bliss Surfer Hotel', stars: 4, room: 'Deluxe room' },
        { name: 'Golden Tulip Jineng Resort', stars: 4, room: 'Deluxe city view room' },
        { name: 'Risata Resort and Spa', stars: 4, room: 'Superior room' },
      ],
    },
    activities: [
      { name: 'Kintamani, Ubud and the Bali Swing', day: 2, includes: ['Batik factory, Celuk and Mas craft villages', 'Coffee plantation visit', 'Mount Batur view from Kintamani', 'One single swing at Desa Swing', 'Ubud Art Market and Ubud Palace'], optional: false, image: P.kintamani, description: 'A full day through central Bali. Start at a batik factory, then Celuk and Mas, villages known for silver and woodcarving, and a coffee plantation tasting. At Kintamani, look out over active Mount Batur, then take one single swing at Desa Swing before finishing at Ubud Art Market and Ubud Palace.' },
      { name: 'GWK, Uluwatu Temple and the Kecak dance', day: 3, includes: ['Entrance ticket to Garuda Wisnu Kencana (GWK) Cultural Park', 'Entrance ticket to Uluwatu Temple', 'Pre-booked entry to the Kecak fire dance'], optional: false, image: P.uluwatu, description: 'A full day across South Bali\'s landmarks. Explore the giant Garuda statue and amphitheatre at GWK Cultural Park, then Uluwatu Temple on its cliff above the surf. In the evening, watch the Kecak fire dance performed in the temple amphitheatre, entry pre-booked.' },
      { name: 'Jimbaran candlelight dinner', day: 4, includes: ['Private return car to Jimbaran Beach', 'Candlelight dinner setup on the sand'], optional: false, image: P.candlelightAlt, description: 'In the evening, your private car takes you to Jimbaran Beach for a candlelit dinner set up right on the sand, with the sound of the waves close by. Dinner included; wine is not.' },
    ],
    program: { name: 'Kuta', description: 'Four nights by the beach with Kintamani, GWK, Uluwatu, the Kecak dance and a candlelight dinner.', image: P.kuta },
  },
];

const detail = {
  slug: 'bali-candlelight-escape-kuta',
  ctaHref: '/l/bali/enquiry/passengers/',
  cta: 'Design Your Escape',
  sub: 'Your travel plan, no obligation and tailor made',
  banner: 'Worry free planning: flexible rebooking and cancellation options on your land programme.',
  title: 'Bali Candlelight Escape',
  shortTitle: 'Bali Candlelight Escape',
  alt: 'Candlelight dinner setup on the sand at Jimbaran Beach, Bali',
  days: '5 days / 4 nights',
  stations: '1 stop',
  transport: 'Private air conditioned car with driver for every transfer and sightseeing day',
  tag: 'Honeymoon',
  tags: ['Honeymoon', 'Culture'],
  price: 17560,
  live: 'bali-candlelight-escape-r01-04-4s',
  fixedDiscountPercent: 10,
  routeLabel: 'This holiday takes you to',
  routeCities: ['Kuta'],
  stats: { days: 5, cities: 1, hotels: 1, activities: 3, transfers: 5, tickets: 3 },
  meals: ['Daily breakfast at your Kuta hotel', 'Candlelight dinner at Jimbaran Beach on day 4', 'Other lunches and dinners are not included, so you can try Bali\'s cafés and warungs'],
  vehicles: [[2, 'Toyota Avanza or Daihatsu Xenia'], [5, 'Toyota Innova Reborn'], [10, 'Toyota Hiace']],
  transferDetails: [
    { day: 1, title: 'Airport arrival transfer', from: 'Denpasar Airport', to: 'Your Kuta hotel', note: 'Meet and greet at arrivals' },
    { day: 2, title: 'Kintamani and Ubud day by private car', from: 'Your Kuta hotel', to: 'Craft villages, Kintamani, Desa Swing and Ubud, and back', note: 'Your driver stays with you all day' },
    { day: 3, title: 'South Bali day by private car', from: 'Your Kuta hotel', to: 'GWK, Uluwatu and the Kecak amphitheatre, and back', note: 'Your driver stays with you all day' },
    { day: 4, title: 'Jimbaran candlelight dinner transfer', from: 'Your Kuta hotel', to: 'Jimbaran Beach, and back', note: 'Evening pickup timed for dinner' },
    { day: 5, title: 'Airport departure transfer', from: 'Your Kuta hotel', to: 'Denpasar Airport', note: 'Pick-up timed to your flight' },
  ],
  mealsByDay: [
    { day: 2, text: 'Breakfast at your Kuta hotel' },
    { day: 3, text: 'Breakfast at your Kuta hotel' },
    { day: 4, text: 'Breakfast at your Kuta hotel, candlelight dinner at Jimbaran Beach' },
    { day: 5, text: 'Breakfast at your Kuta hotel' },
  ],
  mealsNote: 'Lunches and dinners other than the Jimbaran candlelight dinner are not included, so you can try Bali\'s cafés and warungs at your own pace.',
  gallery: heroGallery,
  services: [
    ['1 hotel', 'Accommodation'],
    ['3 experiences', 'Activities'],
    ['5 transfers', 'Transport'],
    ['5 meals', 'Meals'],
    ['24/7 support', '24/7 Support'],
    ['Customisation', 'Customise', 'Expert customisation'],
  ],
  expert: {
    name: 'Ananya', image: '/team/asia-2.webp', role: 'Bali expert at Hi Tours', createdBy: 'Trip created by',
    quote: 'A short, romantic Bali break that still covers the big three: Kintamani, Uluwatu and a Jimbaran sunset dinner.',
    quoteMore: 'Ask for the candlelight dinner a little later, around 7pm, once the light has gone soft over the water.',
    more: 'Read more', less: 'Read less',
  },
};

const route = { stops };
const notIncluded = 'Not included: international flights; Bali visa on arrival and tourist levy; lunches and dinners other than the Jimbaran candlelight dinner; wine at dinner; travel insurance; tips and personal expenses.';
const glance = {
  h2: 'Tour summary',
  short: 'Five days in Kuta with a full Kintamani and Ubud day, a South Bali day covering GWK, Uluwatu and the Kecak dance, and a candlelight dinner on Jimbaran Beach.',
  readMore: 'Read more', readLess: 'Read less', hide: 'Hide tour summary',
  intro: 'Included: 4 nights in a four star hotel with daily breakfast; a full day covering craft villages, a coffee plantation, Kintamani, the Bali Swing, Ubud Art Market and Ubud Palace; GWK Cultural Park entrance; Uluwatu Temple entrance; the Kecak fire dance; a candlelight dinner at Jimbaran Beach; airport transfers and all sightseeing transfers by private car.',
  intro2: notIncluded,
  accommodationHeading: 'Hotel', highlightsHeading: 'Key highlights', dayHeading: 'Day', routeHeading: 'Route',
  days: [
    { title: 'Day 1: Arrival in Kuta', text: 'Denpasar Airport → Kuta', hotel: 'Kuta Central Park or similar', highlights: ['Airport transfer', 'Evening at leisure'] },
    { title: 'Day 2: Kintamani, Ubud and the Bali Swing', text: 'Kuta → Kintamani → Ubud → Kuta', hotel: 'Kuta Central Park or similar', highlights: ['Breakfast', 'Craft villages and coffee plantation', 'Kintamani view', 'Bali Swing', 'Ubud market and palace'] },
    { title: 'Day 3: South Bali: GWK, Uluwatu and the Kecak dance', text: 'Kuta → GWK → Uluwatu → Kuta', hotel: 'Kuta Central Park or similar', highlights: ['Breakfast', 'GWK Cultural Park', 'Uluwatu Temple', 'Kecak fire dance'] },
    { title: 'Day 4: A free day and a Jimbaran candlelight dinner', text: 'Kuta → Jimbaran Beach → Kuta', hotel: 'Kuta Central Park or similar', highlights: ['Breakfast', 'Day at leisure', 'Candlelight dinner at Jimbaran Beach'] },
    { title: 'Day 5: Departure', text: 'Kuta → Denpasar Airport', hotel: 'No overnight stay', highlights: ['Breakfast', 'Airport transfer'] },
  ],
  outro: notIncluded,
};

const crumbs = [
  { label: 'Destinations', href: '/#destinations' },
  { label: 'Asia', href: '/asia' },
  { label: 'Bali', href: '/asia/bali' },
  { label: detail.title },
];

export const baliCandlelightEscapeBySlug = { [detail.slug]: { detail, route, glance, crumbs } };

export const baliCandlelightEscapeProduct = {
  slug: 'book/bali-candlelight-escape-r01-04-4s', liveKey: 'bali-candlelight-escape-r01-04-4s', places: ['Kuta'], href: '/asia/book/bali-candlelight-escape-r01-04-4s',
  tag: detail.tag, styles: detail.tags, title: detail.title, alt: detail.alt,
  days: 5, stops: 1, hotels: 1, cities: 1, activities: 3, transfers: 5, meals: 5,
  price: detail.price, noSale: true, fixedDiscountPercent: 10, images: cardImages, stars: [4],
};

/**
 * SEO Data and Schema Definitions for SOL 9
 * Centralized structured data for Restaurant, LocalBusiness, FAQ schemas
 */

export const restaurantSchema = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  '@id': 'https://solgroup.co.th/#restaurant',
  name: 'SOL9',
  description: 'SOL9 is a modern Social House in Thonglor, Bangkok — Mediterranean and Southern European soulfood, cocktails, coffee, and live music. Open weekdays 16:30–Midnight, weekends 13:30–Midnight. Where Thonglor Gathers.',
  url: 'https://solgroup.co.th/',
  telephone: '+66624616547',
  email: 'marketing@solgroup.co.th',
  image: 'https://solgroup.co.th/og-image.png',
  logo: 'https://solgroup.co.th/images/sol9-white.png',
  servesCuisine: ['Mediterranean', 'Southern European', 'Italian'],
  acceptsReservations: 'Yes',
  menu: 'https://solgroup.co.th/dinner/',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Somerset Thonglor, Sukhumvit Soi 55',
    addressLocality: 'Bangkok',
    addressRegion: 'Krung Thep Maha Nakhon',
    postalCode: '10110',
    addressCountry: 'TH',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 13.7291564,
    longitude: 100.5806694,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '16:30',
      closes: '00:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday', 'Sunday'],
      opens: '13:30',
      closes: '00:00',
    },
  ],
  sameAs: [
    'https://www.instagram.com/sol9bkk/',
    'https://www.facebook.com/profile.php?id=61590673659643',
    'https://www.tiktok.com/@sol9.bkk',
    'https://line.me/R/ti/p/@sol9.bkk',
  ],
  hasMenu: {
    '@type': 'Menu',
    name: 'SOL9 Menu',
    url: 'https://solgroup.co.th/dinner/',
    hasMenuSection: [
      {
        '@type': 'MenuSection',
        name: 'Soulfood',
        description: 'Mediterranean and Southern European plates, made to share',
      },
      {
        '@type': 'MenuSection',
        name: 'Aperitivo',
        description: 'Small plates and spritzes in The Garden',
      },
      {
        '@type': 'MenuSection',
        name: 'Bar',
        description: 'Cocktails, wine by the glass, and long lunches',
      },
    ],
  },
};

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Do I need a reservation at SOL9?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Walk-ins are always welcome. For dinner and weekends, a table is a good idea. Book through the website or give us a call on 062 461 6547.",
      },
    },
    {
      '@type': 'Question',
      name: 'Is there parking at SOL9 Thonglor?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, Somerset Thonglor has basement parking available for guests. Street parking is also available on Thonglor Soi 13.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you cater to dietary restrictions?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes — vegetarian, vegan and gluten-free options are woven through the menu. Let us know when you book and the kitchen will look after you.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I book SOL9 for a private gathering?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. The Upper House and The Garden both host private gatherings — from long lunches to full buyouts. Email marketing@solgroup.co.th and we will put something together.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you have live music?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes — live music is the heartbeat of the house on Live Nights. Check the calendar or our Instagram for what is on.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is soulfood at SOL9?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Soulfood is our chef\'s translation of Mediterranean and Southern European cooking — rooted in memory, made to share, and served from the heart.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is a Social House?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A restaurant, a bar, a cafe and a venue in one house. SOL9 changes with the rhythm of the day — coffee becomes conversation, lunch becomes afternoon, dinner becomes cocktails, and music carries the evening forward.',
      },
    },
  ],
};

// Page-specific SEO configurations
export const seoConfig = {
  dinner: {
    title: 'Dinner Menu | Mediterranean Dining at SOL9 Thonglor',
    description: 'Explore dinner at SOL9 in Thonglor, Bangkok. Discover Mediterranean and Southern European dishes made to share, and view the full dinner menu.',
    canonical: 'https://solgroup.co.th/dinner/',
  },
  christmasSol: {
    title: 'Christmas SOL | The Festive Menu at SOL9',
    description: 'Celebrate Christmas SOL at SOL9 in Thonglor with a five-course festive menu on 24–26 December 2026. Reserve your table.',
    canonical: 'https://solgroup.co.th/christmas-sol/',
  },
  drinks: {
    title: 'Drinks Menu | Cocktails & Wine at SOL9 Thonglor',
    description: 'Discover cocktails, aperitivo classics, curated wines and cold beers at The Open Bar at SOL9 in Thonglor, Bangkok. View the full drinks menu.',
    canonical: 'https://solgroup.co.th/drinks/',
  },
  spaces: {
    title: 'Our Spaces | Dining, Bar & Garden at SOL9 Thonglor',
    description: 'Explore the dining room, open bar, garden and Upper House at SOL9 in Thonglor, Bangkok. Discover a setting for dinner, drinks or a private gathering.',
    canonical: 'https://solgroup.co.th/spaces',
  },
  team: {
    title: 'Meet the Team | SOL9 Thonglor, Bangkok',
    description: 'Meet the chef and mixologist behind SOL9 in Thonglor, Bangkok, and discover the people shaping its Mediterranean food and cocktails.',
    canonical: 'https://solgroup.co.th/team',
  },
  home: {
    title: 'SOL9 | Mediterranean Restaurant & Bar in Thonglor, Bangkok',
    description: 'Discover SOL9 in Thonglor, Bangkok: Mediterranean and Southern European food, cocktails, wine and live music at Somerset Thong Lor.',
    keywords: 'social house Thonglor, Mediterranean restaurant Bangkok, Southern European Bangkok, soulfood Thonglor, aperitivo Bangkok, live music Thonglor, long lunch Bangkok, ทองหล่อ',
    canonical: 'https://solgroup.co.th/',
  },
  menu: {
    title: 'Food & Drinks Menu | SOL9 Thonglor, Bangkok',
    description: 'Explore SOL9\'s Mediterranean and Southern European menu, with soulfood from the chef\'s heart, drinks by the glass, and dishes made to be shared.',
    keywords: 'Mediterranean menu Bangkok, Southern European menu, soulfood Thonglor, cocktails Bangkok, wine by glass Bangkok, SOL9 menu',
    canonical: 'https://solgroup.co.th/menu',
  },
  about: {
    title: 'About SOL9 | Where Thonglor Gathers',
    description: 'Discover the story behind SOL9, a Bangkok Social House shaped by the rhythm of the day, the founder\'s beginning, soulfood, and the spirit of Thonglor.',
    keywords: 'SOL9 story, Thonglor Social House, four souls, Mediterranean Bangkok, founder story, soulfood',
    canonical: 'https://solgroup.co.th/about',
  },
  events: {
    title: 'Private Gatherings | SOL9 Bangkok',
    description: 'Gather at SOL9 in The Upper House, The Garden, or across the house for warm, considered private gatherings in Thonglor.',
    keywords: 'private gathering Thonglor, The Upper House Bangkok, The Garden Bangkok, wine dinner Thonglor, private dining Bangkok, จัดงานส่วนตัว',
    canonical: 'https://solgroup.co.th/events',
  },
  contact: {
    title: 'Find Us: Location, Hours & Contact | SOL9 Thonglor',
    description: 'Find SOL9 at Somerset Thong Lor, Sukhumvit Soi 55, Bangkok. View directions, opening hours and contact details, or call 062 461 6547.',
    keywords: 'SOL9 location, Somerset Thonglor, Sukhumvit 55, contact SOL9, ร้านทองหล่อ',
    canonical: 'https://solgroup.co.th/contact/',
  },
};

import type { Dictionary } from './es';

// English dictionary — must match the shape of `es.ts` exactly (enforced by
// the `Dictionary` type import).
export const en: Dictionary = {
  nav: {
    inicio: 'Home',
    programas: 'Programs',
    equipo: 'Team',
    torneos: 'Tournaments',
    galeria: 'Gallery',
    contacto: 'Contact',
  },

  common: {
    verDetalles: 'View details',
    reservar: 'Book now',
    contactar: 'Contact us',
    cerrar: 'Close',
    consultar: 'Contact us',
    precio: 'Price',
    popular: 'Most Popular',
  },

  canteras: {
    badge: 'Our Standard',
    title: 'Trained in the <accent>academies of the best clubs</accent>',
    body: 'Our coaching staff was trained working in the youth academies of leading clubs in Spain. We bring to Miami the same demands, the same methodology, and the same talent scouting and development standards applied in the best academies — adapted to every player.',
  },

  barcelona: {
    heading: 'Barcelona Base',
    text: 'JCR Elite is the Miami expansion of JP Preparation, our academy in Sant Vicenç dels Horts, Barcelona.',
    linkLabel: 'jppreparation.com',
  },

  footer: {
    addressPlaceholder: 'Miami, FL — location to be confirmed',
    description: 'Technical training academy and personalized coaching for soccer players in Miami.',
    exploreHeading: 'Explore',
    contactHeading: 'Contact',
    locationHeading: 'Location',
    locationText: 'You can find us in {address}.',
    mapsCta: 'View on Google Maps',
    rights: 'All rights reserved.',
    legalNotice: 'Legal Notice',
    privacy: 'Privacy',
  },

  home: {
    hero: {
      badgeNew: 'New · Miami, FL',
      badgeFounded: 'Founded by Spaniards',
      description: 'Soccer technical training in Miami, with Spanish methodology. <b>Individual and group</b> sessions for players who want to take the next step.',
      ctaPrimary: 'Book a session',
      ctaSecondary: 'View programs',
      cardTag: 'MIA',
      cardSub: 'New base',
    },
    marquee: ['TECHNICAL TRAINING', 'INDIVIDUAL', 'GROUP', 'MIAMI', 'SPANISH METHOD', 'HIGH PERFORMANCE'],
    founders: {
      title: 'A project <accent>built by Spaniards</accent>',
      p1: "We're a team of Spanish coaches based in Miami. JCR Elite is a project that has just started — new to this city — but built on years of real experience developing soccer players in Spain.",
      p2: 'Our methodology comes directly from <b>JP Preparation</b>, our sister academy in Sant Vicenç dels Horts, Barcelona. We now bring that same standard of individualized work to Miami, starting from scratch but never improvising.',
      stats: [
        { label: 'Origin', value: 'Barcelona, Spain' },
        { label: 'New city', value: 'Miami, Florida' },
        { label: 'Methodology', value: 'JP Preparation' },
      ],
    },
    stats: [
      { value: 100, suffix: '%', label: 'Personalized' },
      { value: 2, label: 'Formats: Individual & Group' },
      { value: 4, label: 'Minimum Age' },
    ],
    services: {
      badge: 'Our Services',
      title: 'Individual or Group',
      cta: 'View details',
      cols: [
        { tag: 'Individual', title: 'One-to-One', desc: '100% personalized sessions. Maximum attention, precise technical correction and a plan built for you.' },
        { tag: 'Group', title: 'Small Groups', desc: 'Train alongside players at your level, with the same standard of technical demand.' },
      ],
    },
    skills: {
      badge: 'Methodology',
      title: 'Skills You Will <accent>Master</accent>',
      items: [
        { title: 'Control & Passing', description: 'Ball mastery in tight spaces and precision in distributing the game.' },
        { title: 'Finishing', description: 'Advanced striking techniques and finishing in front of goal.' },
        { title: 'Speed', description: 'Explosiveness, changes of pace and specific motor coordination.' },
        { title: 'Decision Making', description: 'Reading the game and tactical intelligence under pressure.' },
        { title: 'Dribbling & 1v1', description: 'Technical tools to unbalance and beat opponents.' },
        { title: 'Physical Preparation', description: 'Specific conditioning to prevent injuries.' },
      ],
    },
    roadmap: {
      badge: 'Your Evolution',
      title: 'High Performance Roadmap',
      steps: [
        { title: 'Assessment', desc: 'Initial technical and physical analysis.' },
        { title: 'Fundamentals', desc: 'Technical base and movement mechanics.' },
        { title: 'Specialization', desc: 'Training tailored to your position.' },
        { title: 'Mastery', desc: 'Full transfer to real match play.' },
      ],
    },
    gallery: {
      title: 'Life on the field',
      note: 'Reference photos — will be replaced with real Miami sessions',
      cta: 'View full gallery',
    },
    cta: {
      title: 'Ready for the elite?',
      desc: 'Limited spots to guarantee maximum quality in every session — individual, duo or group.',
      button: 'Request a Free Trial',
    },
  },

  equipo: {
    hero: {
      badge: 'Our Team',
      titlePre: 'Spanish',
      titleAccent: 'Coaches',
      titlePost: 'in Miami',
      desc: "The JCR Elite team is being built in Miami right now — with the direct backing of JP Preparation, our academy in Barcelona.",
    },
    intro: {
      quote: '"Elite is not reached in group training — it\'s built through specific, individual work."',
      title: 'Who we are',
      p1: "We're a team of Spanish coaches based in Miami. JCR Elite is a project that has just started in this city, built on real years of experience developing players in the academies of the best clubs in Spain.",
      p2: 'Our method comes directly from JP Preparation, our sister academy in Sant Vicenç dels Horts, Barcelona. The local team in Miami is being built right now — same standards, new city.',
    },
    foundersHeading: {
      title: 'The <accent>founders</accent>',
      subtitle: 'Tap each card to see the full profile — background, training and specialty.',
      cardCta: 'View profile',
    },
    founders: [
      {
        name: 'Joel Paredes',
        role: 'Founder & Technical Director',
        shortDesc: "Designs each player's work plan and oversees the methodology inherited from JP Preparation Barcelona.",
        bio: [
          "Joel is the founder of JCR Elite and the person behind bringing JP Preparation's methodology to Miami. Trained in Spain, he has dedicated his career to individualized technical training, working for years in the youth academies of La Liga clubs before making the move to the United States.",
          'He holds a degree in Sports Science, a UEFA coaching license, and extensive experience in scouting and developing young talent. His approach combines the technical demands of Spanish soccer with very close follow-up with every player and their family.',
          '"I wanted to bring to Miami the same level of individual demand I saw working in the best academies in Spain — no shortcuts."',
        ],
      },
      {
        name: 'Rubén',
        role: 'Co-Founder & Physical Trainer',
        shortDesc: "Strength, speed and injury prevention — specific work tailored to the player's age and level.",
        bio: [
          "Rubén is a co-founder of JCR Elite and leads the academy's entire physical preparation program. A specialist in youth soccer performance and injury prevention, he has worked with players across categories, from beginners to federated teams.",
          'A Sports Science graduate with specific training in plyometrics and physical readaptation, he designs the strength and speed plans that accompany every technical program, always adapting them to the player\'s age and developmental stage.',
          '"Technique without a solid physical base breaks down at the decisive moment. Our job is to make sure that never happens."',
        ],
      },
      {
        name: 'Albert',
        role: 'Co-Founder & Methodology Coordinator',
        shortDesc: 'Coordinates methodology, family follow-up and the relationship with the source academies in Spain.',
        bio: [
          "Albert is a co-founder of JCR Elite and the direct link with JP Preparation Barcelona: he makes sure every session in Miami follows the same standard as in Spain. With years of experience as a coach and coordinator in youth categories, he knows firsthand how the academies of the best clubs operate.",
          "He also coordinates communication with families, tracks each player's progress, and organizes the tournaments and stages that JP Preparation runs in Spain.",
          '"We didn\'t copy a method from a distance — we lived it inside the academies that created it. That\'s what we bring to Miami."',
        ],
      },
    ],
    join: {
      title: 'Want to join the team?',
      desc: "Get in touch if you're a certified coach in Miami and want to be part of the project.",
      button: 'Contact us',
    },
  },

  programas: {
    hero: {
      badge: 'Our Plans',
      titlePre: 'HIGH PERFORMANCE',
      titleAccent: 'PROGRAMS',
      desc: 'Individual, duo and group services — with pricing and full details for every format.',
    },
    sectionCta: 'See full details',
    reservar: 'Book now',
    priceLabel: 'Price',
    modal: {
      includesTitle: "What's included",
      cadenceTitle: 'Frequency',
      priceTitle: 'Price',
    },
    individual: {
      badge: 'Services',
      title: 'INDIVIDUAL <accent>SESSIONS</accent>',
      intro: 'One-to-one training, three levels of intensity and support — from technical fundamentals to full multidisciplinary coverage.',
      packs: [
        {
          tag: 'Individual',
          title: 'Basic Pack',
          subtitle: '4 sessions per week',
          price: '$120',
          priceNote: '/ month + $100 enrollment',
          summary: 'The entry point into the JCR Elite methodology: weekly individual training with real technical follow-up.',
          features: ['4 individual sessions per week', 'One-time $100 enrollment fee', 'Training gear pack included', 'Technical correction in every session'],
          cadence: '4 sessions / week',
          modalExtra: 'Includes the one-time $100 enrollment fee and the official academy gear pack. It\'s the ideal starting point for anyone who wants real individualized training.',
        },
        {
          tag: 'Individual',
          title: 'Pro Pack',
          subtitle: '8 sessions in 2 weeks',
          price: 'Contact us',
          priceNote: '',
          summary: 'Everything in the Basic Pack, plus multidisciplinary support: sports psychologist, physical trainer and nutrition.',
          features: ['8 technical sessions in 2 weeks', 'Enrollment and gear pack included (same as Basic Pack)', 'Dedicated physical trainer', 'Nutrition follow-up', 'Sports psychologist (price on request)'],
          cadence: '8 sessions / 2 weeks',
          popular: true,
          modalExtra: 'Built for players who want to level up: adds physical preparation and nutrition to the technical work, with sports psychology support available on request.',
        },
        {
          tag: 'Individual',
          title: 'Elite Pack',
          subtitle: '8 sessions in 2 weeks',
          price: 'Contact us',
          priceNote: '',
          summary: 'The most complete level: everything in the Pro Pack plus one month of video analysis led by Marina, our specialist.',
          features: ['8 technical sessions in 2 weeks', 'Everything included in the Pro Pack', '1 month of video analysis', 'Analysis led by Marina, our video analysis specialist'],
          cadence: '8 sessions / 2 weeks',
          modalExtra: "The academy's most demanding program. Marina, our video analysis lead, reviews the player's performance over a full month to accelerate technical and tactical improvement.",
        },
      ],
    },
    duo: {
      badge: 'Services',
      title: 'DUO <accent>SESSION</accent>',
      intro: 'Train with a partner at the same level of demand as our individual sessions.',
      pack: {
        tag: 'Duo',
        title: 'Duo Session',
        subtitle: '2 players',
        price: '$640',
        priceNote: 'total for the duo',
        summary: '4 training sessions in 1 week, shared between 2 players — same technical demand, more competitive pace.',
        features: ['4 sessions in 1 week', 'Closed group of 2 players', 'Shared technical work', 'Controlled competitive environment'],
        cadence: '4 sessions / 1 week',
        modalExtra: 'Ideal for two players of a similar level (siblings, friends or teammates) who want to train together without losing individual attention. Total price of $640 for the duo, covering the 4 weekly sessions.',
      },
    },
    grupal: {
      badge: 'Services',
      title: 'GROUP <accent>SESSION</accent>',
      intro: 'Technical training in a small group, with the same level of demand as our individual sessions.',
      pack: {
        tag: 'Group',
        title: 'Group Session',
        subtitle: '4 to 6 players',
        price: '$260',
        priceNote: 'per player',
        summary: 'Small group of 4 to 6 players, 4 shared technical training sessions.',
        features: ['Groups of 4 to 6 players', '4 training sessions', 'Shared technical work', 'Competitive environment'],
        cadence: '4 sessions',
        modalExtra: "The format built for team training without losing individual technical demand. Priced at $260 per player for the full 4-session package.",
      },
    },
    faqHeading: 'Frequently Asked <accent>Questions</accent>',
    faq: [
      { q: 'Do I need to bring my own gear?', a: "Just your boots and training clothes — the academy's gear pack comes with the Basic Pack and above." },
      { q: 'Can I switch from individual to Duo or Group?', a: "Yes, subject to availability, and we'll adjust the plan to fit your goal." },
      { q: "What does the Pro and Elite Pack's sports psychologist include?", a: "Sports psychology support sessions; pricing is discussed based on each player's needs." },
      { q: 'Who handles the video analysis in the Elite Pack?', a: "Marina, our video analysis specialist, reviews the player's performance over the full month." },
    ],
  },

  torneos: {
    hero: {
      badge: 'Tournaments & Stages',
      titlePre: 'COMPETITION AND',
      titleAccent: 'TRAINING IN SPAIN',
      desc: 'JP Preparation runs tournaments and training stages in Spain throughout the year, under the same umbrella that backs JCR Elite in Miami.',
    },
    intro: {
      title: 'A bridge between Miami and Spain',
      p1: 'Beyond day-to-day training in Miami, our parent academy JP Preparation organizes tournaments and training stays ("stages") in Sant Vicenç dels Horts and other locations in Spain, open to players from anywhere.',
      p2: "It's a unique opportunity for JCR Elite players to compete and train in Spain with the same coaching staff that inspired our methodology in Miami. Exact dates and locations are confirmed each season.",
    },
    eventsHeading: {
      badge: 'Upcoming dates',
      title: 'Tournaments and <accent>stages</accent>',
      note: 'Indicative dates — subject to final confirmation by JP Preparation Barcelona.',
    },
    events: [
      {
        tag: 'Tournament',
        name: 'JP Preparation International Tournament',
        location: 'Sant Vicenç dels Horts, Barcelona',
        dates: 'July 2027',
        category: 'U10 to U16',
        description: 'International youth soccer tournament with guest teams from several countries, hosted at the JP Preparation facilities in Barcelona.',
      },
      {
        tag: 'Stage',
        name: 'Barcelona Summer Stage',
        location: 'Sant Vicenç dels Horts, Barcelona',
        dates: 'July – August 2027',
        category: 'U8 to U18',
        description: 'Two weeks of intensive training with the JP Preparation coaching staff: daily technical work, matches and time spent with local players.',
      },
      {
        tag: 'Tournament',
        name: 'JP Preparation Costa Brava Cup',
        location: 'Costa Brava, Girona',
        dates: 'December 2027',
        category: 'U12 to U16',
        description: 'Year-end holiday tournament combined with team-building activities and a performance analysis session for every participant.',
      },
    ],
    cta: {
      title: 'Want your child to take part?',
      desc: "Get in touch and we'll send you all the details on upcoming dates, available spots, and how to travel from Miami.",
      button: 'Request information',
    },
  },

  galeria: {
    hero: {
      badge: 'Gallery',
      titlePre: 'THIS IS WHAT',
      titleAccent: 'TRAINING LOOKS LIKE',
      desc: 'A look at day-to-day life on the field — technique, physical work and competition, with the same level of demand in Miami and in Spain.',
    },
    note: "Reference photos — will be progressively replaced with real JCR Elite sessions in Miami.",
    lightboxHint: 'Tap an image to enlarge it',
    cta: {
      title: 'Want to be part of the next gallery?',
      desc: 'Book your first session and start your journey with JCR Elite.',
      button: 'Book a session',
    },
  },

  contacto: {
    hero: {
      badge: 'Contact',
      titlePre: "Let's talk about your",
      titleAccent: 'training',
      desc: "We're just getting this project started in Miami. Get in touch and we'll walk you through how individual, duo and group sessions work.",
    },
    infoItems: [
      { title: 'WhatsApp', info: 'Coming soon', sub: 'Direct contact channel' },
      { title: 'Instagram', info: '@jcrelite.miami', sub: 'Official profile (coming soon)' },
      { title: 'Location', info: 'Miami, FL', sub: 'Exact location to be confirmed' },
    ],
    noteCard: "We don't have a fixed facility in Miami yet — the project has just started. Write to us and we'll let you know as soon as we confirm location and schedules.",
    barcelonaCard: {
      title: 'Also in Barcelona',
      text: 'If you are in Spain, check out our parent academy JP Preparation in Sant Vicenç dels Horts, Barcelona.',
      linkLabel: 'Visit jppreparation.com',
    },
    form: {
      title: 'Request Information',
      nombre: 'Name *',
      nombrePlaceholder: 'Your name',
      email: 'Email *',
      telefono: 'Phone',
      servicio: 'Service of interest',
      servicioOptions: ['Individual', 'Duo', 'Group', "I don't know yet"],
      submit: 'Send Request',
      sentTitle: 'Request sent!',
      sentDesc: "We'll get back to you as soon as possible.",
    },
    afterTitlePre: 'What happens',
    afterTitleAccent: 'next?',
    steps: [
      { title: 'Contact', desc: 'Write to us through your preferred channel to request information.' },
      { title: 'Consultation', desc: 'We help you find the right fit — individual, duo or group.' },
      { title: 'Start', desc: 'Begin your training journey with JCR Elite.' },
    ],
  },
};

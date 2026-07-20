// Diccionario canónico (español). La forma de este objeto define el tipo
// `Dictionary` que `en.ts` debe cumplir exactamente.
export const es = {
  nav: {
    inicio: 'Inicio',
    programas: 'Programas',
    equipo: 'Equipo',
    torneos: 'Torneos',
    galeria: 'Galería',
    contacto: 'Contacto',
  },

  common: {
    verDetalles: 'Ver detalles',
    reservar: 'Reservar',
    contactar: 'Contactar',
    cerrar: 'Cerrar',
    consultar: 'Consultar',
    precio: 'Precio',
    popular: 'Más Solicitado',
  },

  canteras: {
    badge: 'Nuestro sello',
    title: 'Formados en las <accent>canteras de los mejores equipos</accent>',
    body: 'Nuestro cuerpo técnico se ha formado trabajando en las categorías inferiores de clubes de referencia en España. Traemos a Miami la misma exigencia, la misma metodología y los mismos estándares de detección y desarrollo de talento que se aplican en las mejores canteras — adaptados a cada jugador/a.',
  },

  barcelona: {
    heading: 'Sede Barcelona',
    text: 'JCR Elite es la expansión en Miami de JP Preparation, nuestra academia en Sant Vicenç dels Horts, Barcelona.',
    linkLabel: 'jppreparation.com',
  },

  footer: {
    addressPlaceholder: 'Miami, FL — ubicación por confirmar',
    description: 'Academia de tecnificación y entrenamiento personalizado para futbolistas en Miami.',
    exploreHeading: 'Explorar',
    contactHeading: 'Contacto',
    locationHeading: 'Ubicación',
    locationText: 'Puedes encontrarnos en {address}.',
    mapsCta: 'Ver en Google Maps',
    rights: 'Todos los derechos reservados.',
    legalNotice: 'Aviso Legal',
    privacy: 'Privacidad',
  },

  home: {
    hero: {
      badgeNew: 'Nuevo · Miami, FL',
      badgeFounded: 'Fundado por Españoles',
      description: 'Tecnificación de fútbol en Miami, con metodología española. Sesiones <b>individuales y grupales</b> para jugadores que quieren dar el salto.',
      ctaPrimary: 'Reservar sesión',
      ctaSecondary: 'Ver programas',
      cardTag: 'MIA',
      cardSub: 'Nueva sede',
    },
    marquee: ['TECNIFICACIÓN', 'INDIVIDUAL', 'GRUPAL', 'MIAMI', 'MÉTODO ESPAÑOL', 'ALTO RENDIMIENTO'],
    founders: {
      title: 'Un proyecto <accent>hecho por españoles</accent>',
      p1: 'Somos un equipo de entrenadores españoles afincados en Miami. JCR Elite es un proyecto que acaba de empezar — nuevo en esta ciudad — pero construido sobre años de experiencia real formando futbolistas en España.',
      p2: 'Nuestra metodología viene directamente de <b>JP Preparation</b>, nuestra academia hermana en Sant Vicenç dels Horts, Barcelona. Ahora traemos ese mismo estándar de trabajo individualizado a Miami, empezando de cero pero sin improvisar.',
      stats: [
        { label: 'Origen', value: 'Barcelona, España' },
        { label: 'Ciudad nueva', value: 'Miami, Florida' },
        { label: 'Metodología', value: 'JP Preparation' },
      ],
    },
    stats: [
      { value: 100, suffix: '%', label: 'Personalizado' },
      { value: 2, label: 'Modalidades: Individual y Grupal' },
      { value: 4, label: 'Edad Mínima' },
    ],
    services: {
      badge: 'Nuestros Servicios',
      title: 'Individual o Grupal',
      cta: 'Ver detalles',
      cols: [
        { tag: 'Individual', title: 'One-to-One', desc: 'Sesiones 100% personalizadas. Máxima atención, corrección técnica milimétrica y un plan a tu medida.' },
        { tag: 'Grupal', title: 'Grupos Reducidos', desc: 'Entrena junto a otros jugadores de tu nivel, con el mismo estándar de exigencia técnica.' },
      ],
    },
    skills: {
      badge: 'Metodología',
      title: 'Habilidades que <accent>Dominarás</accent>',
      items: [
        { title: 'Control y Pase', description: 'Dominio del balón en espacios reducidos y precisión en la distribución del juego.' },
        { title: 'Finalización', description: 'Técnicas avanzadas de golpeo y definición ante portería.' },
        { title: 'Velocidad', description: 'Explosividad, cambios de ritmo y coordinación motriz específica.' },
        { title: 'Toma de Decisiones', description: 'Lectura de juego e inteligencia táctica bajo presión.' },
        { title: 'Regate y 1vs1', description: 'Recursos técnicos para desequilibrar y superar rivales.' },
        { title: 'Preparación Física', description: 'Acondicionamiento específico para prevenir lesiones.' },
      ],
    },
    roadmap: {
      badge: 'Tu Evolución',
      title: 'Roadmap de Alto Rendimiento',
      steps: [
        { title: 'Evaluación', desc: 'Análisis técnico y físico inicial.' },
        { title: 'Fundamentos', desc: 'Base técnica y mecánica de movimiento.' },
        { title: 'Especialización', desc: 'Entrenamiento según tu posición.' },
        { title: 'Dominio', desc: 'Transferencia total al juego real.' },
      ],
    },
    gallery: {
      title: 'Vida en el campo',
      note: 'Fotos de referencia — se sustituirán por sesiones reales en Miami',
      cta: 'Ver galería completa',
    },
    cta: {
      title: '¿Listo para la élite?',
      desc: 'Plazas limitadas para garantizar la máxima calidad en cada sesión — individual, dúo o grupal.',
      button: 'Solicitar Prueba Gratuita',
    },
  },

  equipo: {
    hero: {
      badge: 'Nuestro Equipo',
      titlePre: 'Entrenadores',
      titleAccent: 'Españoles',
      titlePost: 'en Miami',
      desc: 'El equipo de JCR Elite se está formando en Miami ahora mismo — con el respaldo directo de JP Preparation, nuestra academia en Barcelona.',
    },
    intro: {
      quote: '"La élite no se alcanza en el entrenamiento grupal, se construye en el trabajo específico."',
      title: 'Quiénes somos',
      p1: 'Somos un equipo de entrenadores españoles afincados en Miami. JCR Elite es un proyecto que acaba de empezar en esta ciudad, construido sobre la experiencia real de años formando futbolistas en las canteras de los mejores equipos de España.',
      p2: 'Nuestro método viene directamente de JP Preparation, la academia hermana en Sant Vicenç dels Horts, Barcelona. El equipo local en Miami se está formando ahora — misma exigencia, ciudad nueva.',
    },
    foundersHeading: {
      title: 'Los <accent>fundadores</accent>',
      subtitle: 'Toca cada tarjeta para ver el perfil completo — trayectoria, formación y especialidad.',
      cardCta: 'Ver perfil',
    },
    founders: [
      {
        name: 'Joel Paredes',
        role: 'Fundador y Director Técnico',
        shortDesc: 'Diseña el plan de trabajo de cada jugador/a y supervisa la metodología heredada de JP Preparation Barcelona.',
        bio: [
          'Joel es el fundador de JCR Elite y el responsable de traer a Miami la metodología de JP Preparation. Formado en España, ha dedicado su carrera a la tecnificación individualizada, trabajando durante años en las categorías inferiores de clubes de La Liga antes de dar el salto a Estados Unidos.',
          'Licenciado en Ciencias de la Actividad Física y el Deporte, cuenta con el nivel de entrenador UEFA y una amplia experiencia en detección y desarrollo de talento joven. Su enfoque combina la exigencia técnica del fútbol español con un seguimiento muy cercano a cada jugador/a y su familia.',
          '"Quería llevar a Miami el mismo nivel de exigencia individual que vi funcionar en las mejores canteras de España — sin atajos."',
        ],
      },
      {
        name: 'Rubén Romera',
        role: 'Cofundador de JCR · Coordinador de Fútbol',
        shortDesc: 'Más de 30 años en el fútbol español y 14 coordinando fútbol para marcas y jugadores de primer nivel.',
        bio: [
          'Rubén Romera es ex jugador de fútbol español, con más de 30 años de trayectoria vinculado al fútbol. Durante los últimos 14 años ha trabajado como coordinador de fútbol para marcas comerciales, gestionando la relación con jugadores de primer nivel de equipos como el FC Barcelona, el Real Madrid, el Atlético de Madrid o el PSG, entre otros.',
          'Es uno de los fundadores de JCR y aporta al proyecto en Miami la misma red de contactos y el mismo criterio que ha construido durante más de una década trabajando al más alto nivel del fútbol profesional europeo.',
        ],
      },
      {
        name: 'Albert Cazorla',
        role: 'Fundador de JCR Miami',
        shortDesc: 'Ex-futbolista profesional formado en la cantera del RCD Espanyol, con más de 400 partidos en categorías nacionales de España.',
        bio: [
          'Albert Miquel Cazorla Fernández, más conocido como Cazorla o Cazo, es ex-futbolista profesional de fútbol español. Se formó en el fútbol formativo del RCD Espanyol de Barcelona durante 10 años y disputó más de 400 partidos en categorías nacionales de España a lo largo de su trayectoria en el fútbol profesional.',
          'Durante su carrera disputó 4 playoffs de ascenso, logrando subir de categoría en 3 de ellos, y llegó a enfrentarse al FC Barcelona en la Copa del Rey. Es fundador de JCR Miami, con el objetivo de transmitir todo lo aprendido durante estos años a los jugadores locales.',
        ],
      },
    ],
    collaboratorsHeading: {
      title: 'Equipo <accent>especializado</accent>',
      subtitle: 'Psicología del deporte y preparación mental — el trabajo invisible que sostiene el rendimiento técnico.',
      cardCta: 'Ver perfil',
    },
    collaborators: [
      {
        name: 'Marina Rodríguez Acedo',
        role: 'Psicóloga del Deporte · Fundadora de Actitude Psicología',
        shortDesc: 'Psicóloga General Sanitaria especializada en coaching y alto rendimiento, con más de diez años de experiencia con deportistas.',
        bio: [
          'Marina Rodríguez Acedo es Psicóloga General Sanitaria, especializada en coaching y alto rendimiento. Cuenta con más de diez años de experiencia acompañando a personas y deportistas en su desarrollo psicológico, ayudándoles a potenciar su bienestar, rendimiento y crecimiento personal.',
          'Es fundadora de Actitude Psicología, un centro de psicología en Barcelona creado con la misión de ayudar a las personas a desarrollar todo su potencial desde el ámbito psicológico y optimizar su rendimiento.',
          'Dentro de este proyecto aporta su amplia experiencia en psicología del deporte y alto rendimiento, con estrategias y herramientas para fortalecer la confianza, gestionar la presión competitiva, mejorar la concentración, desarrollar la resiliencia y consolidar una mentalidad de alto rendimiento.',
        ],
      },
      {
        name: 'Jaume Escala Arnau',
        role: 'Preparador Mental · Coach Deportivo',
        shortDesc: 'Ex-futbolista profesional, con Máster en Psicología del Deporte y en Coaching Deportivo.',
        bio: [
          'Jaume Escala Arnau, nacido en Gavà (Barcelona), es ex jugador de fútbol profesional. Vivió el fútbol desde dentro, con toda su exigencia, sus momentos de gloria y también sus dificultades — una experiencia que le enseñó que el talento técnico no basta por sí solo.',
          'Esa inquietud le llevó a formarse más allá del terreno de juego: cursó un Máster en Psicología del Deporte y otro en Coaching Deportivo, con el objetivo de entender qué hace que un futbolista rinda al máximo cuando realmente importa.',
          'Hoy combina ambos mundos — el conocimiento técnico-táctico adquirido como jugador y las herramientas psicológicas del coaching deportivo — para acompañar a jugadores y jugadoras en su desarrollo integral: la confianza, la gestión de la presión, la motivación y la toma de decisiones bajo estrés, los aspectos que marcan la diferencia entre un jugador competente y un jugador completo.',
          '"La preparación mental forma parte del proceso del deportista."',
        ],
      },
    ],
    join: {
      title: '¿Quieres unirte al equipo?',
      desc: 'Escríbenos si eres entrenador certificado en Miami y quieres formar parte del proyecto.',
      button: 'Contactar',
    },
  },

  programas: {
    hero: {
      badge: 'Nuestros Planes',
      titlePre: 'PROGRAMAS DE',
      titleAccent: 'ALTO RENDIMIENTO',
      desc: 'Servicios individuales, dúo y grupales — con precios y contenido detallado en cada modalidad.',
    },
    sectionCta: 'Ver detalle completo',
    reservar: 'Reservar',
    priceLabel: 'Precio',
    modal: {
      includesTitle: 'Qué incluye',
      cadenceTitle: 'Frecuencia',
      priceTitle: 'Precio',
    },
    individual: {
      badge: 'Servicios',
      title: 'SESIONES <accent>INDIVIDUALES</accent>',
      intro: 'Entrenamiento 1 a 1, tres niveles de intensidad y acompañamiento — de la base técnica al soporte multidisciplinar completo.',
      packs: [
        {
          tag: 'Individual',
          title: 'Pack Básico',
          subtitle: '4 entrenos por semana',
          price: '$120',
          priceNote: '/ mes + matrícula $100',
          summary: 'La puerta de entrada a la metodología JCR Elite: entrenamiento individual semanal con seguimiento técnico real.',
          features: ['4 entrenamientos individuales a la semana', 'Matrícula única de $100', 'Pack de ropa de entrenamiento incluido', 'Corrección técnica en cada sesión'],
          cadence: '4 entrenos / semana',
          modalExtra: 'Incluye la matrícula de acceso ($100, pago único) y el pack de ropa oficial de la academia. Es el punto de partida ideal para quien quiere empezar con entrenamiento individualizado real.',
        },
        {
          tag: 'Individual',
          title: 'Pack Pro',
          subtitle: '8 entrenos en 2 semanas',
          price: 'Consultar',
          priceNote: '',
          summary: 'Todo el contenido del Pack Básico, más soporte multidisciplinar: psicólogo deportivo, preparador físico y nutrición.',
          features: ['8 entrenamientos técnicos en 2 semanas', 'Matrícula y pack de ropa incluidos (igual que Pack Básico)', 'Preparador físico específico', 'Seguimiento de nutrición', 'Psicólogo deportivo (precio a consultar)'],
          cadence: '8 entrenos / 2 semanas',
          popular: true,
          modalExtra: 'Pensado para jugadores/as que quieren dar un salto de nivel: suma preparación física y nutrición al trabajo técnico, con acompañamiento psicológico deportivo disponible bajo consulta.',
        },
        {
          tag: 'Individual',
          title: 'Pack Élite',
          subtitle: '8 entrenos en 2 semanas',
          price: 'Consultar',
          priceNote: '',
          summary: 'El nivel más completo: todo lo del Pack Pro más videoanálisis mensual a cargo de Marina, nuestra especialista.',
          features: ['8 entrenamientos técnicos en 2 semanas', 'Todo lo incluido en el Pack Pro', 'Videoanálisis durante 1 mes', 'Análisis a cargo de Marina, especialista en videoanálisis'],
          cadence: '8 entrenos / 2 semanas',
          modalExtra: 'El programa más exigente de la academia. Marina, nuestra responsable de videoanálisis, revisa el rendimiento del jugador/a durante un mes completo para acelerar la mejora técnica y táctica.',
        },
      ],
    },
    duo: {
      badge: 'Servicios',
      title: 'SESSION <accent>DUO</accent>',
      intro: 'Entrena con un compañero o compañera al mismo nivel de exigencia que en las sesiones individuales.',
      pack: {
        tag: 'Duo',
        title: 'Session Duo',
        subtitle: '2 jugadores/as',
        price: '$640',
        priceNote: 'total para el dúo',
        summary: '4 entrenamientos en 1 semana compartidos entre 2 jugadores/as — misma exigencia técnica, ritmo más competitivo.',
        features: ['4 entrenamientos en 1 semana', 'Grupo cerrado de 2 jugadores/as', 'Trabajo técnico compartido', 'Ambiente competitivo controlado'],
        cadence: '4 entrenos / 1 semana',
        modalExtra: 'Ideal para dos jugadores/as de nivel similar (hermanos, amigos o compañeros de equipo) que quieren entrenar juntos sin perder atención individualizada. Precio total de $640 para el dúo, por las 4 sesiones de la semana.',
      },
    },
    grupal: {
      badge: 'Servicios',
      title: 'SESSION <accent>GRUPAL</accent>',
      intro: 'Entrenamiento técnico en grupo reducido, con el mismo nivel de exigencia que en las sesiones individuales.',
      pack: {
        tag: 'Grupal',
        title: 'Session Grupal',
        subtitle: 'De 4 a 6 jugadores/as',
        price: '$260',
        priceNote: 'por jugador/a',
        summary: 'Grupo reducido de 4 a 6 jugadores/as, 4 sesiones de entrenamiento técnico compartido.',
        features: ['Grupos de 4 a 6 jugadores/as', '4 sesiones de entrenamiento', 'Trabajo técnico compartido', 'Ambiente competitivo'],
        cadence: '4 sesiones',
        modalExtra: 'El formato pensado para entrenar en equipo sin perder exigencia técnica individual. Precio de $260 por jugador/a para el paquete completo de 4 sesiones.',
      },
    },
    faqHeading: 'Dudas <accent>Frecuentes</accent>',
    faq: [
      { q: '¿Necesito llevar material propio?', a: 'Solo tus botas y ropa de entrenamiento — el pack de ropa de la academia se entrega con el Pack Básico y superiores.' },
      { q: '¿Puedo cambiar de individual a Duo o Grupal?', a: 'Sí, con disponibilidad, y ajustamos el plan según tu objetivo.' },
      { q: '¿Qué incluye el psicólogo deportivo del Pack Pro y Élite?', a: 'Sesiones de acompañamiento psicológico deportivo; el precio se consulta según la necesidad de cada jugador/a.' },
      { q: '¿Quién hace el videoanálisis del Pack Élite?', a: 'Marina, nuestra especialista en videoanálisis, revisa el rendimiento del jugador/a durante el mes completo.' },
    ],
  },

  torneos: {
    hero: {
      badge: 'Torneos y Stages',
      titlePre: 'COMPETICIÓN Y',
      titleAccent: 'FORMACIÓN EN ESPAÑA',
      desc: 'JP Preparation organiza torneos y stages en España durante todo el año, bajo el mismo paraguas que respalda a JCR Elite en Miami.',
    },
    intro: {
      title: 'Un puente entre Miami y España',
      p1: 'Además de la formación diaria en Miami, la academia matriz JP Preparation organiza torneos y estancias de entrenamiento ("stages") en Sant Vicenç dels Horts y otras sedes en España, abiertos a jugadores/as de cualquier procedencia.',
      p2: 'Es una oportunidad única para que los jugadores/as de JCR Elite compitan y entrenen en España con el mismo cuerpo técnico que ha inspirado nuestra metodología en Miami. Fechas y sedes concretas se confirman por temporada.',
    },
    eventsHeading: {
      badge: 'Próximas convocatorias',
      title: 'Torneos y <accent>stages</accent>',
      note: 'Fechas orientativas — sujetas a confirmación final por parte de JP Preparation Barcelona.',
    },
    events: [
      {
        tag: 'Torneo',
        name: 'Torneo Internacional JP Preparation',
        location: 'Sant Vicenç dels Horts, Barcelona',
        dates: 'Julio 2027',
        category: 'Sub-10 a Sub-16',
        description: 'Torneo internacional de fútbol base con equipos invitados de varios países, organizado en las instalaciones de JP Preparation en Barcelona.',
      },
      {
        tag: 'Stage',
        name: 'Stage de Verano en Barcelona',
        location: 'Sant Vicenç dels Horts, Barcelona',
        dates: 'Julio – Agosto 2027',
        category: 'Sub-8 a Sub-18',
        description: 'Dos semanas de entrenamiento intensivo con el cuerpo técnico de JP Preparation: trabajo técnico diario, partidos y convivencia con jugadores/as locales.',
      },
      {
        tag: 'Torneo',
        name: 'Copa JP Preparation Costa Brava',
        location: 'Costa Brava, Girona',
        dates: 'Diciembre 2027',
        category: 'Sub-12 a Sub-16',
        description: 'Torneo navideño de fin de año combinado con actividades de convivencia y una jornada de análisis de rendimiento para cada participante.',
      },
    ],
    cta: {
      title: '¿Quieres que tu hijo/a participe?',
      desc: 'Escríbenos y te damos toda la información sobre próximas convocatorias, plazas disponibles y cómo viajar desde Miami.',
      button: 'Solicitar información',
    },
  },

  galeria: {
    hero: {
      badge: 'Galería',
      titlePre: 'ASÍ SE VIVE',
      titleAccent: 'EL ENTRENAMIENTO',
      desc: 'Un vistazo al día a día en el campo — técnica, físico y competición, con el mismo nivel de exigencia en Miami y en España.',
    },
    note: 'Fotos de referencia — se sustituirán progresivamente por sesiones reales de JCR Elite en Miami.',
    lightboxHint: 'Toca una imagen para ampliarla',
    cta: {
      title: '¿Quieres formar parte de la próxima galería?',
      desc: 'Reserva tu primera sesión y empieza tu proceso con JCR Elite.',
      button: 'Reservar sesión',
    },
  },

  contacto: {
    hero: {
      badge: 'Contacto',
      titlePre: 'Hablemos de tu',
      titleAccent: 'entrenamiento',
      desc: 'Estamos empezando este proyecto en Miami. Escríbenos y te contamos cómo funcionan las sesiones individuales, dúo y grupales.',
    },
    infoItems: [
      { title: 'WhatsApp', info: 'Próximamente', sub: 'Canal directo de contacto' },
      { title: 'Instagram', info: '@jcrelite.miami', sub: 'Perfil oficial (próximamente)' },
      { title: 'Ubicación', info: 'Miami, FL', sub: 'Ubicación exacta por confirmar' },
    ],
    noteCard: 'De momento no contamos con una instalación fija en Miami — el proyecto acaba de empezar. Escríbenos y te avisamos en cuanto confirmemos ubicación y horarios.',
    barcelonaCard: {
      title: 'También en Barcelona',
      text: 'Si estás en España, conoce nuestra academia matriz JP Preparation en Sant Vicenç dels Horts, Barcelona.',
      linkLabel: 'Visitar jppreparation.com',
    },
    form: {
      title: 'Solicitud de Información',
      nombre: 'Nombre *',
      nombrePlaceholder: 'Tu nombre',
      email: 'Email *',
      telefono: 'Teléfono',
      servicio: 'Servicio de interés',
      servicioOptions: ['Individual', 'Duo', 'Grupal', 'No lo sé todavía'],
      submit: 'Enviar Solicitud',
      sentTitle: '¡Solicitud enviada!',
      sentDesc: 'Nos pondremos en contacto contigo lo antes posible.',
    },
    afterTitlePre: '¿Qué pasa',
    afterTitleAccent: 'después?',
    steps: [
      { title: 'Contacto', desc: 'Escríbenos por el canal que prefieras para solicitar información.' },
      { title: 'Consulta', desc: 'Te orientamos sobre el servicio — individual, dúo o grupal — que mejor encaja.' },
      { title: 'Inicio', desc: 'Comienza tu proceso de entrenamiento con JCR Elite.' },
    ],
  },
};

export type Dictionary = typeof es;

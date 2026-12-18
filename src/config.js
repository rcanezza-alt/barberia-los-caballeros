/**
 * ============================================================
 *  CONFIG ÚNICA DEL CLIENTE
 *  Para reutilizar esta demo con otra barbería, editá SOLO este
 *  archivo (y reemplazá las imágenes de /public/img).
 * ============================================================
 * Convenciones:
 *  - Días de la semana: 0 = domingo … 6 = sábado.
 *  - Horas en formato "HH:MM" (24 h). Duraciones en minutos. Precios en ARS (número).
 */

const config = {
  // ---------- Marca ----------
  brand: {
    name: 'La Barbería',
    subtitle: 'Club de Caballeros',
    tagline: 'Corte, navaja y whisky. A la manera rioplatense.',
    heroTitle: 'El ritual de siempre, con el oficio de hoy.',
    heroText:
      'Barbería de autor con ambientes de club privado: toalla caliente, navaja clásica y una copa de cortesía mientras esperás.',
    logo: '/img/logo.jpg',
    heroImage: '/img/hero.jpg',
    whatsapp: '5491155550000', // solo números, con código de país (wa.me)
    instagram: 'labarberia.demo', // sin @
    email: 'hola@labarberia.demo',
    timezone: 'America/Argentina/Buenos_Aires',
    bookingPrefix: 'BC', // prefijo del código de reserva: BC-84920
    // Banner discreto para que nadie crea que es un negocio real
    demoBanner: 'Sitio de demostración · no es un negocio real',
  },

  // ---------- Tema (se aplica como variables CSS en runtime) ----------
  theme: {
    colors: {
      bg: '#121212',
      surface1: '#18181a',
      surface2: '#1c1c1e',
      surface3: '#262629',
      text: '#f5f5f7',
      muted: '#a1a1aa',
      subtle: '#8b8b94',
      line: '#2e2e32',
      gold: '#d4af37',
      goldDeep: '#c59b27',
      goldSoft: '#e5c07b',
      onGold: '#121212',
      danger: '#ffb4ab',
      success: '#8fd19e',
    },
    fonts: {
      display: "'Playfair Display', Georgia, serif",
      body: "'Plus Jakarta Sans', system-ui, sans-serif",
      // Si cambiás las fuentes, actualizá también esta URL de Google Fonts
      googleUrl:
        'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
    },
  },

  // ---------- Reglas de reserva ----------
  booking: {
    slotStepMin: 30, // granularidad de la grilla de horarios
    daysAhead: 21, // cuántos días hacia adelante se puede reservar
    minLeadMin: 60, // anticipación mínima para el mismo día
    cancelPolicy: 'Cancelación sin cargo hasta 4 horas antes del turno.',
    paymentNote: 'Pago en el local',
    holidays: ['2026-12-25', '2027-01-01'], // feriados cerrados (AAAA-MM-DD)
  },

  // ---------- Sedes ----------
  // hours: { díaSemana: [apertura, cierre] }. Si falta el día, está cerrado.
  sedes: [
    {
      id: 'palermo',
      name: 'Palermo Soho',
      badge: 'Casa Matriz',
      address: 'Gurruchaga 1840',
      city: 'CABA',
      mapQuery: 'Gurruchaga 1840, Palermo, Buenos Aires',
      perks: 'Whisky Bar · Terraza',
      image: '/img/sede-palermo.jpg',
      phone: '+54 11 5555-0001',
      hours: Object.fromEntries([1, 2, 3, 4, 5, 6].map((d) => [d, ['10:00', '20:00']])),
    },
    {
      id: 'recoleta',
      name: 'Recoleta Alvear',
      badge: 'Club Privado',
      address: 'Av. Alvear 1920',
      city: 'CABA',
      mapQuery: 'Av. Alvear 1920, Recoleta, Buenos Aires',
      perks: 'Puro Lounge · Valet Parking',
      image: '/img/sede-recoleta.jpg',
      phone: '+54 11 5555-0002',
      hours: Object.fromEntries([2, 3, 4, 5, 6].map((d) => [d, ['11:00', '21:00']])),
    },
    {
      id: 'santelmo',
      name: 'San Telmo Histórico',
      badge: 'Espíritu Bohemio',
      address: 'Defensa 850',
      city: 'CABA',
      mapQuery: 'Defensa 850, San Telmo, Buenos Aires',
      perks: 'Barbería tradicional a navaja',
      image: '/img/sede-santelmo.jpg',
      phone: '+54 11 5555-0003',
      hours: Object.fromEntries([3, 4, 5, 6].map((d) => [d, ['12:00', '20:00']])),
    },
  ],

  // ---------- Servicios ----------
  services: [
    {
      id: 'corte',
      name: 'Corte Tradicional / Fade',
      description:
        'Asesoramiento de imagen, corte a tijera o máquina con terminación a navaja y lavado capilar.',
      duration: 45,
      price: 18000,
    },
    {
      id: 'corte-barba',
      name: 'Corte + Ritual de Barba',
      description:
        'Nuestro servicio insignia: corte personalizado, perfilado a navaja, toalla caliente con aceites esenciales y bálsamo.',
      duration: 60,
      price: 26000,
      tag: 'Insignia',
    },
    {
      id: 'barba',
      name: 'Perfilado y Mantenimiento de Barba',
      description:
        'Diseño de líneas a navaja, rebaje uniforme, vaporizador facial e hidratación profunda con aceite de sándalo.',
      duration: 35,
      price: 14000,
    },
    {
      id: 'club',
      name: 'Experiencia Club Caballero',
      description:
        'Corte de autor, ritual completo de barba, limpieza facial con carbón activado y whisky de cortesía.',
      duration: 75,
      price: 34000,
      tag: 'Premium',
    },
  ],

  // ---------- Peluqueros ----------
  // schedule: { díaSemana: idDeSede } → en qué sede atiende cada día (si falta, no atiende).
  // services: ids de servicios que realiza.
  barbers: [
    {
      id: 'facundo',
      name: 'Facundo "El Tano" Rossi',
      short: 'Facundo',
      role: 'Master Barber · 9 años de experiencia',
      bio: 'Fade clásico, navaja y degradados finos',
      image: '/img/barbero-facundo.jpg',
      imagePosition: '50% 30%',
      services: ['corte', 'corte-barba', 'barba', 'club'],
      schedule: { 1: 'palermo', 2: 'palermo', 3: 'palermo', 4: 'recoleta', 5: 'recoleta', 6: 'palermo' },
    },
    {
      id: 'mateo',
      name: 'Mateo Benítez',
      short: 'Mateo',
      role: 'Especialista en barbas',
      bio: 'Esculpido de barba, toallas calientes y perfilado',
      image: '/img/barbero-mateo.jpg',
      imagePosition: '40% 25%',
      services: ['corte-barba', 'barba', 'club'],
      schedule: { 1: 'palermo', 2: 'palermo', 3: 'santelmo', 4: 'santelmo', 5: 'santelmo', 6: 'santelmo' },
    },
    {
      id: 'agustin',
      name: 'Agustín Navarro',
      short: 'Agustín',
      role: 'Estilista integral',
      bio: 'Cortes clásicos a tijera y texturas modernas',
      image: '/img/barbero-agustin.jpg',
      imagePosition: '50% 20%',
      services: ['corte', 'corte-barba'],
      schedule: { 2: 'recoleta', 3: 'recoleta', 4: 'palermo', 5: 'palermo', 6: 'recoleta' },
    },
  ],

  // ---------- Galería (imágenes en /public/img) ----------
  gallery: [
    { src: '/img/sede-palermo.jpg', alt: 'Salón de Palermo con barra de whisky' },
    { src: '/img/hero.jpg', alt: 'Barberos trabajando bajo lámparas de bronce' },
    { src: '/img/barbero-mateo.jpg', alt: 'Barbero afeitando con navaja' },
    { src: '/img/sede-santelmo.jpg', alt: 'Sede histórica de San Telmo' },
    { src: '/img/sede-recoleta.jpg', alt: 'Lounge privado de Recoleta' },
    { src: '/img/galeria-7.jpg', alt: 'Barbero con tijeras en el salón' },
  ],

  // ---------- Reseñas ----------
  reviews: [
    { name: 'Nicolás P.', stars: 5, text: 'Salí con el mejor fade que me hicieron en años. El whisky mientras esperás es un golazo.', place: 'Palermo Soho' },
    { name: 'Federico M.', stars: 5, text: 'El ritual de barba es otro nivel. Toalla caliente, navaja y cero apuro. Vuelvo todos los meses.', place: 'Recoleta Alvear' },
    { name: 'Lucas G.', stars: 5, text: 'Reservé desde el celu en un minuto y me atendieron a horario. Ambiente de club, atención de primera.', place: 'San Telmo Histórico' },
    { name: 'Tomás R.', stars: 4, text: 'Muy buen corte y mucha onda. Llegué sin saber qué hacerme y me asesoraron perfecto.', place: 'Palermo Soho' },
  ],

  // ---------- Textos de la agenda de ejemplo (/admin) ----------
  demoClients: [
    'Martín Acosta', 'Juan Ignacio Pérez', 'Santiago Ferrari', 'Bruno Díaz', 'Gonzalo Molina',
    'Ezequiel Rojas', 'Matías Sosa', 'Julián Herrera', 'Diego Castro', 'Pablo Ríos',
    'Ramiro Vega', 'Alan Gutiérrez', 'Franco Medina', 'Sebastián Luna', 'Ignacio Paz',
  ],
};

export default config;

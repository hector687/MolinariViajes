// Paquetes publicados en la web oficial de Molinari Viajes.
// Criterio: se muestra la idea del viaje, los lugares, lo que incluye y la época de salida.
// No se publican el día por día, los horarios de vuelo, los hoteles, los precios ni las
// políticas de cancelación: eso lo pasa Héctor por WhatsApp cuando el cliente consulta.
// Fotos: imágenes de los destinos (sin pasajeros) tomadas de los programas de la agencia.
import costaOesteCover from '../assets/images/destinations/costa-oeste-eeuu.webp';
import costaOeste01 from '../assets/images/destinations/costa-oeste-eeuu/01.webp';
import costaOeste02 from '../assets/images/destinations/costa-oeste-eeuu/02.webp';
import costaOeste03 from '../assets/images/destinations/costa-oeste-eeuu/03.webp';
import costaOeste04 from '../assets/images/destinations/costa-oeste-eeuu/04.webp';
import adriaticoCover from '../assets/images/destinations/eslovenia-croacia-puglia.webp';
import adriatico01 from '../assets/images/destinations/eslovenia-croacia-puglia/01.webp';
import adriatico02 from '../assets/images/destinations/eslovenia-croacia-puglia/02.webp';
import adriatico03 from '../assets/images/destinations/eslovenia-croacia-puglia/03.webp';
import adriatico04 from '../assets/images/destinations/eslovenia-croacia-puglia/04.webp';
import adriatico05 from '../assets/images/destinations/eslovenia-croacia-puglia/05.webp';
import asiaCover from '../assets/images/destinations/vietnam-camboya-tailandia-dubai.webp';
import asia01 from '../assets/images/destinations/vietnam-camboya-tailandia-dubai/01.webp';
import asia02 from '../assets/images/destinations/vietnam-camboya-tailandia-dubai/02.webp';
import asia03 from '../assets/images/destinations/vietnam-camboya-tailandia-dubai/03.webp';
import asia04 from '../assets/images/destinations/vietnam-camboya-tailandia-dubai/04.webp';
import asia05 from '../assets/images/destinations/vietnam-camboya-tailandia-dubai/05.webp';

function gallery(photos) {
  return photos.map(([src, alt]) => ({ src, alt }));
}

const consultaFaq = {
  question: '¿Dónde consulto el valor, las fechas y las formas de pago?',
  answer:
    'Escribile a Héctor por WhatsApp o pasá por la oficina de Belgrano 461, en Trelew. Te pasa el programa completo, el valor actualizado y las formas de pago.',
};

const packages = [
  {
    id: 'eslovenia-croacia-puglia',
    slug: 'eslovenia-croacia-puglia',
    title: 'Eslovenia, Croacia y la Puglia',
    shortDescription:
      'Veinte días por el Adriático, de Roma a Dubrovnik y de vuelta por el sur de Italia: lagos, ciudades amuralladas, los trulli de Alberobello y Matera. Salida acompañada desde Trelew.',
    description:
      'Un viaje que da la vuelta completa al mar Adriático. Arrancamos en Roma, subimos en tren de alta velocidad hasta Trieste y cruzamos a Eslovenia para conocer la Gruta de Postumia y Liubliana. En Croacia recorremos Zagreb, los lagos y cascadas de Plitvice, Split y Dubrovnik, la perla amurallada. De ahí cruzamos en ferry, de noche, hasta Bari, y nos tomamos el tiempo de recorrer la Puglia: Lecce, Otranto, los trulli de Alberobello, las casas en la roca de Matera y unos días de descanso frente al mar. Terminamos en Roma. Viajamos acompañados desde Trelew, de principio a fin.',
    image: adriaticoCover,
    imageAlt: 'Una pequeña playa entre acantilados blancos y casas de piedra en Polignano a Mare, frente al mar turquesa.',
    gallery: gallery([
      [adriatico01, 'Calle de trulli, las casitas blancas de techo cónico de Alberobello, con flores en las puertas.'],
      [adriatico02, 'Un lago de agua turquesa rodeado de montañas cubiertas de bosque.'],
      [adriatico03, 'El paseo marítimo de Bari con barcos de pescadores azules y el teatro Margherita.'],
      [adriatico04, 'Trulli de Alberobello al atardecer, con buganvilias en flor.'],
      [adriatico05, 'Matera al atardecer, con sus casas de piedra sobre la quebrada.'],
    ]),
    destinations: [
      'Roma',
      'Trieste',
      'Gruta de Postumia',
      'Liubliana',
      'Zagreb',
      'Lagos de Plitvice',
      'Split',
      'Dubrovnik',
      'Bari',
      'Lecce',
      'Otranto',
      'Alberobello',
      'Matera',
    ],
    departureDate: 'Mayo',
    departureSummary: 'Mayo',
    duration: '20 días',
    modality: 'Salida acompañada',
    accompanied: true,
    featured: true,
    status: 'disponible',
    itineraryHeading: 'El recorrido',
    itineraryUnit: 'Etapa',
    itinerary: [
      {
        day: 1,
        title: 'Salida desde Trelew',
        description: 'Salimos todos juntos desde Trelew, con conexión en Buenos Aires, rumbo a Roma.',
      },
      {
        day: 2,
        title: 'Roma, Trieste y Eslovenia',
        description:
          'Tren de alta velocidad hasta Trieste, la Gruta de Postumia y su trencito subterráneo, y el casco antiguo de Liubliana.',
      },
      {
        day: 3,
        title: 'Zagreb y los Lagos de Plitvice',
        description:
          'La capital croata y uno de los parques naturales más lindos de Europa: lagos turquesa unidos por cascadas.',
      },
      {
        day: 4,
        title: 'La costa dálmata',
        description:
          'Split y el Palacio de Diocleciano, y Dubrovnik, la ciudad amurallada frente al Adriático.',
      },
      {
        day: 5,
        title: 'Ferry nocturno a Italia',
        description: 'Cruzamos el Adriático de noche, en camarote, de Dubrovnik a Bari.',
      },
      {
        day: 6,
        title: 'La Puglia',
        description:
          'Lecce y su barroco, Otranto, los trulli de Alberobello, las casas en la roca de Matera y unos días de descanso frente al mar.',
      },
      {
        day: 7,
        title: 'Roma y regreso',
        description: 'Última parada en Roma, con el Vaticano y el Coliseo, antes de volver a casa.',
      },
    ],
    included: [
      'Vuelos desde Trelew a Roma, ida y vuelta (vía Buenos Aires).',
      '17 noches en hoteles de categoría 3* superior y 4*, con desayuno diario.',
      'Las cenas indicadas en el programa.',
      'Bus de turismo con ventanas panorámicas y butacas reclinables.',
      'Tren Roma–Trieste y ferry Dubrovnik–Bari en camarote.',
      'Visitas con guías locales de habla hispana.',
      'Traslados y tasas hoteleras.',
      'Asistencia al viajero.',
      'Acompañamiento desde Trelew durante todo el viaje.',
    ],
    excluded: ['Propinas.', 'Bebidas.', 'Alojamiento en Buenos Aires.', 'Gastos personales.'],
    importantInfo:
      'El programa completo, los hoteles, el valor y las formas de pago te los pasa Héctor por WhatsApp o en la oficina.',
    faq: [
      {
        question: '¿El viaje sale desde Trelew?',
        answer:
          'Sí. El grupo sale desde Trelew con los vuelos incluidos, y viajamos acompañados durante todo el recorrido, ida y vuelta.',
      },
      {
        question: '¿Es un viaje muy cansador?',
        answer:
          'Los traslados largos se hacen en bus de turismo, en tren y en ferry con camarote, y al final hay unos días de descanso frente al mar en la Puglia. Si tenés dudas sobre tu caso, consultanos.',
      },
      {
        question: '¿Qué documentación necesito?',
        answer:
          'Pasaporte vigente. Con pasaporte argentino no hace falta visa para Italia, Eslovenia ni Croacia en viajes de turismo. Te asesoramos antes de viajar.',
      },
      consultaFaq,
    ],
    isDemo: false,
  },
  {
    id: 'costa-oeste-eeuu',
    slug: 'costa-oeste-eeuu',
    title: 'Costa Oeste de Estados Unidos',
    shortDescription:
      'Dieciocho días de ruta por el oeste americano: Los Ángeles, el Gran Cañón, la Ruta 66, Las Vegas, Yosemite, San Francisco y la costa del Pacífico, con cierre en Miami Beach.',
    description:
      'El clásico viaje por el oeste de Estados Unidos, con todo organizado. Desde Los Ángeles vamos al Gran Cañón del Colorado, pasando por tramos de la histórica Ruta 66, y seguimos a Las Vegas, pasando cerca de la represa Hoover. Cruzamos el desierto de Nevada hacia las montañas de California y el Parque Nacional Yosemite. Después, San Francisco y el Golden Gate, y la ruta por la costa del Pacífico: Monterey, la 17 Mile Drive, Carmel y Santa Bárbara. Volvemos a Los Ángeles para conocer Hollywood, Beverly Hills, Santa Mónica y Venice, y cerramos con unos días de playa en Miami Beach.',
    image: costaOesteCover,
    imageAlt: 'El puente Golden Gate de San Francisco sobre la bahía, con la ciudad al fondo.',
    gallery: gallery([
      [costaOeste01, 'El cartel de Hollywood sobre las colinas verdes de Los Ángeles.'],
      [costaOeste02, 'Los clásicos tranvías de San Francisco en una calle empinada.'],
      [costaOeste03, 'Vista nocturna del Strip de Las Vegas, con sus hoteles iluminados.'],
      [costaOeste04, 'Un sendero que atraviesa el tronco de una secuoya gigante.'],
    ]),
    destinations: [
      'Los Ángeles',
      'Gran Cañón',
      'Ruta 66',
      'Las Vegas',
      'Mammoth Lakes',
      'Yosemite',
      'San Francisco',
      'Monterey',
      'Carmel',
      'Santa Bárbara',
      'Miami Beach',
    ],
    departureDate: 'Fines de agosto',
    departureSummary: 'Fines de agosto',
    duration: '18 días',
    modality: 'Circuito con excursiones',
    accompanied: false,
    featured: true,
    status: 'disponible',
    itineraryHeading: 'El recorrido',
    itineraryUnit: 'Etapa',
    itinerary: [
      {
        day: 1,
        title: 'Los Ángeles',
        description: 'Llegada a la ciudad del cine, punto de partida del recorrido.',
      },
      {
        day: 2,
        title: 'Gran Cañón y Ruta 66',
        description:
          'El borde sur del Gran Cañón del Colorado y una parada en Seligman, uno de los pueblos de la antigua Ruta 66.',
      },
      {
        day: 3,
        title: 'Las Vegas',
        description:
          'Llegamos pasando cerca de la represa Hoover. Recorrido panorámico con el Caesars Palace, el famoso cartel de bienvenida, el Strip y el show de luces de la calle Fremont.',
      },
      {
        day: 4,
        title: 'Mammoth Lakes y Yosemite',
        description:
          'El desierto de Nevada, una noche en Mammoth Lakes o en Oakhurst según la época del año, y la naturaleza del Parque Nacional Yosemite.',
      },
      {
        day: 5,
        title: 'San Francisco',
        description:
          'Twin Peaks, el Golden Gate Park, el puente Golden Gate, el barrio de Fisherman’s Wharf y Sausalito, al otro lado de la bahía.',
      },
      {
        day: 6,
        title: 'La costa del Pacífico',
        description:
          'Monterey, la 17 Mile Drive entre Pebble Beach y Pacific Grove, el pueblo de Carmel y la misión de Santa Bárbara.',
      },
      {
        day: 7,
        title: 'Hollywood y las playas de Los Ángeles',
        description:
          'Beverly Hills, Rodeo Drive, el Paseo de la Fama, el teatro de los Oscar y el Teatro Chino. Y las playas: Santa Mónica, donde termina la Ruta 66, Venice y sus canales, y Marina del Rey.',
      },
      {
        day: 8,
        title: 'Miami Beach',
        description: 'Cierre con unos días de playa frente al mar, en pleno barrio Art Déco.',
      },
    ],
    included: [
      'Vuelos internacionales con una valija de 23 kg por persona.',
      'Hoteles de categoría turista superior y primera.',
      'Desayuno en casi todo el recorrido.',
      'Traslados desde y hacia los aeropuertos.',
      'Excursiones del programa en servicio regular.',
      'Cuatro noches en Miami Beach.',
    ],
    excluded: ['Comidas no indicadas en el programa.', 'Gastos personales.'],
    importantInfo:
      'Para este viaje se necesita visa de Estados Unidos y pasaporte con vigencia de al menos 8 meses desde la salida. Si no tenés la visa, te ayudamos con el trámite.',
    faq: [
      {
        question: '¿Necesito visa?',
        answer:
          'Sí, hace falta la visa de turista de Estados Unidos y el pasaporte con al menos 8 meses de vigencia desde la fecha de salida. Si no la tenés, te ayudamos con el trámite.',
      },
      {
        question: '¿Tengo que manejar?',
        answer:
          'No. Todo el recorrido se hace en excursiones organizadas, con traslados incluidos. Vos solo disfrutás del paisaje.',
      },
      consultaFaq,
    ],
    isDemo: false,
  },
  {
    id: 'vietnam-camboya-tailandia-dubai',
    slug: 'vietnam-camboya-tailandia-dubai',
    title: 'Vietnam, Camboya, Tailandia y Dubái',
    shortDescription:
      'Veinte días por el sudeste asiático: la Bahía de Halong en crucero, la Vietnam imperial, los templos de Angkor, Bangkok y el cierre en Dubái. Salida acompañada desde Argentina.',
    description:
      'Un viaje para los que quieren conocer otro mundo, con todo resuelto. Después de un día de descanso en Dubái, empezamos en Hanói, con su barrio antiguo recorrido en triciclo, y pasamos una noche navegando la Bahía de Halong en un crucero con camarote de lujo. Seguimos por Hue, la antigua capital imperial, Danang con el Puente de Oro sostenido por dos manos gigantes, y Hoi An, un antiguo puerto comercial de casas tradicionales. En Camboya visitamos los templos de Angkor y navegamos el lago Tonle Sap. En Tailandia, Bangkok: el Gran Palacio, los templos del Buda, una cena navegando el río, los famosos mercados flotante y del tren, y el barrio chino en tuk tuk. Cerramos en Dubái y Abu Dabi, con el Burj Khalifa, la Gran Mezquita, el Louvre de Abu Dabi y una cena en el desierto. Viajamos con un coordinador que sale desde Argentina con el grupo.',
    image: asiaCover,
    imageAlt: 'Las islas de piedra caliza cubiertas de verde en la Bahía de Halong, sobre el agua esmeralda.',
    gallery: gallery([
      [asia01, 'La pagoda roja de Tran Quoc, en un lago de Hanói, entre palmeras.'],
      [asia02, 'El templo de Angkor Wat, en Camboya, con sus torres de piedra.'],
      [asia03, 'El Puente de Oro de Danang, sostenido por dos enormes manos de piedra entre las montañas.'],
      [asia04, 'El Gran Palacio de Bangkok y sus techos dorados al atardecer.'],
      [asia05, 'Bangkok iluminada de noche, con sus rascacielos y avenidas.'],
    ]),
    destinations: [
      'Hanói',
      'Bahía de Halong',
      'Hue',
      'Danang',
      'Hoi An',
      'Siem Reap y Angkor',
      'Bangkok',
      'Dubái',
      'Abu Dabi',
    ],
    departureDate: 'Mediados de noviembre',
    departureSummary: 'Mediados de noviembre',
    duration: '20 días',
    modality: 'Salida acompañada',
    accompanied: true,
    featured: true,
    status: 'disponible',
    itineraryHeading: 'El recorrido',
    itineraryUnit: 'Etapa',
    itinerary: [
      {
        day: 1,
        title: 'Escala en Dubái',
        description: 'Un día entero de descanso en Dubái para cortar el viaje antes de seguir a Vietnam.',
      },
      {
        day: 2,
        title: 'Hanói',
        description:
          'La capital de Vietnam: el Mausoleo de Ho Chi Minh, la Pagoda de un solo Pilar, la pagoda de Tran Quoc, el Templo de la Literatura y el barrio antiguo recorrido en triciclo.',
      },
      {
        day: 3,
        title: 'Bahía de Halong',
        description:
          'Una noche a bordo de un crucero, con camarote de lujo, navegando entre miles de islas de piedra.',
      },
      {
        day: 4,
        title: 'Hue, Danang y Hoi An',
        description:
          'La Ciudadela Imperial y un paseo en barco por el Río de los Perfumes, la Colina de Ba Na con el Puente de Oro, la aldea agrícola de Tra Que y el casco antiguo de Hoi An con su Puente japonés.',
      },
      {
        day: 5,
        title: 'Camboya: Angkor',
        description:
          'Los templos de Angkor Thom, Ta Prohm y Angkor Wat, con el atardecer frente a Angkor Wat, y un paseo en barco por el lago Tonle Sap hasta una aldea flotante.',
      },
      {
        day: 6,
        title: 'Bangkok',
        description:
          'El Buda de Oro, el Buda Reclinado, el Gran Palacio y el Buda Esmeralda, una cena navegando el río Chao Phraya, los mercados flotante y del tren, y el barrio chino en tuk tuk.',
      },
      {
        day: 7,
        title: 'Dubái y Abu Dabi',
        description:
          'El Dubái antiguo y sus zocos, el Burj Khalifa y la Palmera, la Gran Mezquita y el Louvre de Abu Dabi, y una tarde de safari en 4x4 con cena en el desierto.',
      },
    ],
    included: [
      'Vuelos internacionales y los vuelos internos del recorrido, con una valija de 23 kg.',
      'Hoteles con desayuno, y las comidas indicadas en el programa.',
      'Una noche de crucero por la Bahía de Halong con almuerzo y cena.',
      'Traslados privados en cada destino.',
      'Visitas con guías locales de habla hispana y entradas a los lugares del programa.',
      'Asistencia al viajero.',
      'Coordinador acompañante desde Argentina.',
    ],
    excluded: [
      'Vuelos Trelew–Buenos Aires.',
      'Propinas, maleteros y bebidas.',
      'Excursiones opcionales.',
      'Gastos personales.',
    ],
    importantInfo:
      'Se necesita pasaporte con vigencia mayor a 6 meses desde la fecha de regreso. Para entrar a las mezquitas de Emiratos hay que llevar ropa larga y holgada; las mujeres, además, un pañuelo para cubrir el cabello. En el Gran Palacio de Bangkok también se pide pantalón largo y mangas que cubran el codo.',
    faq: [
      {
        question: '¿Viajo solo o acompañado?',
        answer:
          'Acompañado. El grupo viaja con un coordinador que sale desde Argentina, y en cada destino hay guías locales de habla hispana.',
      },
      {
        question: '¿Qué documentación necesito?',
        answer:
          'Pasaporte con más de 6 meses de vigencia desde la fecha de regreso. Te asesoramos con todos los requisitos de cada país antes de viajar.',
      },
      {
        question: '¿El vuelo desde Trelew está incluido?',
        answer:
          'El tramo Trelew–Buenos Aires no está incluido. Te lo cotizamos aparte, y si querés también una noche de hotel en Buenos Aires con traslados.',
      },
      consultaFaq,
    ],
    isDemo: false,
  },
];

// La home muestra los tres viajes, en este orden.
const featuredSlugs = ['eslovenia-croacia-puglia', 'costa-oeste-eeuu', 'vietnam-camboya-tailandia-dubai'];

// Orden del catálogo (/paquetes).
const ownSlugs = ['eslovenia-croacia-puglia', 'costa-oeste-eeuu', 'vietnam-camboya-tailandia-dubai'];
const published = ownSlugs.map((slug) => packages.find((item) => item.slug === slug)).filter(Boolean);

export function getAllPackages() {
  return published;
}

export function getFeaturedPackages() {
  return featuredSlugs
    .map((slug) => packages.find((item) => item.slug === slug))
    .filter(Boolean)
    .slice(0, 3);
}

export function getPackageBySlug(slug) {
  return published.find((item) => item.slug === slug) ?? null;
}

export function getRelatedPackages(slug) {
  return published.filter((item) => item.slug !== slug);
}

// La ficha "proximamente" sigue con placeholder: no hay destino ni fotos confirmadas.
import placeholder from '../assets/images/destinations/placeholder.jpg';
import europaClasicaCover from '../assets/images/destinations/europa-clasica.jpg';
import europaClasica01 from '../assets/images/destinations/europa-clasica/01.jpg';
import europaClasica02 from '../assets/images/destinations/europa-clasica/02.jpg';
import europaClasica03 from '../assets/images/destinations/europa-clasica/03.jpg';
import europaClasica04 from '../assets/images/destinations/europa-clasica/04.jpg';
import japonCover from '../assets/images/destinations/japon-nueva-york.jpg';
import japon01 from '../assets/images/destinations/japon-nueva-york/01.jpg';
import japon02 from '../assets/images/destinations/japon-nueva-york/02.jpg';
import japon03 from '../assets/images/destinations/japon-nueva-york/03.jpg';
import japon04 from '../assets/images/destinations/japon-nueva-york/04.jpg';
import egiptoCover from '../assets/images/destinations/egipto.jpg';
import egipto01 from '../assets/images/destinations/egipto/01.jpg';
import egipto02 from '../assets/images/destinations/egipto/02.jpg';
import europaCentralCover from '../assets/images/destinations/europa-central.jpg';
import europaCentral01 from '../assets/images/destinations/europa-central/01.jpg';
import europaCentral02 from '../assets/images/destinations/europa-central/02.jpg';
import europaCentral03 from '../assets/images/destinations/europa-central/03.jpg';
import franciaCover from '../assets/images/destinations/francia-bretana.jpg';
import francia01 from '../assets/images/destinations/francia-bretana/01.jpg';
import francia02 from '../assets/images/destinations/francia-bretana/02.jpg';
import francia03 from '../assets/images/destinations/francia-bretana/03.jpg';
import londresCover from '../assets/images/hero/hero-londres.jpg';
import flyerCartagena from '../assets/images/flyers/flyer-cartagena.jpeg';
import cartagenaCover from '../assets/images/destinations/cartagena.jpg';
import liverpoolCover from '../assets/images/mimosa/liverpool-albert-dock.jpg';
import flyerJapon from '../assets/images/flyers/flyer-japon.jpeg';
import flyerEuropa from '../assets/images/flyers/flyer-europa.jpeg';

function gallery(photos) {
  return photos.map(([src, alt]) => ({ src, alt }));
}

const packages = [
  {
    id: 'japon-nueva-york',
    slug: 'japon-nueva-york',
    title: 'Japón y Nueva York',
    shortDescription:
      'Veintiún días entre Nueva York y lo mejor de Japón: Tokio, el Monte Fuji, Kioto, Nara, Hiroshima y Miyajima, en tren bala y con acompañamiento de Molinari.',
    description:
      'Un viaje que une dos mundos. Empezamos y terminamos en Nueva York, y en el medio recorremos Japón con guías de habla hispana: Tokio y sus templos, el Monte Fuji, un hotel tradicional japonés, los torii de Kioto, los ciervos de Nara y la isla sagrada de Miyajima. Entre ciudades viajamos en tren bala y las valijas grandes van por separado, para que el recorrido sea más liviano. Salida grupal en marzo de 2027, acompañada por Héctor y Mónica.',
    image: japonCover,
    imageAlt: 'La torre de Tokio y el Empire State de Nueva York, iluminados al anochecer.',
    flyer: flyerJapon,
    flyerAlt:
      'Flyer del viaje a Japón y Nueva York, salida en marzo de 2027 con extensión a Nueva York.',
    gallery: gallery([
      [japon01, 'Torii rojos entre cerezos en flor, con visitantes recorriendo el sendero.'],
      [japon02, 'El Empire State y el skyline de Nueva York al atardecer.'],
      [japon03, 'La torre de Tokio iluminada, con el monte Fuji detrás.'],
      [japon04, 'Una pagoda, el monte Fuji y el Coliseo entre cerezos en flor.'],
    ]),
    destinations: ['Nueva York', 'Tokio', 'Hakone', 'Kioto', 'Nara', 'Hiroshima', 'Miyajima'],
    departureDate: 'Marzo 2027',
    duration: '21 días',
    modality: 'Salida acompañada',
    accompanied: true,
    featured: true,
    status: 'disponible',
    // Resumen por etapas: el itinerario día por día lo pasa la agencia cuando la contactan.
    itineraryHeading: 'El recorrido',
    itineraryUnit: 'Etapa',
    itinerary: [
      {
        day: 1,
        title: 'Salida desde Argentina',
        description:
          'Salida grupal desde Buenos Aires, con la opción de sumar el tramo desde Trelew.',
      },
      {
        day: 2,
        title: 'Nueva York',
        description:
          'Primera parada en la Gran Manzana, alojados a metros de Times Square y a pocas cuadras de Central Park.',
      },
      {
        day: 3,
        title: 'Tokio',
        description:
          'Templos, barrios tradicionales y modernos, y el museo de arte digital teamLab Borderless, donde las paredes reaccionan a tu presencia.',
      },
      {
        day: 4,
        title: 'Hakone y el Monte Fuji',
        description:
          'Navegación por el Lago Ashi con el Fuji de fondo y noches en un hotel tradicional japonés.',
      },
      {
        day: 5,
        title: 'Kioto y Nara',
        description:
          'Los miles de torii rojos de Fushimi Inari, el bosque de bambú, el Pabellón Dorado, el barrio de las geishas y los ciervos de Nara.',
      },
      {
        day: 6,
        title: 'Hiroshima y Miyajima',
        description: 'La isla sagrada y su torii que parece flotar sobre el mar, y el Parque de la Paz.',
      },
      {
        day: 7,
        title: 'Regreso por Nueva York',
        description:
          'Recorrido guiado por Manhattan con visita a la Estatua de la Libertad, y tiempo libre para museos, compras o Broadway.',
      },
    ],
    included: [
      'Pasajes aéreos internacionales.',
      'Hoteles con desayuno diario.',
      'En Japón, almuerzos y cenas según el programa.',
      'Excursiones con guías de habla hispana.',
      'Tren bala entre ciudades de Japón.',
      'Traslado de las valijas grandes dentro de Japón.',
      'Acompañamiento de Héctor y Mónica durante todo el viaje.',
    ],
    excluded: ['Comidas no indicadas en el programa.', 'Gastos personales.'],
    importantInfo:
      'El itinerario completo día por día, los hoteles, el valor y las formas de pago te los pasamos por WhatsApp o en la oficina.',
    faq: [
      {
        question: '¿Cuándo sale el grupo?',
        answer:
          'En marzo de 2027, con salida grupal desde Buenos Aires y la opción de sumar el tramo desde Trelew. Escribinos y te pasamos las fechas exactas.',
      },
      {
        question: '¿Qué documentación necesito?',
        answer:
          'Pasaporte vigente y visa de Estados Unidos. Para Japón, con pasaporte argentino no hace falta visa en viajes de turismo. Te asesoramos con todo antes de viajar.',
      },
      {
        question: '¿Tengo que cargar las valijas en cada traslado?',
        answer:
          'No. En Japón las valijas grandes viajan por separado entre ciudades, y en los tramos cortos alcanza con un bolso de mano. Así los viajes en tren bala son mucho más cómodos.',
      },
      {
        question: '¿Dónde consulto el valor y las formas de pago?',
        answer: 'Escribinos por WhatsApp o pasá por la oficina y te pasamos el valor, las formas de pago y el itinerario completo.',
      },
    ],
    isDemo: false,
  },
  {
    id: 'europa-central',
    slug: 'europa-central',
    title: 'Europa Central',
    shortDescription:
      'Madrid, Berlín, Dresde, Praga, Viena y Salzburgo, con cierre en Venecia y Roma: un recorrido por Europa en septiembre de 2027.',
    description:
      'Un recorrido por Madrid, Berlín, Dresde, Praga, Viena y Salzburgo, con cierre en Venecia y Roma. Salida en septiembre de 2027, en grupos cerrados de la empresa. Molinari te asesora en cada paso para que lo disfrutes sin preocupaciones.',
    image: europaCentralCover,
    imageAlt: 'El Coliseo de Roma al atardecer, entre cipreses.',
    flyer: flyerEuropa,
    flyerAlt: 'Flyer del viaje a Europa Central, salida en septiembre de 2027.',
    gallery: gallery([
      [europaCentral01, 'El Coliseo de Roma al atardecer, entre cipreses.'],
      [europaCentral02, 'La torre Eiffel al atardecer, junto al Sena y un puente de París.'],
      [europaCentral03, 'Una góndola frente a la basílica de Santa Maria della Salute, en Venecia.'],
    ]),
    destinations: ['Madrid', 'Berlín', 'Dresde', 'Praga', 'Viena', 'Salzburgo', 'Venecia', 'Roma'],
    departureDate: 'Septiembre 2027',
    duration: 'A confirmar',
    modality: 'Salida acompañada',
    accompanied: true,
    featured: false,
    status: 'disponible',
    itinerary: [],
    included: [
      'Aéreo.',
      'Hoteles céntricos en cada ciudad.',
      'Desayunos y cenas.',
      'Acompañamiento.',
      'Asistencia.',
    ],
    excluded: [],
    importantInfo:
      'Salida en septiembre de 2027. Grupos cerrados de la empresa. Consultanos por disponibilidad.',
    faq: [
      {
        question: '¿Es una salida acompañada?',
        answer:
          'Sí. Incluye acompañamiento y es un grupo cerrado de la empresa. Consultanos por disponibilidad.',
      },
      {
        question: '¿Qué ciudades recorre?',
        answer:
          'Madrid, Berlín, Dresde, Praga, Viena, Salzburgo, Venecia y Roma.',
      },
      {
        question: '¿Dónde consulto el valor y la forma de pago?',
        answer:
          'Escribinos por WhatsApp y te pasamos los valores y las formas de pago.',
      },
    ],
    isDemo: true,
  },
  {
    id: 'cartagena',
    slug: 'cartagena',
    title: 'Cartagena de Indias',
    shortDescription:
      'Siete noches all inclusive en el Hotel Cartagena Plaza: una escapada al Caribe con el respaldo y la atención de Molinari Viajes.',
    description:
      'Cartagena de Indias, con siete noches all inclusive en el Hotel Cartagena Plaza. Una escapada al Caribe con el respaldo y la atención de Molinari Viajes.',
    // Portada provisoria: recorte del flyer oficial. Reemplazar por una foto de Cartagena cuando la haya.
    image: cartagenaCover,
    imageAlt: 'La muralla de Cartagena de Indias y la Torre del Reloj frente al mar Caribe, entre palmeras.',
    flyer: flyerCartagena,
    flyerAlt:
      'Flyer del viaje a Cartagena, 7 noches all inclusive, salidas enero y febrero 2027.',
    gallery: [],
    destinations: ['Cartagena de Indias'],
    departureDate: '22/01, 26/01 y 05/02/2027',
    // Texto corto para la tarjeta de la home (la fecha exacta la pasa la agencia).
    departureSummary: 'Enero y febrero 2027',
    duration: '7 noches',
    modality: 'A confirmar',
    accompanied: false,
    featured: false,
    status: 'disponible',
    departures: [
      { city: 'Córdoba', date: '05/02/2027', price: 'USD 1.520' },
      { city: 'Buenos Aires', date: '26/01/2027', price: 'USD 1.690' },
      { city: 'Mendoza', date: '22/01/2027', price: 'USD 1.570' },
    ],
    itinerary: [],
    included: ['Aéreo.', 'Hotel Cartagena Plaza.', 'All inclusive.', 'Traslados.', 'Asistencia.'],
    excluded: [],
    importantInfo: 'Precios por persona. Consultanos por disponibilidad.',
    faq: [],
    isDemo: false,
  },
  {
    id: 'tras-la-huella-de-la-mimosa',
    slug: 'tras-la-huella-de-la-mimosa',
    title: 'Tras la huella de la Mimosa',
    shortDescription:
      'Escocia, Inglaterra y Gales en un viaje pensado para la comunidad galesa del Chubut: del puerto de donde zarpó la Mimosa a los pueblos de los primeros colonos.',
    description:
      'Este no es un recorrido de castillos: es un viaje de regreso. Al puerto de Liverpool de donde zarpó la Mimosa en 1865, a los pueblos de donde salieron los primeros colonos, a Bala, donde Michael D. Jones soñó una Gales al otro lado del océano, a Caernarfon, ciudad natal de Lewis Jones, y a las tierras que le dieron nombre a Puerto Madryn. Escocia e Inglaterra enmarcan el viaje; Gales, de norte a sur, es el corazón.',
    // Foto provisoria: reemplazar por una de Gales (por ejemplo, el castillo de Caernarfon).
    image: liverpoolCover,
    imageAlt: 'Los muelles de Liverpool sobre el río Mersey, de donde zarpó la Mimosa en 1865.',
    gallery: [],
    destinations: [
      'Edimburgo',
      'Tierras Altas',
      'Inverness',
      'Glasgow',
      'Liverpool',
      'Caernarfon',
      'Aberystwyth',
      'Cardiff',
      'Stonehenge',
      'Londres',
    ],
    departureDate: 'A confirmar',
    duration: '18 días',
    modality: 'Grupo con guía de habla hispana',
    accompanied: false,
    featured: false,
    status: 'proximamente',
    story: [
      {
        place: 'Liverpool',
        text: 'El punto de partida de toda la historia. De su puerto zarpó la Mimosa el 28 de mayo de 1865, y ahí vivían los organizadores de la emigración, entre ellos Lewis Jones. El grupo tendrá un momento de homenaje propio frente al Mersey.',
      },
      {
        place: 'Bala',
        text: 'El pueblo de Michael D. Jones, el pastor que imaginó una pequeña Gales más allá de Gales. Sin su idea, la colonia del Chubut no habría existido.',
      },
      {
        place: 'Caernarfon y la península de Llŷn',
        text: 'La ciudad natal de Lewis Jones, fundador de Trelew, y las tierras de Love Jones-Parry, que le dio nombre a Puerto Madryn. En Nant Gwrtheyrn se enseña y se cuida la lengua galesa.',
      },
      {
        place: 'Aberystwyth',
        text: 'En la Biblioteca Nacional de Gales está la memoria escrita de la colonia: Y Drafod, cartas, fotografías y libros impresos en el Chubut. Varias familias pueden encontrar ahí rastros de los suyos.',
      },
      {
        place: 'Aberdare y Mountain Ash',
        text: 'Los dos pueblos del valle del Cynon que más pasajeros aportaron a la Mimosa. Muy cerca, la mina Big Pit muestra el trabajo que muchos de ellos dejaron atrás.',
      },
      {
        place: 'Cardiff',
        text: 'El museo St Fagans reconstruye la Gales del siglo XIX, la misma que los colonos recrearon en el valle del Chubut con sus capillas y sus chacras.',
      },
    ],
    itineraryHeading: 'El recorrido',
    itineraryUnit: 'Etapa',
    itinerary: [
      {
        day: 1,
        title: 'Escocia',
        description:
          'Edimburgo y su castillo, las Tierras Altas, el Lago Ness, el valle de Glencoe y Glasgow.',
      },
      {
        day: 2,
        title: 'El Distrito de los Lagos',
        description: 'Navegación por el lago más grande de Inglaterra, rumbo a Liverpool.',
      },
      {
        day: 3,
        title: 'Liverpool, el puerto de la Mimosa',
        description:
          'Uno de los días centrales del viaje, con un momento de homenaje del grupo frente al Mersey.',
      },
      {
        day: 4,
        title: 'Gales del norte',
        description:
          'Bala, Caernarfon, la península de Llŷn y las montañas de Eryri: el corazón de la historia de la colonia.',
      },
      {
        day: 5,
        title: 'Aberystwyth',
        description: 'La Biblioteca Nacional de Gales, que guarda la memoria escrita de la colonia del Chubut.',
      },
      {
        day: 6,
        title: 'Gales del sur',
        description: 'Los valles mineros de donde salieron muchos colonos, y Cardiff.',
      },
      {
        day: 7,
        title: 'Stonehenge y Londres',
        description: 'El círculo de piedras de Stonehenge y cierre del viaje en Londres.',
      },
    ],
    included: [
      'Aéreo internacional.',
      'Hoteles con desayuno diario.',
      'Bus privado durante todo el recorrido.',
      'Guía acompañante de habla hispana.',
      'Visitas y entradas del recorrido.',
    ],
    excluded: ['Comidas no indicadas en el programa.', 'Gastos personales.'],
    importantInfo:
      'Recorrido en preparación: las fechas, el valor y el itinerario día por día te los pasamos por WhatsApp o en la oficina apenas estén confirmados.',
    faq: [
      {
        question: '¿Cuándo sale y cuánto cuesta?',
        answer:
          'Estamos terminando de armar el recorrido. Escribinos por WhatsApp y te avisamos apenas estén confirmadas las fechas y el valor.',
      },
      {
        question: '¿Por qué es un viaje especial para el Chubut?',
        answer:
          'Cada parada en Gales y en Liverpool está elegida por su vínculo con la colonia galesa: el puerto de la Mimosa, el pueblo de Michael D. Jones, la ciudad de Lewis Jones, las tierras de Madryn y el archivo de la colonia en la Biblioteca Nacional de Gales.',
      },
      {
        question: '¿Qué documentación necesito?',
        answer:
          'Pasaporte vigente y la autorización electrónica de viaje (ETA) del Reino Unido, que se tramita online antes de viajar. Te recomendamos verificar los requisitos vigentes al momento de reservar.',
      },
    ],
    isDemo: false,
  },
  {
    id: 'europa-clasica',
    slug: 'europa-clasica',
    title: 'Europa Clásica',
    shortDescription:
      'Recorré París, Roma, Viena, Praga y Budapest en un viaje en grupo, con la coordinación de Molinari de principio a fin.',
    description:
      'Un recorrido por algunas de las capitales más lindas de Europa: los bulevares de París, la historia viva de Roma, los palacios de Viena, el casco antiguo de Praga y el Danubio a su paso por Budapest. Viajás en grupo y con la coordinación de Molinari, para disfrutar cada ciudad sin ocuparte de la organización.',
    image: europaClasicaCover,
    imageAlt: 'La torre Eiffel al atardecer, junto al Sena y un puente de París.',
    gallery: gallery([
      [europaClasica01, 'La torre Eiffel al atardecer, junto al Sena y un puente de París.'],
      [europaClasica02, 'Una góndola frente a la basílica de Santa Maria della Salute, en Venecia.'],
      [europaClasica03, 'Un grupo de viajeros de espaldas, mirando el Coliseo de Roma.'],
      [europaClasica04, 'El Gran Canal de Venecia y la basílica de Santa Maria della Salute.'],
    ]),
    destinations: ['París', 'Roma', 'Viena', 'Praga', 'Budapest'],
    departureDate: 'A confirmar',
    duration: 'A confirmar',
    modality: 'Salida acompañada',
    accompanied: true,
    featured: true,
    status: 'disponible',
    itinerary: [
      {
        day: 1,
        title: 'Llegada a París',
        description:
          'Encuentro con el grupo y primer paseo por la ciudad.',
      },
      {
        day: 2,
        title: 'París',
        description:
          'Tiempo para recorrer el centro, los museos y los barrios de la ciudad.',
      },
      {
        day: 3,
        title: 'Roma',
        description:
          'Traslado y paseo por el centro histórico.',
      },
      {
        day: 4,
        title: 'Viena',
        description:
          'Un día para conocer el centro y algunos de sus palacios.',
      },
      {
        day: 5,
        title: 'Praga',
        description:
          'Recorrido por la ciudad vieja y sus miradores.',
      },
      {
        day: 6,
        title: 'Budapest',
        description:
          'Cierre del viaje, con tiempo libre antes del regreso.',
      },
    ],
    included: [
      'Acompañamiento de un coordinador durante el viaje.',
      'Alojamiento según el programa que se confirme.',
      'Traslados previstos entre las ciudades del recorrido.',
      'Desayunos.',
    ],
    excluded: [
      'Vuelos, salvo que el programa confirmado los incluya.',
      'Comidas no detalladas en el programa.',
      'Gastos personales.',
      'Todo lo que no esté escrito en el programa confirmado.',
    ],
    importantInfo:
      'Fechas, documentación, horarios y servicios se confirman con Molinari antes de reservar. Los valores y las formas de pago se consultan directamente con la agencia.',
    faq: [
      {
        question: '¿Cuáles son las próximas fechas?',
        answer:
          'La agencia comunica las fechas de salida cuando el programa está cerrado. Escribinos por WhatsApp y te avisamos.',
      },
      {
        question: '¿El itinerario es el programa final?',
        answer:
          'El recorrido muestra el espíritu del viaje. El programa día por día se confirma con la agencia antes de reservar.',
      },
      {
        question: '¿Dónde consulto el valor y la forma de pago?',
        answer:
          'Escribinos por WhatsApp y te pasamos los valores y las formas de pago.',
      },
    ],
    isDemo: true,
  },
  {
    id: 'egipto',
    slug: 'egipto',
    title: 'Egipto',
    shortDescription:
      'Las pirámides, los templos de Luxor y Asuán y la navegación por el Nilo, en un viaje en grupo coordinado por Molinari.',
    description:
      'El Egipto de siempre en un solo viaje: El Cairo y sus pirámides, los templos de Luxor y Asuán y un tramo navegando el Nilo. Viajás en grupo y con la coordinación de Molinari, para recorrer cada lugar con tranquilidad.',
    image: egiptoCover,
    imageAlt: 'Las pirámides de Guiza con camellos en el desierto.',
    gallery: gallery([
      [egipto01, 'Las pirámides de Guiza con camellos en primer plano.'],
      [egipto02, 'Las pirámides de Guiza en el desierto, bajo un cielo despejado.'],
    ]),
    destinations: ['El Cairo', 'Luxor', 'Asuán', 'Crucero por el Nilo'],
    departureDate: 'A confirmar',
    duration: 'A confirmar',
    modality: 'Salida acompañada',
    accompanied: true,
    featured: true,
    status: 'disponible',
    itinerary: [
      {
        day: 1,
        title: 'Llegada a El Cairo',
        description:
          'Llegada y encuentro con el grupo.',
      },
      {
        day: 2,
        title: 'El Cairo',
        description:
          'Visita a las pirámides y al museo de la ciudad.',
      },
      {
        day: 3,
        title: 'Luxor',
        description:
          'Traslado y visita a los templos de la zona.',
      },
      {
        day: 4,
        title: 'Crucero por el Nilo',
        description:
          'Navegación entre los templos de la ribera.',
      },
      {
        day: 5,
        title: 'Asuán',
        description:
          'Un día en la ciudad y sus alrededores.',
      },
      {
        day: 6,
        title: 'Regreso',
        description:
          'Cierre del viaje y regreso.',
      },
    ],
    included: [
      'Acompañamiento de un coordinador durante el viaje.',
      'Alojamiento según el programa que se confirme.',
      'Tramo en crucero por el Nilo, si queda incluido en el programa final.',
      'Desayunos.',
    ],
    excluded: [
      'Vuelos, salvo que el programa confirmado los incluya.',
      'Comidas no detalladas en el programa.',
      'Gastos personales.',
      'Todo lo que no esté escrito en el programa confirmado.',
    ],
    importantInfo:
      'Fechas, documentación, horarios y servicios se confirman con Molinari antes de reservar. Los valores y las formas de pago se consultan directamente con la agencia.',
    faq: [
      {
        question: '¿Cuáles son las próximas fechas?',
        answer:
          'La agencia comunica las fechas de salida cuando el programa está cerrado. Escribinos por WhatsApp y te avisamos.',
      },
      {
        question: '¿El crucero por el Nilo ya está incluido?',
        answer:
          'Forma parte del recorrido propuesto y se confirma junto con el resto del programa.',
      },
      {
        question: '¿Dónde consulto el valor y la forma de pago?',
        answer:
          'Escribinos por WhatsApp y te pasamos los valores y las formas de pago.',
      },
    ],
    isDemo: true,
  },
  {
    id: 'francia-bretana',
    slug: 'francia-bretana',
    title: 'Francia y Bretaña',
    shortDescription:
      'De París al Mont Saint-Michel, Saint-Malo y Avallon: la Francia de los grandes íconos y de los pueblos con encanto.',
    description:
      'Un viaje que combina la elegancia de París con la Francia más pintoresca: la abadía del Mont Saint-Michel, las murallas de Saint-Malo frente al mar y los pueblos del interior, como Avallon. Molinari te asesora en cada paso para que lo disfrutes sin preocupaciones.',
    image: franciaCover,
    imageAlt: 'Mont Saint-Michel iluminado al anochecer, sobre el islote y la playa.',
    gallery: gallery([
      [francia01, 'Mont Saint-Michel iluminado al anochecer, sobre el islote y la playa.'],
      [francia02, 'El Gran Canal de Venecia y la basílica de Santa Maria della Salute.'],
      [francia03, 'Aurora boreal verde sobre montañas nevadas y un lago.'],
    ]),
    destinations: ['París', 'Mont Saint-Michel', 'Saint-Malo', 'Avallon'],
    departureDate: 'A confirmar',
    duration: 'A confirmar',
    modality: 'A confirmar',
    accompanied: false,
    featured: false,
    status: 'disponible',
    itinerary: [
      {
        day: 1,
        title: 'Llegada a París',
        description: 'Llegada y primer paseo por la ciudad.',
      },
      {
        day: 2,
        title: 'París',
        description: 'Tiempo para el centro y sus barrios.',
      },
      {
        day: 3,
        title: 'Mont Saint-Michel',
        description: 'Traslado y visita a la abadía y su entorno.',
      },
      {
        day: 4,
        title: 'Saint-Malo',
        description: 'Un día en la ciudad amurallada.',
      },
      {
        day: 5,
        title: 'Avallon',
        description: 'Escala en el interior de Francia.',
      },
      {
        day: 6,
        title: 'Cierre del recorrido',
        description:
          'Regreso. El punto de salida se confirma con el programa.',
      },
    ],
    included: [
      'Alojamiento según el programa que se confirme.',
      'Traslados previstos entre las ciudades del recorrido.',
      'Desayunos.',
    ],
    excluded: [
      'Vuelos, salvo que el programa confirmado los incluya.',
      'Comidas no detalladas en el programa.',
      'Gastos personales.',
      'Todo lo que no esté escrito en el programa confirmado.',
    ],
    importantInfo:
      'La modalidad del viaje, las fechas y los servicios se confirman con Molinari antes de reservar. Los valores y las formas de pago se consultan directamente con la agencia.',
    faq: [
      {
        question: '¿Es una salida acompañada?',
        answer:
          'La modalidad se confirma con la agencia. Escribinos por WhatsApp y te contamos cómo se organiza.',
      },
      {
        question: '¿El itinerario es el programa final?',
        answer:
          'El recorrido muestra el espíritu del viaje. El programa día por día se confirma con la agencia antes de reservar.',
      },
      {
        question: '¿Dónde consulto el valor y la forma de pago?',
        answer:
          'Escribinos por WhatsApp y te pasamos los valores y las formas de pago.',
      },
    ],
    isDemo: true,
  },
  {
    id: 'proximamente',
    slug: 'proximamente',
    title: 'Destino a confirmar',
    shortDescription:
      'Estamos preparando nuevas salidas. Escribinos y te avisamos apenas esté confirmado el próximo destino.',
    description:
      'Muy pronto se suman nuevos destinos. Escribinos y te avisamos apenas esté confirmada la próxima salida.',
    image: placeholder,
    imageAlt: 'Imagen ilustrativa para una próxima salida, todavía sin destino confirmado.',
    gallery: gallery([
      [placeholder, 'Imagen ilustrativa para una próxima salida, todavía sin destino confirmado.'],
    ]),
    destinations: [],
    departureDate: 'A confirmar',
    duration: 'A confirmar',
    modality: 'A confirmar',
    accompanied: false,
    featured: false,
    status: 'proximamente',
    itinerary: [],
    included: [],
    excluded: [],
    importantInfo:
      'El destino, las fechas y el programa se publican cuando Molinari los confirme.',
    faq: [],
    isDemo: true,
  },
];

// La home muestra los tres paquetes con flyer. El flag `featured` no cambia: el catálogo lo usa para ordenar.
const featuredSlugs = ['cartagena', 'japon-nueva-york', 'europa-central'];

// Viajes propios de Molinari, en el orden del catálogo. Los demás paquetes del archivo
// (ejemplos y tercerizados) no se publican hasta que la agencia los confirme.
const ownSlugs = ['japon-nueva-york', 'europa-central', 'cartagena', 'tras-la-huella-de-la-mimosa'];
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

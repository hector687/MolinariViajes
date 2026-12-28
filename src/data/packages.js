// Paquetes publicados en la web oficial de Molinari Viajes.
// Hay dos tipos (campo `trip`):
//   - 'vigente': próximas salidas que se venden ahora.
//   - 'realizado': viajes que Molinari ya hizo. Quedan en la web como experiencia, para que
//     la gente consulte si se pueden volver a armar. Su ficha usa textos en pasado.
// Para pasar un viaje de vigente a realizado, alcanza con cambiar `trip` y moverlo de lista
// al final de este archivo.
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
import britanicas01 from '../assets/images/destinations/escocia-inglaterra-irlanda/01.webp';
import britanicas02 from '../assets/images/destinations/escocia-inglaterra-irlanda/02.webp';
import britanicas03 from '../assets/images/destinations/escocia-inglaterra-irlanda/03.webp';
import japonCover from '../assets/images/destinations/japon-nueva-york.jpg';
import japon01 from '../assets/images/destinations/japon-nueva-york/01.jpg';
import japon02 from '../assets/images/destinations/japon-nueva-york/02.jpg';
import japon03 from '../assets/images/destinations/japon-nueva-york/03.jpg';
import japon04 from '../assets/images/destinations/japon-nueva-york/04.jpg';
import europaCover from '../assets/images/destinations/europa-central-2027.webp';
import europa01 from '../assets/images/destinations/europa-central-2027/01.webp';
import europa02 from '../assets/images/destinations/europa-central-2027/02.webp';
import europa03 from '../assets/images/destinations/europa-central-2027/03.webp';
import europa04 from '../assets/images/destinations/europa-central-2027/04.webp';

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
    trip: 'realizado',
    title: 'Eslovenia, Croacia y la Puglia',
    shortDescription:
      'Veinte días por el Adriático, de Roma a Dubrovnik y de vuelta por el sur de Italia: lagos, ciudades amuralladas, los trulli de Alberobello y Matera. Lo hicimos con salida acompañada desde Trelew.',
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
    trip: 'realizado',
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
    trip: 'realizado',
    title: 'Vietnam, Camboya, Tailandia y Dubái',
    shortDescription:
      'Veinte días por el sudeste asiático: la Bahía de Halong en crucero, la Vietnam imperial, los templos de Angkor, Bangkok y el cierre en Dubái. Lo hicimos con salida acompañada desde Argentina.',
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
  {
    id: 'escocia-inglaterra-irlanda',
    slug: 'escocia-inglaterra-irlanda',
    trip: 'vigente',
    title: 'Escocia, Inglaterra e Irlanda',
    seoTitle: 'Viaje a Escocia, Inglaterra e Irlanda 2027',
    shortDescription:
      'Londres, las Tierras Altas de Escocia, los paisajes costeros de Irlanda del Norte y del Sur y ciudades llenas de historia. Salida grupal acompañada en junio de 2027.',
    description:
      'Un viaje por las islas británicas en tres partes. En Escocia, montañas, valles y rutas donde el paisaje se lleva todas las miradas. En Inglaterra, Londres, una ciudad donde cada calle tiene algo para contar. Y en Irlanda, un recorrido por Irlanda del Norte y del Sur, entre historia, naturaleza y paisajes costeros. Salimos en grupo en junio de 2027 y viajamos acompañados de principio a fin.',
    image: britanicas01,
    imageAlt: 'El Castillo de Edimburgo sobre la roca, visto desde los jardines de Princes Street.',
    // TODO: sumar fotos de Irlanda (del Norte y del Sur) cuando las pase la agencia.
    gallery: gallery([
      [britanicas01, 'El Castillo de Edimburgo sobre la roca, visto desde los jardines de Princes Street.'],
      [britanicas02, 'La Ciudad Vieja de Edimburgo al atardecer, con el castillo y Arthur’s Seat al fondo.'],
      [britanicas03, 'El Parlamento y el Big Ben de Londres junto al Támesis, al atardecer.'],
    ]),
    destinations: ['Escocia', 'Tierras Altas', 'Inglaterra', 'Londres', 'Irlanda del Norte', 'Irlanda del Sur'],
    departureDate: 'Junio de 2027',
    departureSummary: 'Junio 2027',
    duration: 'A confirmar',
    modality: 'Salida grupal acompañada',
    accompanied: true,
    featured: true,
    status: 'disponible',
    itineraryHeading: 'Lo que vamos a recorrer',
    itineraryUnit: 'Destino',
    itinerary: [
      {
        day: 1,
        title: 'Escocia',
        description:
          'Las Tierras Altas: montañas, valles y rutas donde el paisaje se lleva todas las miradas, y ciudades llenas de historia.',
      },
      {
        day: 2,
        title: 'Inglaterra',
        description: 'Londres, una ciudad donde cada calle tiene algo para contar.',
      },
      {
        day: 3,
        title: 'Irlanda del Norte y del Sur',
        description: 'Un recorrido entre historia, naturaleza, acantilados y paisajes costeros.',
      },
    ],
    included: [],
    excluded: [],
    importantInfo:
      'Para entrar al Reino Unido (Escocia, Inglaterra e Irlanda del Norte) se necesita pasaporte vigente y la autorización electrónica de viaje (ETA), que se tramita online antes de viajar. El recorrido completo, la duración, el valor y las formas de pago te los pasa Héctor por WhatsApp o en la oficina.',
    faq: [
      {
        question: '¿Viajamos acompañados?',
        answer:
          'Sí. Es una salida grupal acompañada por Molinari Viajes, de principio a fin.',
      },
      {
        question: '¿Qué documentación necesito?',
        answer:
          'Pasaporte vigente y la ETA del Reino Unido, que se tramita online antes de viajar. Para Irlanda del Sur, con pasaporte argentino no hace falta visa en viajes de turismo. Te ayudamos con los trámites.',
      },
      consultaFaq,
    ],
    isDemo: false,
  },
  {
    id: 'japon-nueva-york',
    slug: 'japon-nueva-york',
    trip: 'vigente',
    title: 'Japón y Nueva York',
    // Título para Google y la pestaña (el de la página no cambia).
    seoTitle: 'Viaje grupal a Japón y Nueva York 2027',
    shortDescription:
      'Veintiún días entre Nueva York y lo mejor de Japón: Tokio, el Monte Fuji, Kioto, Nara, Hiroshima y Miyajima, en tren bala y con acompañamiento de Molinari.',
    description:
      'Un viaje que une dos mundos. Empezamos y terminamos en Nueva York, y en el medio recorremos Japón con guías de habla hispana: Tokio y sus templos, el Monte Fuji, un hotel tradicional japonés, los torii de Kioto, los ciervos de Nara y la isla sagrada de Miyajima. Entre ciudades viajamos en tren bala y las valijas grandes van por separado, para que el recorrido sea más liviano. Salida grupal en marzo de 2027, acompañada por Héctor y Mónica.',
    image: japonCover,
    imageAlt: 'Un gran torii rojo junto a la estatua de piedra de un zorro, en el santuario Fushimi Inari de Kioto.',
    gallery: gallery([
      [japon01, 'El sendero de torii rojos del santuario Fushimi Inari, en Kioto.'],
      [japon02, 'El cruce peatonal de Shibuya, en Tokio, visto desde arriba, entre carteles luminosos.'],
      [japon03, 'Los rascacielos de Manhattan reflejados en un lago de Central Park, en Nueva York.'],
      [japon04, 'El puente de Manhattan entre los edificios de ladrillo de Brooklyn, en Nueva York.'],
    ]),
    destinations: ['Nueva York', 'Tokio', 'Hakone', 'Kioto', 'Nara', 'Hiroshima', 'Miyajima'],
    departureDate: 'Marzo de 2027',
    departureSummary: 'Marzo 2027',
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
      'Hoteles de cuatro estrellas con desayuno diario.',
      'En Japón, almuerzos y cenas según el programa.',
      'Excursiones con guías de habla hispana.',
      'Tren bala entre ciudades de Japón.',
      'Traslado de las valijas grandes dentro de Japón.',
      'Asistencia al viajero Coris.',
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
      consultaFaq,
    ],
    isDemo: false,
  },
  {
    id: 'europa-central-2027',
    slug: 'europa-central-2027',
    trip: 'vigente',
    title: 'Europa Central',
    seoTitle: 'Viaje grupal a Europa Central 2027',
    shortDescription:
      'Berlín, Praga, Budapest y Viena, con final en Múnich. Viaje grupal acompañado en septiembre de 2027, con hoteles céntricos de cuatro estrellas, desayunos y cenas.',
    description:
      'Un recorrido por el corazón de Europa: Berlín, Praga, Budapest y Viena, con final en Múnich. Viajamos en un grupo cerrado de Molinari Viajes, con hoteles céntricos de cuatro estrellas, desayunos y cenas, y el acompañamiento personal de Héctor y Mónica de principio a fin. Salida en septiembre de 2027.',
    image: europaCover,
    imageAlt: 'La Catedral de Berlín, con sus cúpulas verdes, y la torre de televisión al fondo.',
    // TODO: sumar una foto de Múnich cuando la pase la agencia.
    gallery: gallery([
      [europa01, 'Los puentes de Praga sobre el río Moldava, con la ciudad al fondo.'],
      [europa02, 'La Plaza de la Ciudad Vieja de Praga vista desde lo alto, con sus techos rojos.'],
      [europa03, 'El Parlamento de Budapest iluminado de noche, reflejado en el Danubio.'],
      [europa04, 'El Palacio de Schönbrunn, en Viena, con sus jardines y el estanque.'],
    ]),
    destinations: ['Berlín', 'Praga', 'Budapest', 'Viena', 'Múnich'],
    departureDate: 'Septiembre de 2027',
    departureSummary: 'Septiembre 2027',
    duration: 'A confirmar',
    modality: 'Viaje grupal acompañado',
    accompanied: true,
    featured: true,
    status: 'disponible',
    itinerary: [],
    included: [
      'Pasajes aéreos.',
      'Hoteles céntricos de cuatro estrellas.',
      'Desayunos y cenas.',
      'Asistencia al viajero Coris.',
      'Acompañamiento personal de Héctor y Mónica durante todo el viaje.',
    ],
    excluded: [],
    importantInfo:
      'Es un grupo cerrado de Molinari Viajes. El programa completo, la duración, el valor y las formas de pago te los pasa Héctor por WhatsApp o en la oficina.',
    faq: [
      {
        question: '¿Viajamos acompañados?',
        answer:
          'Sí. Es un grupo cerrado de Molinari Viajes, con el acompañamiento personal de Héctor y Mónica durante todo el viaje.',
      },
      {
        question: '¿Qué documentación necesito?',
        answer:
          'Pasaporte vigente. Con pasaporte argentino no hace falta visa para Alemania, República Checa, Hungría ni Austria en viajes de turismo. La Unión Europea prevé sumar un permiso online (ETIAS): antes de salir te confirmamos si ya hace falta. Te asesoramos con los trámites antes de viajar.',
      },
      consultaFaq,
    ],
    isDemo: false,
  },
];

// Próximas salidas, en este orden (home, /paquetes, barra de anuncios).
// Ordenadas por fecha de salida.
const currentSlugs = ['japon-nueva-york', 'escocia-inglaterra-irlanda', 'europa-central-2027'];

// Viajes ya realizados, en este orden.
const pastSlugs = ['eslovenia-croacia-puglia', 'costa-oeste-eeuu', 'vietnam-camboya-tailandia-dubai'];

const bySlugs = (slugs) => slugs.map((slug) => packages.find((item) => item.slug === slug)).filter(Boolean);
const current = bySlugs(currentSlugs);
const past = bySlugs(pastSlugs);
const published = [...current, ...past];

export function isPastTrip(pkg) {
  return pkg?.trip === 'realizado';
}

/** Todos los viajes con ficha (vigentes y realizados). */
export function getAllPackages() {
  return published;
}

/** Próximas salidas. */
export function getCurrentPackages() {
  return current;
}

/** Viajes que Molinari ya hizo. */
export function getPastTrips() {
  return past;
}

export function getFeaturedPackages() {
  return current.slice(0, 3);
}

export function getPackageBySlug(slug) {
  return published.find((item) => item.slug === slug) ?? null;
}

/** Primero las próximas salidas y después los viajes realizados. */
export function getRelatedPackages(slug) {
  return published.filter((item) => item.slug !== slug);
}

const domain = 'molinariviajes.com.ar';

export const site = {
  name: 'Molinari Viajes',
  description:
    'Agencia de viajes en Trelew, Chubut. Salidas grupales acompañadas a Europa, Japón y Nueva York, y viajes a medida. Oficina en Belgrano 461 y WhatsApp.',
  address: 'Belgrano 461, Trelew, Chubut',
  // Nombres de los dueños para el cartelito de su foto en "Nuestra agencia".
  // Vacío = dice "Los dueños de Molinari Viajes".
  owners: 'Héctor y Mónica',
  instagram: {
    handle: '@molinariviajes_',
    url: 'https://www.instagram.com/molinariviajes_/',
  },
  social: {
    facebook: {
      url: 'https://www.facebook.com/molinariviajess',
    },
  },
  // WhatsApp oficial: formato internacional sin "+" ni espacios (lo usan los links wa.me).
  whatsappNumber: '5492804699914',
  // Cómo se muestra el número en pantalla.
  whatsappDisplay: '280 469-9914',
  // Mail de contacto publicado (el de Héctor).
  email: 'hector@molinariviajes.com',
  // Horarios de atención. Vacío = la web dice "consultalos por WhatsApp".
  // Se muestran en Contacto y se informan a Google. Tienen que ser iguales a los de la ficha de Google.
  // Ejemplo (confirmar con Héctor antes de activarlo):
  //   { label: 'Lunes a viernes', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  //     ranges: [['09:30', '12:30'], ['16:30', '19:30']] },
  hours: [],
  // Teléfonos extra para llamar. Por ahora solo se publica el WhatsApp de Héctor.
  phones: [],
  // Datos tomados de los perfiles públicos el 06/11/2026; actualizar antes de publicar.
  reviews: {
    google: {
      rating: 4.9,
      count: 11,
      // Ficha de Molinari Viajes en Google Maps (identificada por su place ID).
      url: 'https://www.google.com/maps/search/?api=1&query=Molinari%20Viajes%2C%20Belgrano%20461%2C%20Trelew&query_place_id=ChIJx-H-8h9XAb4RkSAhNYceR1k',
      // Abre directo la ventana de Google para escribir la opinión (mismo place ID).
      // Vacío = el botón "Dejanos tu opinión" abre la ficha.
      writeUrl: 'https://search.google.com/local/writereview?placeid=ChIJx-H-8h9XAb4RkSAhNYceR1k',
    },
    facebook: {
      rating: 5.0,
      count: 5,
      followers: 'más de 3.400',
    },
    instagram: {
      followers: 'más de 1.000',
    },
  },
  legal: {
    legajo: '8608',
    updated: '28 de diciembre de 2026',
    // TODO: completar razón social / nombre legal.
    legalName: '',
    // TODO: completar CUIT.
    cuit: '',
  },
  // Salidas confirmadas de la barra de anuncios. `name` se pinta en blanco; el resto del texto, en lila.
  // whatsapp: true usa el enlace general de WhatsApp.
  announcements: [
    {
      name: 'Japón y Nueva York',
      text: '✈ Japón y Nueva York · salida acompañada · marzo 2027',
      href: '/paquetes/japon-nueva-york',
    },
    {
      name: 'Escocia, Inglaterra e Irlanda',
      text: '✈ Escocia, Inglaterra e Irlanda · salida grupal acompañada · junio 2027',
      href: '/paquetes/escocia-inglaterra-irlanda',
    },
    {
      name: 'Europa Central',
      text: '✈ Europa Central · Berlín, Praga, Budapest, Viena y Múnich · septiembre 2027',
      href: '/paquetes/europa-central-2027',
    },
    {
      text: 'Consultanos por WhatsApp',
      whatsapp: true,
    },
  ],
  domain,
  url: 'https://www.molinariviajes.com.ar',
  isDemo: false,
};

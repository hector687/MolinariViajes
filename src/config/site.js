const domain = 'molinariviajes.ar';

export const site = {
  name: 'Molinari Viajes',
  description:
    'Agencia de viajes y turismo en Trelew. Salidas acompañadas y asesoramiento personalizado.',
  address: 'Belgrano 461, Trelew, Chubut',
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
  // Teléfonos extra para llamar. Por ahora solo se publica el WhatsApp de Héctor.
  phones: [],
  // Datos tomados de los perfiles públicos el 06/11/2026; actualizar antes de publicar.
  reviews: {
    google: {
      rating: 4.9,
      count: 11,
      // Pendiente: link a la ficha de Google Maps de Molinari Viajes.
      url: '',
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
    updated: '11 de noviembre de 2026',
    // TODO: completar razón social / nombre legal.
    legalName: '',
    // TODO: completar CUIT.
    cuit: '',
  },
  // Salidas confirmadas de la barra de anuncios. `name` se pinta en blanco; el resto del texto, en lila.
  // whatsapp: true usa el enlace general de WhatsApp.
  announcements: [
    {
      name: 'Eslovenia, Croacia y la Puglia',
      text: '✈ Eslovenia, Croacia y la Puglia · salida acompañada desde Trelew',
      href: '/paquetes/eslovenia-croacia-puglia',
    },
    {
      name: 'Costa Oeste de Estados Unidos',
      text: '✈ Costa Oeste de Estados Unidos · 18 días',
      href: '/paquetes/costa-oeste-eeuu',
    },
    {
      name: 'Vietnam, Camboya, Tailandia y Dubái',
      text: '✈ Vietnam, Camboya, Tailandia y Dubái · salida acompañada',
      href: '/paquetes/vietnam-camboya-tailandia-dubai',
    },
    {
      name: 'Escocia, Inglaterra y Gales',
      text: '✈ Tras la huella de la Mimosa · Escocia, Inglaterra y Gales · junio 2027',
      href: '/paquetes/tras-la-huella-de-la-mimosa',
    },
    {
      text: 'Consultanos por WhatsApp',
      whatsapp: true,
    },
  ],
  domain,
  url: 'https://www.molinariviajes.ar',
  isDemo: false,
};

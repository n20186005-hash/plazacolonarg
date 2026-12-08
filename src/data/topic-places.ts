const tourism = 'https://turismo.cordoba.gob.ar/';

interface TopicPlace {
  name: string;
  address: string;
  operator?: string;
  transport: string;
  source: string;
  rating?: string;
  hours?: string;
  admission?: string;
  photo?: string;
}

export const TOPIC_PLACES: Partial<Record<string, TopicPlace>> = {
  'iglesia-maria-auxiliadora': {
    name: 'Iglesia María Auxiliadora', address: 'Rodríguez Peña y Av. Colón, Alberdi',
    transport: 'Desde la plaza cruzá por la esquina de Rodríguez Peña y buscá la entrada del templo. Organizá el ingreso alrededor de los oficios.',
    source: tourism + 'tag/barrio-alberdi/',
  },
  'la-piojera': {
    name: 'Centro Cultural La Piojera', address: 'Av. Colón 1559, Alberdi',
    operator: 'Municipalidad de Córdoba y organizaciones barriales',
    hours: 'Según la cartelera del centro cultural.',
    photo: '/images/alrededores/la-piojera.webp',
    transport: 'Seguí avenida Colón hacia el oeste hasta el 1559. Antes de salir, confirmá el horario de la función elegida.',
    source: tourism + 'centro-cultural-la-piojera/',
  },
  'museo-casa-reforma': {
    name: 'Museo Casa de la Reforma Universitaria', address: 'Paseo de la Reforma Universitaria esquina La Rioja, Alberdi',
    hours: 'Lunes a viernes, de 8:00 a 14:00.', admission: 'Entrada libre y gratuita.',
    photo: '/images/alrededores/museo-casa-reforma.webp',
    operator: 'Universidad Nacional de Córdoba',
    transport: 'Desde Plaza Colón caminá hacia el oeste y buscá el acceso sobre La Rioja, en el entorno del Hospital Nacional de Clínicas.',
    source: tourism + 'museo-casa-de-la-reforma-universitaria/',
  },
  'museo-ciencias-salud': {
    name: 'Museo de Ciencias de la Salud', address: 'Hospital Nacional de Clínicas, Santa Rosa 1564, Alberdi',
    operator: 'Universidad Nacional de Córdoba',
    transport: 'Entrá al predio por Santa Rosa y preguntá en recepción por el acceso al museo antes de pasar al sector asistencial.',
    source: 'https://www.fcm.unc.edu.ar/',
  },
  'plaza-de-la-musica': {
    name: 'Plaza de la Música', address: 'Av. Costanera y Mendoza, Alberdi',
    transport: 'Caminá desde la plaza hacia el Suquía por Mendoza. Para un espectáculo seguí el ingreso indicado en la entrada.',
    source: tourism + 'tag/barrio-alberdi/',
  },
  'isla-de-los-patos': {
    name: 'Isla de los Patos', address: 'Río Suquía, sector del Puente Avellaneda, Alberdi',
    operator: 'Municipalidad de Córdoba',
    transport: 'Bajá de avenida Colón a la Costanera por el sector de Puente Avellaneda y seguí la señalización peatonal hacia la isla.',
    source: tourism + 'circuito-no6-parque-las-heras-elisa-hasta-isla-de-los-patos/',
  },
  'mercado-alberdi': {
    name: 'Mercado Alberdi', address: 'Mendoza y Av. Costanera, Alberdi',
    transport: 'Seguí Mendoza hacia el río y buscá el acceso al mercado en el sector de la Plaza de la Música.',
    source: tourism + 'tag/barrio-alberdi/',
  },
  'plaza-colon': {
    name: 'Plaza Colón', address: 'Av. Colón, Alberdi',
    operator: 'Municipalidad de Córdoba',
    transport: 'Llegá por avenida Colón y elegí un cruce señalizado para entrar a la plaza.',
    source: 'https://maps.app.goo.gl/VFVHXX42gPEcgbg76',
    rating: '4,1 / 5 · 18.879 reseñas · Google Maps · 22/10/2026',
  },
};

export const heritageRouteSlug = 'plaza-colon-manzana-jesuitica';
export const heritageRoutePath = (locale: 'es' | 'en') =>
  `${locale === 'en' ? '/en' : ''}/rutas/${heritageRouteSlug}/`;

export const heritageRouteStops = new Set([
  'paseo-sobremonte', 'plaza-intendencia', 'plaza-san-martin', 'cabildo-cordoba',
  'catedral-cordoba', 'iglesia-compania', 'colegio-monserrat',
]);

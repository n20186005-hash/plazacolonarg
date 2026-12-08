import listings from './attractions.json';

export interface AttractionCopy {
  description: string;
  context: string;
  tagline: string;
  visitNotice: string;
  visitorQuestion: string;
  visitorAnswer: string;
  history: string;
  features: string;
  routeEnd: string;
  visitTip: string;
  walk: string;
  operator: string;
  hours: string;
  admission: string;
  transport: string;
  photoTip: string;
}

export interface Attraction {
  slug: string;
  name: string;
  mapName?: string;
  district: string;
  address: string;
  far: boolean;
  source?: string;
  hoursSource?: string;
  googleMaps?: {
    cid: string;
    placeId?: string;
    rating?: { score: number; reviewCount: number; checkedOn: string };
  };
  photo?: { src: string; source: string; width: number; height: number };
  es: AttractionCopy;
  en: AttractionCopy;
}

export const ATTRACTIONS: Attraction[] = listings;

export function attractionPath(slug: string, locale: 'es' | 'en') {
  return `${locale === 'en' ? '/en' : ''}/alrededores/${slug}/`;
}

import englishTopics from '../data/topics-en.json';
import { CATEGORY_LABELS, TOPICS, type Topic, type TopicCategory } from './topics';

export type TopicLocale = 'es' | 'en';

export const ENGLISH_TOPICS = englishTopics as Topic[];
const ENGLISH_CATEGORIES: Record<TopicCategory, string> = {
  visita: 'Visit',
  historia: 'History',
  alrededores: 'Nearby places',
  comer: 'Food and drink',
  rutas: 'Itineraries',
};
const translatedPaths = new Set(ENGLISH_TOPICS.map((topic) => `/${topic.category}/${topic.slug}/`));

export function topicCategoryLabel(category: TopicCategory, locale: TopicLocale) {
  return (locale === 'en' ? ENGLISH_CATEGORIES : CATEGORY_LABELS)[category];
}

const englishHomeAnchors: Record<string, string> = {
  '/#transporte': '/en/#transport',
  '/#map': '/en/#map',
  '/#servicios': '/en/#services',
  '/#historia': '/en/#history',
};

export function topicHref(href: string, locale: TopicLocale) {
  if (locale === 'es') return href;
  return englishHomeAnchors[href] ?? (translatedPaths.has(href) ? '/en' + href : href);
}

export function localizedTopics(locale: TopicLocale) {
  const topics = locale === 'en' ? ENGLISH_TOPICS : TOPICS;
  return (Object.keys(CATEGORY_LABELS) as TopicCategory[]).map((category) => ({
    category,
    label: topicCategoryLabel(category, locale),
    items: topics.filter((topic) => topic.category === category),
  }));
}

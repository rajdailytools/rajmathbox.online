import { MathArticle } from '../types/math';
import { ARTICLES_PART_1 } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';
import { ARTICLES_PART_3 } from './articlesPart3';

export const MATH_ARTICLES: MathArticle[] = [
  ...ARTICLES_PART_1,
  ...ARTICLES_PART_2,
  ...ARTICLES_PART_3,
];

export const GUIDE_GROUPS = [
  'All',
  'Mathematics Fundamentals',
  'Algebra',
  'Geometry',
  'Trigonometry',
  'Calculus',
  'Statistics and Probability',
  'Advanced Mathematics',
  'Practical Mathematics',
] as const;

export type GuideGroup = (typeof GUIDE_GROUPS)[number];

export function getGuideGroup(article: MathArticle): Exclude<GuideGroup, 'All'> {
  const c = article.category.toLowerCase();
  const s = article.slug.toLowerCase();
  if (c === 'trigonometry' || s.includes('trigonometry')) return 'Trigonometry';
  if (c === 'calculus') return 'Calculus';
  if (c === 'advanced mathematics') return 'Advanced Mathematics';
  if (c === 'algebra') return 'Algebra';
  if (c === 'geometry') return 'Geometry';
  if (c === 'statistics' || c === 'statistics and probability' || s.includes('probability')) {
    return 'Statistics and Probability';
  }
  if (
    c === 'practical mathematics' ||
    c === 'ratios & finance' ||
    c === 'study guide' ||
    s.includes('profit-and-loss') ||
    s.includes('interest') ||
    s.includes('ratio-and-proportion')
  ) {
    return 'Practical Mathematics';
  }
  return 'Mathematics Fundamentals';
}

export function getArticleBySlug(slug: string): MathArticle | undefined {
  return MATH_ARTICLES.find((a) => a.slug === slug);
}

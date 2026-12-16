import { MathArticle } from '../types/math';
import { ARTICLES_PART_1 } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';

export const MATH_ARTICLES: MathArticle[] = [...ARTICLES_PART_1, ...ARTICLES_PART_2];

export function getArticleBySlug(slug: string): MathArticle | undefined {
  return MATH_ARTICLES.find((a) => a.slug === slug);
}

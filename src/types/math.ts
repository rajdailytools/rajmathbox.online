export type ToolCategoryId =
  | 'arithmetic-percentages'
  | 'algebra-equations'
  | 'number-theory'
  | 'ratios-finance'
  | 'geometry-mensuration';

export type CategorySlug =
  | 'basic-math-calculators'
  | 'algebra-tools'
  | 'geometry-tools'
  | 'trigonometry-tools'
  | 'calculus-tools'
  | 'statistics-tools'
  | 'probability-tools'
  | 'fraction-and-decimal-tools'
  | 'percentage-and-ratio-tools'
  | 'arithmetic-and-number-tools'
  | 'equation-and-formula-solvers'
  | 'unit-converters'
  | 'measurement-tools'
  | 'financial-math-calculators'
  | 'educational-math-tools';

export type CountrySlug =
  | 'india'
  | 'usa'
  | 'uk'
  | 'canada'
  | 'australia'
  | 'germany'
  | 'france'
  | 'uae'
  | 'singapore'
  | 'japan';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ToolExample {
  title: string;
  problem: string;
  solution: string;
}

export interface MathToolMeta {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: ToolCategoryId;
  categoryLabel: string;
  categorySlugs: CategorySlug[];
  description: string;
  seoTitle: string;
  seoDescription: string;
  iconName: string;
  featured?: boolean;
  popular?: boolean;
  recentlyAdded?: boolean;
  orbGradient: string;
  orbShadow: string;
  keywords: string[];
  formulaSummary: string;
  example: ToolExample;
  faqs: FaqItem[];
  relatedToolSlugs: string[];
  relatedArticleSlugs: string[];
}

export interface ToolCategoryMeta {
  id: ToolCategoryId;
  name: string;
  description: string;
  iconName: string;
  accentClass: string;
}

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  iconName: string;
  symbol?: string;
  orbGradient: string;
  orbShadow: string;
  accentText: string;
  pastelBg: string;
  toolSlugs: string[];
  keywords: string[];
  highlightNote?: string;
}

export interface CountryMeta {
  slug: CountrySlug;
  name: string;
  shortName: string;
  currencyCode: string;
  currencySymbol: string;
  measurementSystem: 'Metric' | 'Imperial & Metric' | 'Metric & Imperial';
  defaultLengthUnit: 'cm' | 'm' | 'in' | 'ft';
  locale: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  curriculumNote: string;
  recommendedToolSlugs: string[];
  keywords: string[];
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  formulas?: string[];
  example?: {
    title: string;
    steps: string[];
    answer: string;
  };
  subSections?: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export interface MathArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  intro: string;
  sections: ArticleSection[];
  faqs: FaqItem[];
  relatedToolSlugs: string[];
  relatedArticleSlugs: string[];
}

export interface CalculationStep {
  label: string;
  detail: string;
}

export interface StandardCalcOutput {
  primaryLabel: string;
  primaryValue: string;
  secondaryMetrics?: { label: string; value: string }[];
  formulaUsed: string;
  steps: CalculationStep[];
  explanation: string;
}

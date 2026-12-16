export type ToolCategoryId =
  | 'arithmetic-percentages'
  | 'algebra-equations'
  | 'number-theory'
  | 'ratios-finance'
  | 'geometry-mensuration';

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
  description: string;
  seoTitle: string;
  seoDescription: string;
  iconName: string;
  featured?: boolean;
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

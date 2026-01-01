
export enum Category {
  ALL = 'All',
  STUDIO_MEN = 'Studio Model (Men)',
  STUDIO_WOMEN = 'Studio Model (Women)',
  LIFESTYLE_MEN = 'Lifestyle Model (Men)',
  LIFESTYLE_WOMEN = 'Lifestyle Model (Women)',
  KIDS = 'Kids',
  SAREES = 'Sarees',
  LEHENGA = 'Lehenga',
  SHOES = 'Shoes',
  ACCESSORIES = 'Accessories',
  POSTERS = 'Posters'
}

export interface PortfolioItem {
  id: string;
  url: string;
  category: Category;
  title: string;
  description: string;
}

export interface GeminiAnalysis {
  aesthetic: string;
  stylingTips: string[];
  vibe: string;
}
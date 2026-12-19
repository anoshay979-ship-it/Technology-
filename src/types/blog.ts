export type CategorySlug =
  | 'laptop-accessories'
  | 'computer-accessories'
  | 'audio-wireless-gadgets'
  | 'smartphone-accessories'
  | 'buying-guides'
  | 'technology-tips';

export type SearchIntent =
  | 'Informational'
  | 'Commercial Investigation'
  | 'Comparison'
  | 'How-To Guide';

export type KeywordClusterId =
  | 'laptop-stand'
  | 'usbc-hub'
  | 'wireless-mouse'
  | 'laptop-setup'
  | 'wireless-earbuds';

export interface Category {
  slug: CategorySlug;
  name: string;
  navLabel: string;
  h1: string;
  description: string;
  intro: string;
  seoTitle: string;
  metaDescription: string;
  image: {
    src: string;
    alt: string;
  };
}

export interface KeywordCluster {
  id: KeywordClusterId;
  name: string;
  pillarTopic: string;
  seedKeywords: string[];
  notes: string;
  lastUpdated: string;
}

export interface ArticleBlockParagraph {
  type: 'paragraph';
  text: string;
  links?: {
    label: string;
    href: string;
    isExternal?: boolean;
  }[];
}

export interface ArticleBlockList {
  type: 'list';
  ordered?: boolean;
  items: {
    lead?: string;
    text: string;
  }[];
}

export interface ArticleBlockTable {
  type: 'table';
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleBlockCallout {
  type: 'callout';
  title: string;
  text: string;
}

export type ArticleContentBlock =
  | ArticleBlockParagraph
  | ArticleBlockList
  | ArticleBlockTable
  | ArticleBlockCallout;

export interface ArticleSection {
  id: string;
  heading: string;
  level: 2 | 3;
  blocks: ArticleContentBlock[];
}

export interface ArticleFAQ {
  question: string;
  answer: string;
}

export interface ExternalReference {
  title: string;
  url: string;
  publisher: string;
}

export interface InternalLinkRef {
  slug: string;
  anchorText: string;
  context: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  h1: string;
  shortDescription: string;
  introduction: string;
  categorySlug: CategorySlug;
  secondaryCategories?: CategorySlug[];
  clusterId: KeywordClusterId;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: SearchIntent;
  metaTitle: string;
  metaDescription: string;
  authorName: string;
  authorRole: string;
  publishedAt: string;
  updatedAt?: string;
  readingTimeMinutes: number;
  featured: boolean;
  popularGuide: boolean;
  image?: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  };
  diagramVariant?: 'student-kit' | 'usbc-architecture' | 'desk-ergonomics';
  diagramAlt?: string;
  diagramCaption?: string;
  sections: ArticleSection[];
  faqs: ArticleFAQ[];
  conclusion: string;
  internalLinks: InternalLinkRef[];
  externalReferences: ExternalReference[];
  relatedSlugs: string[];
}

export interface StaticPageMeta {
  path: string;
  title: string;
  metaDescription: string;
  h1: string;
  robots?: string;
}

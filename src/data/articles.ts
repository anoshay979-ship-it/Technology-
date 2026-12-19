import type { Article, CategorySlug } from '../types/blog';
import { ARTICLES_PART_1 } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';

export const ARTICLES: Article[] = [...ARTICLES_PART_1, ...ARTICLES_PART_2];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesByCategory(categorySlug: CategorySlug): Article[] {
  return ARTICLES.filter(
    (article) =>
      article.categorySlug === categorySlug ||
      article.secondaryCategories?.includes(categorySlug)
  );
}

export function getFeaturedArticles(): Article[] {
  return ARTICLES.filter((a) => a.featured);
}

export function getPopularGuides(): Article[] {
  return ARTICLES.filter((a) => a.popularGuide);
}

export function getRelatedArticles(article: Article): Article[] {
  return article.relatedSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((item): item is Article => Boolean(item));
}

export function searchArticles(query: string, categoryFilter?: CategorySlug | 'all'): Article[] {
  const normalized = query.trim().toLowerCase();

  return ARTICLES.filter((article) => {
    if (categoryFilter && categoryFilter !== 'all') {
      const inCategory =
        article.categorySlug === categoryFilter ||
        article.secondaryCategories?.includes(categoryFilter);
      if (!inCategory) return false;
    }

    if (!normalized) return true;

    const haystack = [
      article.title,
      article.shortDescription,
      article.introduction,
      article.primaryKeyword,
      ...article.secondaryKeywords,
      ...article.sections.map((s) => `${s.heading} ${JSON.stringify(s.blocks)}`),
      ...article.faqs.map((f) => `${f.question} ${f.answer}`),
    ]
      .join(' ')
      .toLowerCase();

    const terms = normalized.split(/\s+/).filter(Boolean);
    return terms.every((term) => haystack.includes(term));
  });
}

import { ARTICLES, getArticleBySlug } from '../data/articles';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { SITE_CONFIG, STATIC_PAGES } from '../data/siteConfig';
import type { Article, Category } from '../types/blog';

export interface PageSEO {
  title: string;
  description: string;
  canonicalPath: string;
  robots: string;
  ogType: 'website' | 'article';
  ogImage: string;
  publishedTime?: string;
  modifiedTime?: string;
  jsonLd: Record<string, unknown>[];
  is404?: boolean;
}

export function resolveBaseUrl(origin?: string): string {
  if (origin && origin.startsWith('http')) {
    return origin.replace(/\/+$/, '');
  }
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin.replace(/\/+$/, '');
  }
  return SITE_CONFIG.fallbackOrigin;
}

export function buildOrganizationSchema(baseUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.brandName,
    url: baseUrl,
    description: SITE_CONFIG.shortDescription,
    contactPoint: {
      '@type': 'ContactPoint',
      email: SITE_CONFIG.contactEmailPlaceholder,
      contactType: 'editorial',
    },
  };
}

export function buildWebsiteSchema(baseUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.brandName,
    url: baseUrl,
    description: SITE_CONFIG.shortDescription,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${baseUrl}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbSchema(
  baseUrl: string,
  items: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`,
    })),
  };
}

export function buildArticleSchemas(
  article: Article,
  category: Category | undefined,
  baseUrl: string
): Record<string, unknown>[] {
  const articleUrl = `${baseUrl}/articles/${article.slug}`;
  const imageUrl = article.image
    ? `${baseUrl}${article.image.src}`
    : `${baseUrl}${SITE_CONFIG.heroImage}`;

  const schemas: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.h1,
      description: article.metaDescription,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': articleUrl,
      },
      image: [imageUrl],
      datePublished: article.publishedAt,
      dateModified: article.updatedAt || article.publishedAt,
      author: {
        '@type': 'Organization',
        name: article.authorName,
        url: `${baseUrl}/about`,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.brandName,
        url: baseUrl,
      },
      articleSection: category?.name || 'Technology',
      keywords: [article.primaryKeyword, ...article.secondaryKeywords].join(', '),
    },
    buildBreadcrumbSchema(baseUrl, [
      { name: 'Home', path: '/' },
      ...(category ? [{ name: category.name, path: `/category/${category.slug}` }] : []),
      { name: article.title, path: `/articles/${article.slug}` },
    ]),
  ];

  if (article.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: article.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return schemas;
}

export function getSeoForPath(pathname: string, baseUrl: string): PageSEO {
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (cleanPath === '/') {
    const meta = STATIC_PAGES['/'];
    return {
      title: meta.title,
      description: meta.metaDescription,
      canonicalPath: '/',
      robots: meta.robots || 'index, follow',
      ogType: 'website',
      ogImage: `${baseUrl}${SITE_CONFIG.heroImage}`,
      jsonLd: [buildOrganizationSchema(baseUrl), buildWebsiteSchema(baseUrl)],
    };
  }

  if (STATIC_PAGES[cleanPath]) {
    const meta = STATIC_PAGES[cleanPath];
    return {
      title: meta.title,
      description: meta.metaDescription,
      canonicalPath: cleanPath,
      robots: meta.robots || 'index, follow',
      ogType: 'website',
      ogImage: `${baseUrl}${SITE_CONFIG.heroImage}`,
      jsonLd: [
        buildBreadcrumbSchema(baseUrl, [
          { name: 'Home', path: '/' },
          { name: meta.h1, path: cleanPath },
        ]),
      ],
    };
  }

  if (cleanPath.startsWith('/category/')) {
    const slug = cleanPath.replace('/category/', '');
    const category = getCategoryBySlug(slug);
    if (category) {
      return {
        title: category.seoTitle,
        description: category.metaDescription,
        canonicalPath: `/category/${category.slug}`,
        robots: 'index, follow',
        ogType: 'website',
        ogImage: `${baseUrl}${SITE_CONFIG.heroImage}`,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: category.h1,
            description: category.metaDescription,
            url: `${baseUrl}/category/${category.slug}`,
          },
          buildBreadcrumbSchema(baseUrl, [
            { name: 'Home', path: '/' },
            { name: category.name, path: `/category/${category.slug}` },
          ]),
        ],
      };
    }
  }

  if (cleanPath.startsWith('/articles/')) {
    const slug = cleanPath.replace('/articles/', '');
    const article = getArticleBySlug(slug);
    if (article) {
      const category = getCategoryBySlug(article.categorySlug);
      return {
        title: article.metaTitle,
        description: article.metaDescription,
        canonicalPath: `/articles/${article.slug}`,
        robots: 'index, follow',
        ogType: 'article',
        ogImage: article.image
          ? `${baseUrl}${article.image.src}`
          : `${baseUrl}${SITE_CONFIG.heroImage}`,
        publishedTime: article.publishedAt,
        modifiedTime: article.updatedAt || article.publishedAt,
        jsonLd: buildArticleSchemas(article, category, baseUrl),
      };
    }
  }

  return {
    title: 'Page Not Found (404) – TECHNEST',
    description:
      'The requested page could not be found on TECHNEST. Explore our technology categories, buying guides, or search articles.',
    canonicalPath: cleanPath,
    robots: 'noindex, follow',
    ogType: 'website',
    ogImage: `${baseUrl}${SITE_CONFIG.heroImage}`,
    jsonLd: [],
    is404: true,
  };
}

export function getAllIndexableRoutes(): {
  path: string;
  lastmod?: string;
  changefreq: string;
  priority: string;
}[] {
  const staticPaths = [
    { path: '/', changefreq: 'weekly', priority: '1.0' },
    { path: '/articles', changefreq: 'weekly', priority: '0.9' },
    { path: '/about', changefreq: 'monthly', priority: '0.5' },
    { path: '/contact', changefreq: 'monthly', priority: '0.5' },
    { path: '/privacy-policy', changefreq: 'yearly', priority: '0.3' },
    { path: '/terms-and-conditions', changefreq: 'yearly', priority: '0.3' },
    { path: '/affiliate-disclosure', changefreq: 'yearly', priority: '0.3' },
  ];

  const categoryPaths = CATEGORIES.map((cat) => ({
    path: `/category/${cat.slug}`,
    changefreq: 'weekly',
    priority: '0.8',
  }));

  const articlePaths = ARTICLES.map((article) => ({
    path: `/articles/${article.slug}`,
    lastmod: article.updatedAt || article.publishedAt,
    changefreq: 'monthly',
    priority: '0.9',
  }));

  return [...staticPaths, ...categoryPaths, ...articlePaths];
}

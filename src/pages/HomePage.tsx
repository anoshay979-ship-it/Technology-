import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Headphones,
  Laptop,
  Lightbulb,
  Monitor,
  Smartphone,
} from 'lucide-react';
import { ArticleCard } from '../components/ArticleCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { AppLink } from '../context/RouterContext';
import {
  ARTICLES,
  getArticlesByCategory,
  getFeaturedArticles,
  getPopularGuides,
} from '../data/articles';
import { CATEGORIES } from '../data/categories';
import { SITE_CONFIG } from '../data/siteConfig';
import type { CategorySlug } from '../types/blog';
import { getResponsiveSrcSet } from '../utils/images';

const CATEGORY_ICONS: Record<CategorySlug, React.ReactNode> = {
  'laptop-accessories': <Laptop className="w-5 h-5 text-[#2563EB] dark:text-[#22D3EE]" aria-hidden="true" />,
  'computer-accessories': <Monitor className="w-5 h-5 text-[#2563EB] dark:text-[#22D3EE]" aria-hidden="true" />,
  'audio-wireless-gadgets': <Headphones className="w-5 h-5 text-[#2563EB] dark:text-[#22D3EE]" aria-hidden="true" />,
  'smartphone-accessories': <Smartphone className="w-5 h-5 text-[#2563EB] dark:text-[#22D3EE]" aria-hidden="true" />,
  'buying-guides': <Compass className="w-5 h-5 text-[#2563EB] dark:text-[#22D3EE]" aria-hidden="true" />,
  'technology-tips': <Lightbulb className="w-5 h-5 text-[#2563EB] dark:text-[#22D3EE]" aria-hidden="true" />,
};

export const HomePage: React.FC = () => {
  const [heroImgError, setHeroImgError] = useState(false);
  const [visibleLatestCount, setVisibleLatestCount] = useState(6);

  const featured = getFeaturedArticles();
  const leadFeatured = featured[0];
  const secondaryFeatured = featured.slice(1, 3);

  const latestArticles = [...ARTICLES].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );
  const displayedLatest = latestArticles.slice(0, visibleLatestCount);
  const popularGuides = getPopularGuides();

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="border-b border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#2563EB] dark:text-[#22D3EE]">
                {SITE_CONFIG.tagline}
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC] leading-[1.12]">
                Discover Smarter Tech. Make Better Choices.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                Explore practical technology tips, useful accessories, honest product insights, and expert buying guides to make better technology decisions.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <AppLink
                  href="/articles"
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Explore Articles
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </AppLink>

                <AppLink
                  href="/category/buying-guides"
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#0B1220] hover:border-[#2563EB] dark:hover:border-[#22D3EE] text-[#111827] dark:text-[#F8FAFC] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Browse Buying Guides
                </AppLink>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-2xl overflow-hidden border border-[#E2E8F0] dark:border-slate-800 bg-slate-100 dark:bg-slate-900 aspect-[16/10] lg:aspect-auto lg:h-full min-h-[260px]">
                {!heroImgError ? (
                  <img
                    src={SITE_CONFIG.heroImage}
                    srcSet={getResponsiveSrcSet(SITE_CONFIG.heroImage, true)}
                    sizes="(max-width: 1024px) 100vw, 640px"
                    alt="Minimalist daylight laptop desk setup featuring an aluminum laptop stand, wireless mouse, compact keyboard, and desk pad"
                    width={1200}
                    height={670}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-[#0B1220] flex flex-col items-center justify-center p-8 text-center text-white">
                    <Laptop className="w-10 h-10 text-[#22D3EE] mb-3" aria-hidden="true" />
                    <p className="font-display text-lg font-semibold">
                      TECHNEST Workspace &amp; Hardware Guides
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section aria-labelledby="featured-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E2E8F0] dark:border-slate-800 pb-4">
          <div>
            <h2
              id="featured-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]"
            >
              Featured Articles
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              In-depth comparisons and core buying frameworks for everyday tech setups.
            </p>
          </div>
          <AppLink
            href="/articles"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-[#22D3EE] hover:underline whitespace-nowrap"
          >
            View all articles
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </AppLink>
        </div>

        {leadFeatured && <ArticleCard article={leadFeatured} variant="lead" />}

        {secondaryFeatured.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {secondaryFeatured.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </section>

      {/* Explore Categories */}
      <section aria-labelledby="categories-heading" className="cv-auto max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-[#E2E8F0] dark:border-slate-800 pb-4">
          <h2
            id="categories-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]"
          >
            Explore Categories
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Browse hardware guides by device category, setup workflow, or pre-purchase checklist.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((category) => {
            const count = getArticlesByCategory(category.slug).length;
            return (
              <AppLink
                key={category.slug}
                href={`/category/${category.slug}`}
                className="group rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#111B2E] overflow-hidden flex flex-col justify-between hover:border-[#2563EB]/60 dark:hover:border-[#22D3EE]/60 transition-colors"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                  <img
                    src={category.image.src}
                    srcSet={getResponsiveSrcSet(category.image.src, category.slug === 'technology-tips')}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                    alt={category.image.alt}
                    width={category.slug === 'technology-tips' ? 1200 : 960}
                    height={category.slug === 'technology-tips' ? 670 : 717}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center gap-2 text-xs font-medium text-[#2563EB] dark:text-[#22D3EE]">
                        {CATEGORY_ICONS[category.slug]}
                        <span>Category</span>
                      </div>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                        {count} {count === 1 ? 'guide' : 'guides'}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#111827] dark:text-[#F8FAFC] group-hover:text-[#2563EB] dark:group-hover:text-[#22D3EE] transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {category.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-[#22D3EE]">
                    Browse category
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </AppLink>
            );
          })}
        </div>
      </section>

      {/* Latest Articles */}
      <section aria-labelledby="latest-heading" className="cv-auto max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E2E8F0] dark:border-slate-800 pb-4">
          <div>
            <h2
              id="latest-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]"
            >
              Latest Articles
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Recently published guides, ergonomics tutorials, and specification breakdowns.
            </p>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Showing {displayedLatest.length} of {latestArticles.length} articles
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedLatest.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>

        {visibleLatestCount < latestArticles.length && (
          <div className="pt-2 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleLatestCount(latestArticles.length)}
              className="px-6 py-2.5 min-h-[44px] rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#111B2E] hover:border-[#2563EB] dark:hover:border-[#22D3EE] text-sm font-semibold text-[#111827] dark:text-[#F8FAFC] transition-colors cursor-pointer"
            >
              Load More Articles
            </button>
          </div>
        )}
      </section>

      {/* Popular Buying Guides */}
      <section aria-labelledby="popular-guides-heading" className="cv-auto max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#111B2E] p-6 sm:p-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E2E8F0] dark:border-slate-800 pb-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#2563EB] dark:text-[#22D3EE]">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Pre-Purchase Reference</span>
              </div>
              <h2
                id="popular-guides-heading"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]"
              >
                Popular Buying Guides &amp; Comparisons
              </h2>
            </div>

            <AppLink
              href="/category/buying-guides"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-[#22D3EE] hover:underline whitespace-nowrap"
            >
              All buying guides
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </AppLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {popularGuides.map((guide, index) => (
              <div
                key={guide.id}
                className="flex flex-col justify-between gap-4 p-5 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0B1220]"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    <span className="font-mono-specs font-medium text-[#2563EB] dark:text-[#22D3EE]">
                      0{index + 1}.
                    </span>
                    <span>{guide.searchIntent}</span>
                    <span aria-hidden="true">·</span>
                    <span>{guide.readingTimeMinutes} min read</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#111827] dark:text-[#F8FAFC]">
                    <AppLink
                      href={`/articles/${guide.slug}`}
                      className="hover:text-[#2563EB] dark:hover:text-[#22D3EE] transition-colors"
                    >
                      {guide.title}
                    </AppLink>
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {guide.shortDescription}
                  </p>
                </div>

                <AppLink
                  href={`/articles/${guide.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-[#22D3EE] hover:underline w-fit"
                >
                  Read guide
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </AppLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <NewsletterSection />
      </div>
    </div>
  );
};

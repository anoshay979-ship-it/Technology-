import React, { useMemo, useState } from 'react';
import { ArticleCard } from '../components/ArticleCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NewsletterSection } from '../components/NewsletterSection';
import { ARTICLES } from '../data/articles';
import { CATEGORIES } from '../data/categories';
import type { CategorySlug } from '../types/blog';

const PAGE_SIZE = 6;

export const ArticlesIndexPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | 'all'>('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const sorted = [...ARTICLES].sort((a, b) =>
      b.publishedAt.localeCompare(a.publishedAt)
    );
    if (selectedCategory === 'all') return sorted;
    return sorted.filter(
      (a) =>
        a.categorySlug === selectedCategory ||
        a.secondaryCategories?.includes(selectedCategory)
    );
  }, [selectedCategory]);

  const visibleArticles = filtered.slice(0, visibleCount);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="space-y-4 border-b border-[#E2E8F0] dark:border-slate-800 pb-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'All Articles' },
          ]}
        />
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
          All Technology Articles &amp; Buying Guides
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Every accessory buying guide, hardware comparison, and workspace setup tutorial published on TECHNEST. Filter by topic below to narrow down your research.
        </p>

        {/* Interactive Category Filter Controls */}
        <div
          role="group"
          aria-label="Filter articles by category"
          className="flex flex-wrap items-center gap-2 pt-2"
        >
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setVisibleCount(PAGE_SIZE);
            }}
            className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-[#0B1220] text-white dark:bg-[#2563EB]'
                : 'bg-white dark:bg-[#111B2E] border border-[#E2E8F0] dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#2563EB]'
            }`}
          >
            All Topics ({ARTICLES.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.slug);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === cat.slug
                  ? 'bg-[#0B1220] text-white dark:bg-[#2563EB]'
                  : 'bg-white dark:bg-[#111B2E] border border-[#E2E8F0] dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#2563EB]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleArticles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>

      {visibleCount < filtered.length && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="px-6 py-2.5 min-h-[44px] rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#111B2E] hover:border-[#2563EB] dark:hover:border-[#22D3EE] text-sm font-semibold text-[#111827] dark:text-[#F8FAFC] transition-colors cursor-pointer"
          >
            Load More ({filtered.length - visibleCount} remaining)
          </button>
        </div>
      )}

      <NewsletterSection compact />
    </div>
  );
};

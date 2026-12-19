import React, { useEffect, useState } from 'react';
import { ArticleCard } from '../components/ArticleCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NewsletterSection } from '../components/NewsletterSection';
import { AppLink } from '../context/RouterContext';
import { getArticlesByCategory } from '../data/articles';
import { CATEGORIES } from '../data/categories';
import type { Category } from '../types/blog';
import { getResponsiveSrcSet } from '../utils/images';

const PAGE_SIZE = 6;

export const CategoryPage: React.FC<{ category: Category }> = ({ category }) => {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [category.slug]);

  const articles = getArticlesByCategory(category.slug);
  const displayed = articles.slice(0, visibleCount);
  const siblingCategories = CATEGORIES.filter((c) => c.slug !== category.slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      <header className="space-y-6 border-b border-[#E2E8F0] dark:border-slate-800 pb-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: category.name },
          ]}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-3">
            <p className="text-xs font-medium text-[#2563EB] dark:text-[#22D3EE] tabular-nums">
              {articles.length} {articles.length === 1 ? 'published guide' : 'published guides'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
              {category.h1}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {category.intro}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#E2E8F0] dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
              <img
                src={category.image.src}
                srcSet={getResponsiveSrcSet(category.image.src, category.slug === 'technology-tips')}
                sizes="(max-width: 1024px) 100vw, 480px"
                alt={category.image.alt}
                width={category.slug === 'technology-tips' ? 1200 : 960}
                height={category.slug === 'technology-tips' ? 670 : 717}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      {displayed.length > 0 ? (
        <section aria-label={`${category.name} articles`} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayed.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>

          {visibleCount < articles.length && (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="px-6 py-2.5 min-h-[44px] rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#111B2E] hover:border-[#2563EB] dark:hover:border-[#22D3EE] text-sm font-semibold text-[#111827] dark:text-[#F8FAFC] transition-colors cursor-pointer"
              >
                Load More ({articles.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </section>
      ) : (
        <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#111B2E] p-8 text-center space-y-3">
          <p className="font-display text-lg font-semibold text-[#111827] dark:text-[#F8FAFC]">
            No articles published in this category yet.
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Explore all published buying guides or browse another topic below.
          </p>
          <AppLink
            href="/articles"
            className="inline-flex items-center px-4 py-2 rounded-lg bg-[#2563EB] text-white text-sm font-semibold"
          >
            View All Articles
          </AppLink>
        </div>
      )}

      {/* Other Categories */}
      <section aria-labelledby="other-categories-heading" className="pt-8 border-t border-[#E2E8F0] dark:border-slate-800 space-y-5">
        <h2
          id="other-categories-heading"
          className="font-display text-xl font-bold text-[#111827] dark:text-[#F8FAFC]"
        >
          Explore Other Categories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {siblingCategories.map((cat) => (
            <AppLink
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="p-4 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#111B2E] hover:border-[#2563EB] dark:hover:border-[#22D3EE] transition-colors"
            >
              <p className="font-display text-sm font-bold text-[#111827] dark:text-[#F8FAFC]">
                {cat.name}
              </p>
            </AppLink>
          ))}
        </div>
      </section>

      <NewsletterSection compact />
    </div>
  );
};

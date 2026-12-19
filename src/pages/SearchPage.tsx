import React, { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ArticleCard } from '../components/ArticleCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AppLink, useRouter } from '../context/RouterContext';
import { searchArticles } from '../data/articles';
import { CATEGORIES } from '../data/categories';
import type { CategorySlug } from '../types/blog';

const SUGGESTED_QUERIES = [
  'laptop stand',
  'USB-C hub',
  'docking station',
  'Bluetooth mouse',
  'wireless earbuds',
  'students',
];

export const SearchPage: React.FC = () => {
  const { search, navigate } = useRouter();
  const initialQuery = useMemo(() => {
    const params = new URLSearchParams(search);
    return params.get('q') || '';
  }, [search]);

  const [query, setQuery] = useState(initialQuery);
  const [categoryFilter, setCategoryFilter] = useState<CategorySlug | 'all'>('all');

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const results = useMemo(
    () => searchArticles(query, categoryFilter),
    [query, categoryFilter]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="space-y-6 border-b border-[#E2E8F0] dark:border-slate-800 pb-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Search' },
          ]}
        />

        <div className="space-y-2 max-w-3xl">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
            Search TECHNEST
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Search across all published guides, hardware comparisons, FAQs, and specifications.
          </p>
        </div>

        <form onSubmit={handleSubmit} role="search" className="max-w-3xl flex flex-col sm:flex-row gap-3">
          <label htmlFor="page-search-input" className="sr-only">
            Search articles
          </label>
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="page-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topics like laptop stand, USB-C hub, wireless mouse..."
              className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-lg bg-white dark:bg-[#111B2E] border border-[#E2E8F0] dark:border-slate-700 text-sm text-[#111827] dark:text-[#F8FAFC] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 min-h-[44px] rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            Search
          </button>
        </form>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              categoryFilter === 'all'
                ? 'bg-[#0B1220] text-white dark:bg-[#2563EB]'
                : 'bg-white dark:bg-[#111B2E] border border-[#E2E8F0] dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setCategoryFilter(cat.slug)}
              className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                categoryFilter === cat.slug
                  ? 'bg-[#0B1220] text-white dark:bg-[#2563EB]'
                  : 'bg-white dark:bg-[#111B2E] border border-[#E2E8F0] dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
        <p className="tabular-nums">
          {results.length} {results.length === 1 ? 'matching article' : 'matching articles'}
          {query.trim() ? ` for “${query.trim()}”` : ''}
        </p>
        {query.trim() && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategoryFilter('all');
              navigate('/search');
            }}
            className="text-xs font-semibold text-[#2563EB] dark:text-[#22D3EE] hover:underline cursor-pointer"
          >
            Clear search
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#111B2E] p-8 sm:p-10 space-y-5">
          <h2 className="font-display text-xl font-bold text-[#111827] dark:text-[#F8FAFC]">
            No matching guides found
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            We could not find an article matching “{query.trim()}”{categoryFilter !== 'all' ? ' in the selected category' : ''}. Try broader keywords, switch back to All Categories, or pick a popular topic below:
          </p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_QUERIES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => {
                  setQuery(term);
                  setCategoryFilter('all');
                  navigate(`/search?q=${encodeURIComponent(term)}`);
                }}
                className="px-3.5 py-2 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#0B1220] text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-[#2563EB] transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
          <div className="pt-2">
            <AppLink
              href="/articles"
              className="text-sm font-semibold text-[#2563EB] dark:text-[#22D3EE] hover:underline"
            >
              Browse all published articles instead
            </AppLink>
          </div>
        </div>
      )}
    </div>
  );
};

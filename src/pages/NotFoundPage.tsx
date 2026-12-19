import React from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import { AppLink } from '../context/RouterContext';
import { CATEGORIES } from '../data/categories';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-8">
      <div className="space-y-3">
        <p className="font-mono-specs text-sm font-semibold text-[#2563EB] dark:text-[#22D3EE]">
          404 · Page Not Found
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
          We couldn’t find that page
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
          The article or URL you requested may have moved or does not exist. Return to the homepage, search our buying guides, or jump directly to a category below.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <AppLink
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Homepage
        </AppLink>
        <AppLink
          href="/search"
          className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#111B2E] text-sm font-semibold text-[#111827] dark:text-[#F8FAFC] hover:border-[#2563EB] transition-colors"
        >
          <Search className="w-4 h-4" aria-hidden="true" />
          Search Articles
        </AppLink>
      </div>

      <div className="pt-8 border-t border-[#E2E8F0] dark:border-slate-800">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-4">
          Popular Categories
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <AppLink
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="px-3.5 py-2 rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#111B2E] text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-[#2563EB]"
            >
              {cat.name}
            </AppLink>
          ))}
        </div>
      </div>
    </div>
  );
};

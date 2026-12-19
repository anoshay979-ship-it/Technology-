import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { AppLink } from '../context/RouterContext';
import type { Article } from '../types/blog';
import { ArticleVisual } from './ArticleVisual';

interface ArticleCardProps {
  article: Article;
  variant?: 'default' | 'lead';
}

export function formatDisplayDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export const ArticleCard: React.FC<ArticleCardProps> = ({
  article,
  variant = 'default',
}) => {
  const category = CATEGORY_MAP[article.categorySlug];
  const articleHref = `/articles/${article.slug}`;

  if (variant === 'lead') {
    return (
      <article className="group grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#111B2E] overflow-hidden transition-colors duration-150 hover:border-[#2563EB]/50 dark:hover:border-[#22D3EE]/50">
        <AppLink
          href={articleHref}
          className="lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden bg-slate-100 dark:bg-slate-900 block"
        >
          <ArticleVisual
            article={article}
            sizes="(max-width: 1024px) 100vw, 720px"
            className="transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </AppLink>
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3 tabular-nums">
              <AppLink
                href={`/category/${article.categorySlug}`}
                className="font-semibold text-[#2563EB] dark:text-[#22D3EE] hover:underline"
              >
                {category?.name}
              </AppLink>
              <span aria-hidden="true">·</span>
              <time dateTime={article.publishedAt}>{formatDisplayDate(article.publishedAt)}</time>
              <span aria-hidden="true">·</span>
              <span>{article.readingTimeMinutes} min read</span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC] leading-snug mb-3">
              <AppLink
                href={articleHref}
                className="hover:text-[#2563EB] dark:hover:text-[#22D3EE] transition-colors"
              >
                {article.title}
              </AppLink>
            </h3>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {article.shortDescription}
            </p>
          </div>

          <div className="pt-4 border-t border-[#E2E8F0] dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {article.searchIntent}
            </span>
            <AppLink
              href={articleHref}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-[#22D3EE] hover:gap-2 transition-all whitespace-nowrap"
            >
              Read More
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#111B2E] overflow-hidden transition-colors duration-150 hover:border-[#2563EB]/50 dark:hover:border-[#22D3EE]/50">
      <AppLink
        href={articleHref}
        className="aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-900 block"
      >
        <ArticleVisual
          article={article}
          className="transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </AppLink>

      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2.5 tabular-nums">
            <AppLink
              href={`/category/${article.categorySlug}`}
              className="font-semibold text-[#2563EB] dark:text-[#22D3EE] hover:underline"
            >
              {category?.name}
            </AppLink>
            <span aria-hidden="true">·</span>
            <time dateTime={article.publishedAt}>{formatDisplayDate(article.publishedAt)}</time>
            <span aria-hidden="true">·</span>
            <span>{article.readingTimeMinutes} min read</span>
          </div>

          <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC] leading-snug mb-2">
            <AppLink
              href={articleHref}
              className="hover:text-[#2563EB] dark:hover:text-[#22D3EE] transition-colors"
            >
              {article.title}
            </AppLink>
          </h3>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
            {article.shortDescription}
          </p>
        </div>

        <div className="pt-3 border-t border-[#E2E8F0] dark:border-slate-800 flex items-center justify-between">
          <AppLink
            href={articleHref}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-[#22D3EE] hover:gap-2 transition-all whitespace-nowrap"
          >
            Read More
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </AppLink>
        </div>
      </div>
    </article>
  );
};

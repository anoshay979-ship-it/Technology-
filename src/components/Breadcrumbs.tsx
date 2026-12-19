import React from 'react';
import { AppLink } from '../context/RouterContext';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export const Breadcrumbs: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-2">
              {idx > 0 && (
                <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                  /
                </span>
              )}
              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className="text-slate-900 dark:text-slate-100 font-medium truncate max-w-[260px] sm:max-w-md"
                >
                  {item.label}
                </span>
              ) : (
                <AppLink
                  href={item.href}
                  className="hover:text-[#2563EB] dark:hover:text-[#22D3EE] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </AppLink>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

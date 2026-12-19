import React from 'react';
import { CATEGORIES } from '../data/categories';
import { SITE_CONFIG } from '../data/siteConfig';
import { AppLink } from '../context/RouterContext';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#0B1220] text-slate-600 dark:text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <AppLink
              href="/"
              className="inline-flex items-center gap-2.5 text-[#0B1220] dark:text-[#F8FAFC]"
            >
              <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <rect width="28" height="28" rx="6" fill="#0B1220" className="dark:fill-[#2563EB]" />
                <path
                  d="M7 9.5H21M14 9.5V20M9.5 14.5L14 10L18.5 14.5"
                  stroke="#22D3EE"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-display text-lg font-bold tracking-tight">TECHNEST</span>
            </AppLink>
            <p className="text-sm font-medium text-[#111827] dark:text-slate-200">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm leading-relaxed">
              {SITE_CONFIG.shortDescription}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Editorial contact:{' '}
              <a
                href={`mailto:${SITE_CONFIG.contactEmailPlaceholder}`}
                className="underline decoration-slate-300 dark:decoration-slate-700 hover:text-[#2563EB] dark:hover:text-[#22D3EE]"
              >
                {SITE_CONFIG.contactEmailPlaceholder}
              </a>
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-display text-sm font-semibold text-[#111827] dark:text-white mb-4">
              Publication
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <AppLink href="/" className="hover:text-[#2563EB] dark:hover:text-[#22D3EE] transition-colors">
                  Home
                </AppLink>
              </li>
              <li>
                <AppLink href="/articles" className="hover:text-[#2563EB] dark:hover:text-[#22D3EE] transition-colors">
                  All Articles
                </AppLink>
              </li>
              <li>
                <AppLink href="/search" className="hover:text-[#2563EB] dark:hover:text-[#22D3EE] transition-colors">
                  Search Guides
                </AppLink>
              </li>
              <li>
                <AppLink href="/about" className="hover:text-[#2563EB] dark:hover:text-[#22D3EE] transition-colors">
                  About Us
                </AppLink>
              </li>
              <li>
                <AppLink href="/contact" className="hover:text-[#2563EB] dark:hover:text-[#22D3EE] transition-colors">
                  Contact Us
                </AppLink>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h2 className="font-display text-sm font-semibold text-[#111827] dark:text-white mb-4">
              Categories
            </h2>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <AppLink
                    href={`/category/${category.slug}`}
                    className="hover:text-[#2563EB] dark:hover:text-[#22D3EE] transition-colors"
                  >
                    {category.name}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Standards */}
          <div>
            <h2 className="font-display text-sm font-semibold text-[#111827] dark:text-white mb-4">
              Policies &amp; Transparency
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <AppLink
                  href="/privacy-policy"
                  className="hover:text-[#2563EB] dark:hover:text-[#22D3EE] transition-colors"
                >
                  Privacy Policy
                </AppLink>
              </li>
              <li>
                <AppLink
                  href="/terms-and-conditions"
                  className="hover:text-[#2563EB] dark:hover:text-[#22D3EE] transition-colors"
                >
                  Terms and Conditions
                </AppLink>
              </li>
              <li>
                <AppLink
                  href="/affiliate-disclosure"
                  className="hover:text-[#2563EB] dark:hover:text-[#22D3EE] transition-colors"
                >
                  Affiliate Disclosure
                </AppLink>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  className="hover:text-[#2563EB] dark:hover:text-[#22D3EE] transition-colors"
                >
                  XML Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E2E8F0] dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>&copy; {year} TECHNEST. All rights reserved.</p>
          <p>English (US) · Independent Technology &amp; Accessory Buying Guides</p>
        </div>
      </div>
    </footer>
  );
};

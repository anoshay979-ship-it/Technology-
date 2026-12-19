import React, { useEffect, useState } from 'react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { AppLink, useRouter } from '../context/RouterContext';
import { useTheme } from '../context/ThemeContext';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Laptop Accessories', href: '/category/laptop-accessories' },
  { label: 'Computer Accessories', href: '/category/computer-accessories' },
  { label: 'Audio & Wireless', href: '/category/audio-wireless-gadgets' },
  { label: 'Smartphone Accessories', href: '/category/smartphone-accessories' },
  { label: 'Buying Guides', href: '/category/buying-guides' },
  { label: 'Technology Tips', href: '/category/technology-tips' },
];

export const Header: React.FC = () => {
  const { pathname, navigate } = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      navigate('/search');
    } else {
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    }
    setSearchOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] dark:border-slate-800 bg-white/95 dark:bg-[#0B1220]/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 xl:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <AppLink
          href="/"
          className="inline-flex items-center gap-2.5 text-[#0B1220] dark:text-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] rounded-sm"
          ariaLabel="TECHNEST Home"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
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

        {/* Zone 2: Primary Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-5 text-[13px] font-medium text-slate-600 dark:text-slate-300"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <AppLink
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#2563EB] dark:text-[#22D3EE] border-[#2563EB] dark:border-[#22D3EE]'
                    : 'border-transparent hover:text-[#111827] dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                {item.label}
              </AppLink>
            );
          })}
        </nav>

        {/* Zone 3: Search & Theme Controls + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label={searchOpen ? 'Close search bar' : 'Open search'}
            aria-expanded={searchOpen}
            className="inline-flex items-center gap-2 px-3 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Search className="w-4 h-4 text-[#2563EB] dark:text-[#22D3EE]" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors cursor-pointer shrink-0"
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Sun className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0F172A]">
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            aria-label="Search TECHNEST articles"
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-3"
          >
            <Search className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search laptop stands, USB-C hubs, wireless mice, earbuds..."
              autoFocus
              className="flex-1 bg-white dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 rounded-lg px-3.5 py-2 text-sm text-[#111827] dark:text-[#F8FAFC] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
            <button
              type="submit"
              className="px-4 py-2 min-h-[40px] text-sm font-medium rounded-lg bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Find Guides
            </button>
          </form>
        </div>
      )}

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="xl:hidden border-t border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#0B1220] max-h-[calc(100vh-4rem)] overflow-y-auto"
        >
          <div className="px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <AppLink
                  key={item.href}
                  href={item.href}
                  className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#22D3EE]/10 dark:text-[#22D3EE]'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </AppLink>
              );
            })}
            <div className="pt-3 mt-3 border-t border-[#E2E8F0] dark:border-slate-800 grid grid-cols-2 gap-2">
              <AppLink
                href="/articles"
                className="px-3 py-2 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                All Articles
              </AppLink>
              <AppLink
                href="/about"
                className="px-3 py-2 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                About Us
              </AppLink>
              <AppLink
                href="/contact"
                className="px-3 py-2 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Contact
              </AppLink>
              <AppLink
                href="/search"
                className="px-3 py-2 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Search Site
              </AppLink>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};

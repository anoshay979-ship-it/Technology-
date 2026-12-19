import React, { Suspense, lazy } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { RouterProvider, useRouter } from './context/RouterContext';
import { ThemeProvider } from './context/ThemeContext';
import { getArticleBySlug } from './data/articles';
import { getCategoryBySlug } from './data/categories';
import { HomePage } from './pages/HomePage';

// Lazy-load secondary routes so the initial JS payload stays lean
const ArticlePage = lazy(() =>
  import('./pages/ArticlePage').then((m) => ({ default: m.ArticlePage }))
);
const ArticlesIndexPage = lazy(() =>
  import('./pages/ArticlesIndexPage').then((m) => ({ default: m.ArticlesIndexPage }))
);
const CategoryPage = lazy(() =>
  import('./pages/CategoryPage').then((m) => ({ default: m.CategoryPage }))
);
const SearchPage = lazy(() =>
  import('./pages/SearchPage').then((m) => ({ default: m.SearchPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);
const AboutPage = lazy(() =>
  import('./pages/TrustPages').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/TrustPages').then((m) => ({ default: m.ContactPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/TrustPages').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/TrustPages').then((m) => ({ default: m.TermsPage }))
);
const AffiliateDisclosurePage = lazy(() =>
  import('./pages/TrustPages').then((m) => ({ default: m.AffiliateDisclosurePage }))
);

function RouteFallback() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="h-8 w-56 rounded bg-slate-200 dark:bg-slate-800 animate-pulse mb-4" />
      <div className="h-4 w-full max-w-xl rounded bg-slate-200 dark:bg-slate-800 animate-pulse" />
    </div>
  );
}

function PageView() {
  const { pathname } = useRouter();
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (cleanPath === '/') {
    return <HomePage />;
  }
  if (cleanPath === '/articles') {
    return <ArticlesIndexPage />;
  }
  if (cleanPath === '/search') {
    return <SearchPage />;
  }
  if (cleanPath === '/about') {
    return <AboutPage />;
  }
  if (cleanPath === '/contact') {
    return <ContactPage />;
  }
  if (cleanPath === '/privacy-policy') {
    return <PrivacyPolicyPage />;
  }
  if (cleanPath === '/terms-and-conditions') {
    return <TermsPage />;
  }
  if (cleanPath === '/affiliate-disclosure') {
    return <AffiliateDisclosurePage />;
  }

  if (cleanPath.startsWith('/category/')) {
    const slug = cleanPath.replace('/category/', '');
    const category = getCategoryBySlug(slug);
    if (category) {
      return <CategoryPage category={category} />;
    }
  }

  if (cleanPath.startsWith('/articles/')) {
    const slug = cleanPath.replace('/articles/', '');
    const article = getArticleBySlug(slug);
    if (article) {
      return <ArticlePage article={article} />;
    }
  }

  return <NotFoundPage />;
}

export default function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#111827] dark:bg-[#0B1220] dark:text-[#F8FAFC] transition-colors duration-150">
          <Header />
          <main className="flex-1">
            <Suspense fallback={<RouteFallback />}>
              <PageView />
            </Suspense>
          </main>
          <Footer />
        </div>
      </RouterProvider>
    </ThemeProvider>
  );
}

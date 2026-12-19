import type { StaticPageMeta } from '../types/blog';

export const SITE_CONFIG = {
  brandName: 'TECHNEST',
  tagline: 'Explore Smarter. Choose Better. Live Connected.',
  shortDescription:
    'An independent technology publication covering laptop setups, desk accessories, wireless devices, and practical buying guides.',
  defaultLocale: 'en_US',
  language: 'en-US',
  contactEmailPlaceholder: 'editorial@technest.example',
  fallbackOrigin: 'https://technest.example',
  heroImage: '/src/assets/images/hero_tech_workspace_1797597575560.webp',
  analytics: {
    // Configure via VITE_GA_MEASUREMENT_ID in environment variables when ready
    gaMeasurementIdPlaceholder: 'G-XXXXXXXXXX',
    adsenseClientPlaceholder: 'ca-pub-XXXXXXXXXXXXXXXX',
  },
  socialLinks: [
    { label: 'About TECHNEST', href: '/about' },
    { label: 'Contact Editorial', href: '/contact' },
    { label: 'Affiliate Disclosure', href: '/affiliate-disclosure' },
  ],
};

export const STATIC_PAGES: Record<string, StaticPageMeta> = {
  '/': {
    path: '/',
    title: 'TECHNEST – Explore Smarter. Choose Better. Live Connected.',
    metaDescription:
      'Explore practical technology tips, laptop and smartphone accessories, honest product comparisons, and expert buying guides at TECHNEST.',
    h1: 'Discover Smarter Tech. Make Better Choices.',
    robots: 'index, follow',
  },
  '/articles': {
    path: '/articles',
    title: 'All Technology Articles & Guides – TECHNEST',
    metaDescription:
      'Browse every buying guide, accessory comparison, and workspace setup tutorial published on TECHNEST.',
    h1: 'All Technology Articles & Buying Guides',
    robots: 'index, follow',
  },
  '/search': {
    path: '/search',
    title: 'Search Technology Guides & Articles – TECHNEST',
    metaDescription:
      'Search TECHNEST articles on laptop stands, USB-C hubs, wireless mice, earbuds, and desk setups.',
    h1: 'Search TECHNEST',
    robots: 'noindex, follow',
  },
  '/about': {
    path: '/about',
    title: 'About Us – TECHNEST',
    metaDescription:
      'Learn about TECHNEST’s mission to help students, professionals, and everyday buyers understand hardware specifications and choose reliable tech accessories.',
    h1: 'About TECHNEST',
    robots: 'index, follow',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact Us – TECHNEST',
    metaDescription:
      'Get in touch with the TECHNEST editorial team for corrections, topic suggestions, or general inquiries.',
    h1: 'Contact TECHNEST',
    robots: 'index, follow',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    title: 'Privacy Policy – TECHNEST',
    metaDescription:
      'Read the TECHNEST Privacy Policy template covering website analytics, cookies, newsletter signups, and contact form data handling.',
    h1: 'Privacy Policy',
    robots: 'index, follow',
  },
  '/terms-and-conditions': {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions – TECHNEST',
    metaDescription:
      'Review the Terms and Conditions governing informational content, external links, and site usage on TECHNEST.',
    h1: 'Terms and Conditions',
    robots: 'index, follow',
  },
  '/affiliate-disclosure': {
    path: '/affiliate-disclosure',
    title: 'Affiliate Disclosure – TECHNEST',
    metaDescription:
      'Understand how TECHNEST maintains editorial independence and how future affiliate links may support our publication.',
    h1: 'Affiliate Disclosure',
    robots: 'index, follow',
  },
};

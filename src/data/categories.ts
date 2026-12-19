import type { Category, CategorySlug } from '../types/blog';

export const CATEGORIES: Category[] = [
  {
    slug: 'laptop-accessories',
    name: 'Laptop Accessories',
    navLabel: 'Laptop Accessories',
    h1: 'Laptop Accessories',
    description:
      'Ergonomic stands, portable lap desks, power adapters, and essential add-ons designed to improve comfort and daily mobility.',
    intro:
      'Choosing the right laptop accessories turns a cramped portable screen into a comfortable workstation. Explore practical buying frameworks for desk stands, bed lap desks, and student travel kits.',
    seoTitle: 'Laptop Accessories Guides & Buying Tips – TECHNEST',
    metaDescription:
      'Compare laptop stands, portable lap desks, and student laptop gear with practical buying guides from TECHNEST.',
    image: {
      src: '/src/assets/images/cat_laptop_accessories_1797650876686.webp',
      alt: 'Flat-lay of laptop travel accessories including a slate protective sleeve, folding leather stand, USB-C power adapter, aluminum stylus, and microfiber cloth',
    },
  },
  {
    slug: 'computer-accessories',
    name: 'Computer Accessories',
    navLabel: 'Computer Accessories',
    h1: 'Computer Accessories',
    description:
      'Input devices, connectivity hubs, docking stations, and peripheral comparisons built for reliable desktop workflows.',
    intro:
      'Desktop and hybrid setups depend on reliable peripherals. Read clear technical breakdowns comparing USB-C hubs against docking stations and Bluetooth mice against 2.4 GHz wireless receivers.',
    seoTitle: 'Computer Accessories & Peripherals Guides – TECHNEST',
    metaDescription:
      'Understand USB-C hubs, docking stations, wireless mice, and computer peripherals with clear comparisons on TECHNEST.',
    image: {
      src: '/src/assets/images/cat_computer_accessories_1797650876870.webp',
      alt: 'Compact aluminum mechanical keyboard with coiled braided USB-C cable, external matte-black SSD, and slim card reader dock on an ash-wood desk',
    },
  },
  {
    slug: 'audio-wireless-gadgets',
    name: 'Audio & Wireless Gadgets',
    navLabel: 'Audio & Wireless',
    h1: 'Audio & Wireless Gadgets',
    description:
      'Wireless earbuds, Bluetooth connectivity standards, active noise cancellation, and portable audio considerations.',
    intro:
      'Wireless audio specifications can hide meaningful trade-offs in battery longevity, codec support, and microphone clarity. Learn which wireless features actually improve everyday listening and calls.',
    seoTitle: 'Audio & Wireless Gadgets Guides – TECHNEST',
    metaDescription:
      'Learn how to evaluate wireless earbuds, Bluetooth audio specs, ANC, and battery life with TECHNEST buying guides.',
    image: {
      src: '/src/assets/images/cat_audio_wireless_1797650877357.webp',
      alt: 'Matte charcoal over-ear noise-canceling headphones on a brushed aluminum stand beside a compact Bluetooth speaker on a limestone shelf',
    },
  },
  {
    slug: 'smartphone-accessories',
    name: 'Smartphone Accessories',
    navLabel: 'Smartphone Accessories',
    h1: 'Smartphone Accessories',
    description:
      'Multi-device USB-C GaN charging, portable audio companions, and cross-device accessories for modern phones.',
    intro:
      'Modern smartphones share charging, audio, and USB-C standards with laptops and tablets. Explore accessories that work seamlessly across your phone and computer without cluttering your bag.',
    seoTitle: 'Smartphone Accessories & Cross-Device Gear – TECHNEST',
    metaDescription:
      'Discover cross-device smartphone accessories including wireless earbuds, USB-C hubs, and compact GaN chargers on TECHNEST.',
    image: {
      src: '/src/assets/images/smartphone_accessories_flatlay_1797598442511.webp',
      alt: 'Matte dark smartphone arranged beside a compact USB-C fast charger, braided USB-C cable, magnetic wireless charging pad, and earbuds case',
    },
  },
  {
    slug: 'buying-guides',
    name: 'Buying Guides',
    navLabel: 'Buying Guides',
    h1: 'Technology Buying Guides',
    description:
      'Structured pre-purchase checklists and feature comparisons to help you buy the right hardware the first time.',
    intro:
      'Before purchasing new tech hardware, knowing which specifications matter—and which marketing terms to ignore—saves both money and frustration. Browse our detailed buying frameworks below.',
    seoTitle: 'Tech Accessory Buying Guides & Checklists – TECHNEST',
    metaDescription:
      'Make smarter purchasing decisions with structured TECHNEST buying guides for laptop stands, USB-C hubs, mice, and earbuds.',
    image: {
      src: '/src/assets/images/buying_guides_editorial_1797598439865.webp',
      alt: 'Overhead flat-lay of an aluminum laptop stand, USB-C hub, wireless mouse, wireless earbuds, and braided cable',
    },
  },
  {
    slug: 'technology-tips',
    name: 'Technology Tips',
    navLabel: 'Technology Tips',
    h1: 'Technology Tips & Setup Tutorials',
    description:
      'Actionable workspace ergonomics, cable organization, connectivity troubleshooting, and productivity workflows.',
    intro:
      'Small adjustments to screen height, cable routing, and wireless pairing make daily work noticeably smoother. Explore practical technology tips and clean desk setup tutorials.',
    seoTitle: 'Practical Technology Tips & Desk Setup Guides – TECHNEST',
    metaDescription:
      'Improve ergonomics, workspace cleanliness, and everyday device reliability with practical technology tips from TECHNEST.',
    image: {
      src: '/src/assets/images/technology_tips_workspace_1797598440290.webp',
      alt: 'Bright home office workspace featuring an elevated laptop, external display, task lamp, and neat edge cable clips',
    },
  },
];

export const CATEGORY_MAP: Record<CategorySlug, Category> = CATEGORIES.reduce(
  (acc, category) => {
    acc[category.slug] = category;
    return acc;
  },
  {} as Record<CategorySlug, Category>
);

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

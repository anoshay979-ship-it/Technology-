import type { KeywordCluster } from '../types/blog';

/**
 * Editable Keyword Research & Topic Cluster Registry
 * --------------------------------------------------------------------------
 * Seed keyword targets organized by topic cluster.
 * Update this file later with verified metrics from Google Keyword Planner,
 * Google Trends, Ahrefs, or Semrush. Search volumes and difficulty scores
 * are intentionally omitted until verified with external research tools.
 */
export const KEYWORD_CLUSTERS: KeywordCluster[] = [
  {
    id: 'laptop-stand',
    name: 'Laptop Stand Cluster',
    pillarTopic: 'Ergonomic Laptop Stands for Desk & Bed Use',
    seedKeywords: [
      'how to choose a laptop stand',
      'best laptop stand for desk setup',
      'laptop stand for bed',
      'adjustable laptop stand benefits',
      'laptop stand for students',
    ],
    notes: 'Seed targets focused on informational and commercial-investigation intent.',
    lastUpdated: '2026-12-01',
  },
  {
    id: 'usbc-hub',
    name: 'USB-C Hub Cluster',
    pillarTopic: 'USB-C Connectivity, Hubs & Docking Stations',
    seedKeywords: [
      'USB-C hub vs docking station',
      'how to choose a USB-C hub',
      'USB-C hub for laptop',
      'USB-C hub features explained',
      'docking station vs USB-C adapter',
    ],
    notes: 'Targets comparison and technical specification questions around Power Delivery and DisplayPort Alt Mode.',
    lastUpdated: '2026-12-01',
  },
  {
    id: 'wireless-mouse',
    name: 'Wireless Mouse Cluster',
    pillarTopic: 'Bluetooth vs 2.4 GHz Wireless Peripherals',
    seedKeywords: [
      'Bluetooth mouse vs wireless mouse',
      'wireless mouse for laptop',
      'how to choose a computer mouse',
      'Bluetooth mouse benefits',
    ],
    notes: 'Targets compatibility, latency, and portability buyers.',
    lastUpdated: '2026-12-01',
  },
  {
    id: 'laptop-setup',
    name: 'Laptop Setup Cluster',
    pillarTopic: 'Student & Productive Home Office Desk Setups',
    seedKeywords: [
      'essential laptop accessories for students',
      'accessories for a productive desk setup',
      'laptop desk setup accessories',
      'simple home office technology accessories',
    ],
    notes: 'Hub cluster connecting stand, hub, mouse, and desk organization articles.',
    lastUpdated: '2026-12-01',
  },
  {
    id: 'wireless-earbuds',
    name: 'Wireless Earbuds Cluster',
    pillarTopic: 'Wireless Audio & Earbud Buying Criteria',
    seedKeywords: [
      'how to choose wireless earbuds',
      'wireless earbuds features explained',
      'Bluetooth earbuds buying guide',
    ],
    notes: 'Targets feature-level education (ANC, IP ratings, codecs, multipoint) without fabricated benchmarks.',
    lastUpdated: '2026-12-01',
  },
];

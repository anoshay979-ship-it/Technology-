import React, { useState } from 'react';
import { Check, Copy, ExternalLink, List, Mail, Share2 } from 'lucide-react';
import { ArticleCard, formatDisplayDate } from '../components/ArticleCard';
import { ArticleDiagram } from '../components/ArticleDiagram';
import { ArticleVisual } from '../components/ArticleVisual';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NewsletterSection } from '../components/NewsletterSection';
import { AppLink } from '../context/RouterContext';
import { getRelatedArticles } from '../data/articles';
import { CATEGORY_MAP } from '../data/categories';
import type { Article, ArticleBlockParagraph, ArticleContentBlock } from '../types/blog';
import { resolveBaseUrl } from '../utils/seo';

function renderParagraphWithLinks(block: ArticleBlockParagraph) {
  if (!block.links || block.links.length === 0) {
    return block.text;
  }

  return (
    <>
      <span>{block.text}</span>
      <span className="block mt-2 text-sm text-[#2563EB] dark:text-[#22D3EE]">
        Related:{' '}
        {block.links.map((link, idx) => (
          <React.Fragment key={link.href}>
            {idx > 0 && <span className="text-slate-400"> · </span>}
            {link.isExternal ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium underline decoration-[#2563EB]/40 hover:decoration-[#2563EB]"
              >
                {link.label}
              </a>
            ) : (
              <AppLink
                href={link.href}
                className="font-medium underline decoration-[#2563EB]/40 hover:decoration-[#2563EB]"
              >
                {link.label}
              </AppLink>
            )}
          </React.Fragment>
        ))}
      </span>
    </>
  );
}

function renderContentBlock(block: ArticleContentBlock, index: number) {
  if (block.type === 'paragraph') {
    return (
      <p key={index} className="text-base text-slate-700 dark:text-slate-300 leading-[1.75]">
        {renderParagraphWithLinks(block)}
      </p>
    );
  }

  if (block.type === 'list') {
    const ListTag = block.ordered ? 'ol' : 'ul';
    return (
      <ListTag
        key={index}
        className={`space-y-3 pl-5 text-base text-slate-700 dark:text-slate-300 leading-relaxed ${
          block.ordered ? 'list-decimal' : 'list-disc'
        }`}
      >
        {block.items.map((item, idx) => (
          <li key={idx}>
            {item.lead && (
              <strong className="font-semibold text-[#111827] dark:text-[#F8FAFC]">
                {item.lead}{' '}
              </strong>
            )}
            <span>{item.text}</span>
          </li>
        ))}
      </ListTag>
    );
  }

  if (block.type === 'table') {
    return (
      <div
        key={index}
        className="my-6 overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#111B2E]"
      >
        <table className="w-full text-left border-collapse text-sm tabular-nums">
          <caption className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 border-b border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0B1220]">
            {block.caption}
          </caption>
          <thead>
            <tr className="border-b border-[#E2E8F0] dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60">
              {block.headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="px-4 py-3 font-display font-semibold text-[#111827] dark:text-[#F8FAFC] whitespace-nowrap"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] dark:divide-slate-800">
            {block.rows.map((row, rIdx) => (
              <tr key={rIdx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`px-4 py-3 align-top ${
                      cIdx === 0
                        ? 'font-medium text-[#111827] dark:text-[#F8FAFC]'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (block.type === 'callout') {
    return (
      <aside
        key={index}
        className="my-6 rounded-xl border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#111B2E] p-5 sm:p-6 space-y-1.5"
      >
        <p className="font-display text-sm font-semibold text-[#2563EB] dark:text-[#22D3EE]">
          {block.title}
        </p>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          {block.text}
        </p>
      </aside>
    );
  }

  return null;
}

export const ArticlePage: React.FC<{ article: Article }> = ({ article }) => {
  const [copied, setCopied] = useState(false);
  const category = CATEGORY_MAP[article.categorySlug];
  const related = getRelatedArticles(article);
  const articleUrl = `${resolveBaseUrl()}/articles/${article.slug}`;

  const tocItems = [
    ...article.sections.map((s) => ({ id: s.id, title: s.heading, level: s.level })),
    ...(article.faqs.length > 0
      ? [{ id: 'frequently-asked-questions', title: 'Frequently Asked Questions', level: 2 as const }]
      : []),
    { id: 'conclusion', title: 'Conclusion', level: 2 as const },
  ];

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(articleUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const xShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(articleUrl)}`;
  const linkedInShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`;
  const mailShareUrl = `mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(`${article.shortDescription}\n\nRead on TECHNEST: ${articleUrl}`)}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16">
      <article className="space-y-10">
        {/* Article Header */}
        <header className="max-w-4xl space-y-5">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              ...(category
                ? [{ label: category.name, href: `/category/${category.slug}` }]
                : []),
              { label: article.title },
            ]}
          />

          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 tabular-nums">
            {category && (
              <AppLink
                href={`/category/${category.slug}`}
                className="font-semibold text-[#2563EB] dark:text-[#22D3EE] hover:underline"
              >
                {category.name}
              </AppLink>
            )}
            <span aria-hidden="true">·</span>
            <span>
              Published <time dateTime={article.publishedAt}>{formatDisplayDate(article.publishedAt)}</time>
            </span>
            {article.updatedAt && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  Updated <time dateTime={article.updatedAt}>{formatDisplayDate(article.updatedAt)}</time>
                </span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>{article.readingTimeMinutes} min read</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC] leading-[1.14]">
            {article.h1}
          </h1>

          <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {article.introduction}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] dark:border-slate-800">
            <div className="text-sm">
              <span className="font-semibold text-[#111827] dark:text-[#F8FAFC]">
                {article.authorName}
              </span>
              <span className="text-slate-400 mx-2" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-600 dark:text-slate-400">{article.authorRole}</span>
            </div>

            {/* Social Sharing Links */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 mr-1">
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                Share:
              </span>
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#111B2E] text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-[#2563EB] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy Link
                  </>
                )}
              </button>
              <a
                href={xShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3 py-1.5 min-h-[36px] rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#111B2E] text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-[#2563EB] transition-colors"
              >
                Post on X
              </a>
              <a
                href={linkedInShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3 py-1.5 min-h-[36px] rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#111B2E] text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-[#2563EB] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={mailShareUrl}
                className="inline-flex items-center gap-1 px-3 py-1.5 min-h-[36px] rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#111B2E] text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-[#2563EB] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                Email
              </a>
            </div>
          </div>
        </header>

        {/* Featured Visual */}
        <figure className="max-w-5xl space-y-2.5">
          <div className="aspect-[16/9] sm:aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#E2E8F0] dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
            <ArticleVisual article={article} priority sizes="(max-width: 1024px) 100vw, 960px" />
          </div>
          <figcaption className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {article.image?.caption || article.diagramCaption}
          </figcaption>
        </figure>

        {/* Asymmetric Editorial Reading Canvas (Main Body + Sticky Table of Contents Sidebar) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Table of Contents (Mobile collapsible / Desktop sticky rail) */}
          <aside className="lg:col-span-4 lg:order-2 lg:sticky lg:top-24 space-y-6">
            <nav
              aria-label="Table of contents"
              className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#111B2E] p-6 space-y-4"
            >
              <div className="flex items-center gap-2 text-sm font-display font-bold text-[#111827] dark:text-[#F8FAFC]">
                <List className="w-4 h-4 text-[#2563EB] dark:text-[#22D3EE]" aria-hidden="true" />
                <h2>Table of Contents</h2>
              </div>
              <ol className="space-y-2.5 text-sm">
                {tocItems.map((item) => (
                  <li key={item.id} className={item.level === 3 ? 'pl-4' : ''}>
                    <a
                      href={`#${item.id}`}
                      className="text-slate-600 dark:text-slate-300 hover:text-[#2563EB] dark:hover:text-[#22D3EE] transition-colors leading-snug block"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {/* Editorial Independence Note */}
            <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0F172A] p-5 space-y-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              <p className="font-semibold text-[#111827] dark:text-[#F8FAFC]">
                Editorial Transparency
              </p>
              <p>
                This guide focuses on hardware standards, ergonomics, and specification trade-offs. Read our{' '}
                <AppLink
                  href="/affiliate-disclosure"
                  className="underline hover:text-[#2563EB] dark:hover:text-[#22D3EE]"
                >
                  Affiliate Disclosure
                </AppLink>{' '}
                to learn how editorial independence is maintained.
              </p>
            </div>
          </aside>

          {/* Main Long-Form Prose Column (Optimal ~70ch measure) */}
          <div className="lg:col-span-8 lg:order-1 max-w-prose space-y-10">
            {article.sections.map((section, sectionIdx) => (
              <React.Fragment key={section.id}>
                <section id={section.id} className="scroll-mt-24 space-y-4">
                  {section.level === 2 ? (
                    <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC] pt-2">
                      {section.heading}
                    </h2>
                  ) : (
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC] pt-1">
                      {section.heading}
                    </h3>
                  )}
                  <div className="space-y-4">
                    {section.blocks.map((block, idx) => renderContentBlock(block, idx))}
                  </div>
                </section>

                {sectionIdx === 0 && article.diagramVariant && (
                  <figure className="my-8 space-y-2.5">
                    <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#E2E8F0] dark:border-slate-800 bg-[#0B1220]">
                      <ArticleDiagram
                        variant={article.diagramVariant}
                        title={article.diagramAlt || article.title}
                      />
                    </div>
                    {article.diagramCaption && (
                      <figcaption className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                        {article.diagramCaption}
                      </figcaption>
                    )}
                  </figure>
                )}
              </React.Fragment>
            ))}

            {/* FAQ Section */}
            {article.faqs.length > 0 && (
              <section
                id="frequently-asked-questions"
                className="scroll-mt-24 pt-6 border-t border-[#E2E8F0] dark:border-slate-800 space-y-6"
              >
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {article.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#111B2E] p-5 space-y-2"
                    >
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#111827] dark:text-[#F8FAFC]">
                        {faq.question}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Conclusion */}
            <section
              id="conclusion"
              className="scroll-mt-24 pt-6 border-t border-[#E2E8F0] dark:border-slate-800 space-y-3"
            >
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
                Conclusion
              </h2>
              <p className="text-base text-slate-700 dark:text-slate-300 leading-[1.75]">
                {article.conclusion}
              </p>
            </section>

            {/* Internal & External References */}
            <section className="pt-6 border-t border-[#E2E8F0] dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#111B2E] p-5 space-y-3">
                <h2 className="font-display text-base font-bold text-[#111827] dark:text-[#F8FAFC]">
                  Continue Reading on TECHNEST
                </h2>
                <ul className="space-y-3 text-sm">
                  {article.internalLinks.map((link) => (
                    <li key={link.slug} className="space-y-0.5">
                      <AppLink
                        href={`/articles/${link.slug}`}
                        className="font-medium text-[#2563EB] dark:text-[#22D3EE] hover:underline block"
                      >
                        {link.anchorText}
                      </AppLink>
                      <span className="text-xs text-slate-500 dark:text-slate-400 block">
                        {link.context}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#111B2E] p-5 space-y-3">
                <h2 className="font-display text-base font-bold text-[#111827] dark:text-[#F8FAFC]">
                  Standards &amp; Official Documentation
                </h2>
                <ul className="space-y-3 text-sm">
                  {article.externalReferences.map((ref) => (
                    <li key={ref.url} className="space-y-0.5">
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#2563EB] dark:text-[#22D3EE] hover:underline"
                      >
                        <span>{ref.title}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                      <span className="text-xs text-slate-500 dark:text-slate-400 block">
                        {ref.publisher}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section
          aria-labelledby="related-articles-heading"
          className="pt-10 border-t border-[#E2E8F0] dark:border-slate-800 space-y-8"
        >
          <h2
            id="related-articles-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]"
          >
            Related Guides
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <ArticleCard key={item.id} article={item} />
            ))}
          </div>
        </section>
      )}

      {/* Newsletter */}
      <NewsletterSection compact />
    </div>
  );
};

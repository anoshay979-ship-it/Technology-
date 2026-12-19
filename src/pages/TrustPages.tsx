import React, { useState } from 'react';
import { CheckCircle2, Info, Mail } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AppLink } from '../context/RouterContext';
import { SITE_CONFIG } from '../data/siteConfig';
import { getResponsiveSrcSet } from '../utils/images';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'About Us' },
        ]}
      />

      <header className="space-y-4 border-b border-[#E2E8F0] dark:border-slate-800 pb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
          About TECHNEST
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          {SITE_CONFIG.tagline}
        </p>
      </header>

      <figure className="space-y-2">
        <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#E2E8F0] dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
          <img
            src="/src/assets/images/about_editorial_studio_1797650879225.webp"
            srcSet={getResponsiveSrcSet('/src/assets/images/about_editorial_studio_1797650879225.webp', true)}
            sizes="(max-width: 896px) 100vw, 832px"
            alt="Sunlit independent technology research desk with a closed laptop, open sketch notebook, digital calipers, ceramic mug, hardware samples, and coiled USB-C cables"
            width={1200}
            height={670}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <figcaption className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          TECHNEST focuses on practical ergonomics, hardware standards, and clutter-free daily workspaces.
        </figcaption>
      </figure>

      <div className="space-y-8 text-base text-slate-700 dark:text-slate-300 leading-[1.75]">
        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-[#111827] dark:text-[#F8FAFC]">
            Our Mission
          </h2>
          <p>
            Buying everyday technology accessories—from laptop stands and USB-C hubs to wireless mice and earbuds—often means sorting through vague product titles and confusing specification sheets. TECHNEST exists to make those choices straightforward.
          </p>
          <p>
            We publish clear, practical buying guides, hardware comparisons, and workspace setup advice for students, remote professionals, and everyday buyers across the United States, United Kingdom, Canada, Australia, and beyond.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-[#111827] dark:text-[#F8FAFC]">
            Editorial Standards &amp; Honesty
          </h2>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong className="text-[#111827] dark:text-[#F8FAFC]">Specification Clarity Over Hype:</strong> We focus on real technical standards—such as USB Power Delivery wattage overhead, DisplayPort Alt Mode limits, and Bluetooth multipoint behavior—rather than marketing buzzwords.
            </li>
            <li>
              <strong className="text-[#111827] dark:text-[#F8FAFC]">No Fabricated Claims:</strong> We do not invent benchmark numbers, fake customer reviews, or claim hands-on laboratory testing where it has not taken place.
            </li>
            <li>
              <strong className="text-[#111827] dark:text-[#F8FAFC]">Transparent Monetization:</strong> Learn how potential future affiliate links support our editorial work on our{' '}
              <AppLink
                href="/affiliate-disclosure"
                className="text-[#2563EB] dark:text-[#22D3EE] underline"
              >
                Affiliate Disclosure
              </AppLink>{' '}
              page.
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{
    type: 'idle' | 'submitting' | 'success' | 'notice' | 'error';
    text: string;
  }>({ type: 'idle', text: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || message.trim().length < 10) {
      setStatus({
        type: 'error',
        text: 'Please provide your name, a valid email address, and a message of at least 10 characters.',
      });
      return;
    }

    setStatus({ type: 'submitting', text: '' });
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        setStatus({
          type: 'error',
          text: data.message || 'Unable to submit message right now.',
        });
        return;
      }

      if (data.configured === false) {
        setStatus({ type: 'notice', text: data.message });
      } else {
        setStatus({ type: 'success', text: data.message });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      }
    } catch {
      setStatus({
        type: 'error',
        text: 'Network error while validating your message. Please try again.',
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Contact Us' },
        ]}
      />

      <header className="space-y-3 border-b border-[#E2E8F0] dark:border-slate-800 pb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
          Contact TECHNEST
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
          Have a question about an accessory guide, spotted an error, or want to suggest a topic? Reach out using the form below or email{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmailPlaceholder}`}
            className="text-[#2563EB] dark:text-[#22D3EE] underline"
          >
            {SITE_CONFIG.contactEmailPlaceholder}
          </a>
          .
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-8 rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#111B2E] p-6 sm:p-8 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="contact-name" className="block text-sm font-medium text-[#111827] dark:text-[#F8FAFC]">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-sm text-[#111827] dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-email" className="block text-sm font-medium text-[#111827] dark:text-[#F8FAFC]">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-sm text-[#111827] dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-subject" className="block text-sm font-medium text-[#111827] dark:text-[#F8FAFC]">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Article question, correction, or topic suggestion"
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-sm text-[#111827] dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-message" className="block text-sm font-medium text-[#111827] dark:text-[#F8FAFC]">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your question or feedback here..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-sm text-[#111827] dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          {status.type === 'success' && (
            <div role="status" className="flex items-start gap-2 rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 p-3.5 text-sm text-emerald-800 dark:text-emerald-200">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{status.text}</span>
            </div>
          )}

          {status.type === 'notice' && (
            <div role="status" className="flex items-start gap-2 rounded-lg border border-cyan-200 dark:border-cyan-800 bg-cyan-50 dark:bg-slate-900 p-3.5 text-sm text-slate-800 dark:text-cyan-100">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#2563EB] dark:text-[#22D3EE]" aria-hidden="true" />
              <span>{status.text}</span>
            </div>
          )}

          {status.type === 'error' && (
            <p role="alert" className="text-sm text-rose-600 dark:text-rose-400">
              {status.text}
            </p>
          )}

          <button
            type="submit"
            disabled={status.type === 'submitting'}
            className="px-6 py-3 min-h-[44px] rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
          </button>
        </form>

        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#111B2E] p-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex items-center gap-2 font-display font-bold text-[#111827] dark:text-[#F8FAFC]">
              <Mail className="w-4 h-4 text-[#2563EB] dark:text-[#22D3EE]" aria-hidden="true" />
              <h2>Email Delivery Setup</h2>
            </div>
            <p className="leading-relaxed">
              This form validates submissions through <code className="font-mono-specs text-xs">/api/contact</code>. Live inbox delivery requires configuring an email service such as Resend (<code className="font-mono-specs text-xs">RESEND_API_KEY</code>) or a webhook endpoint (<code className="font-mono-specs text-xs">CONTACT_WEBHOOK_URL</code>) in your hosting environment variables.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Privacy Policy' },
        ]}
      />
      <header className="space-y-3 border-b border-[#E2E8F0] dark:border-slate-800 pb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
          Privacy Policy
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Last updated: December 2026 · Template for review and adaptation prior to commercial launch
        </p>
      </header>

      <div className="space-y-6 text-base text-slate-700 dark:text-slate-300 leading-[1.75]">
        <p className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#111B2E] p-4 text-sm">
          <strong>Important Notice:</strong> This Privacy Policy is provided as a general informational template. Before enabling analytics, advertising, or newsletter storage in production, review and update this document to accurately reflect your deployed services and applicable regional privacy laws (such as GDPR, CCPA/CPRA, UK GDPR, and Australian Privacy Principles).
        </p>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#111827] dark:text-[#F8FAFC]">
            1. Information You Voluntarily Provide
          </h2>
          <p>
            If you submit a contact inquiry or subscribe to a newsletter once an email provider is connected, we collect only the information you enter—such as your name, email address, and message—solely to respond to your inquiry or deliver requested updates.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#111827] dark:text-[#F8FAFC]">
            2. Browser Preferences &amp; Analytics
          </h2>
          <p>
            TECHNEST stores your light/dark appearance preference locally in your browser using <code className="font-mono-specs text-xs">localStorage</code>. If Google Analytics 4 or similar traffic measurement tools are enabled in your deployment environment, aggregated usage metrics (such as page views and referral sources) may be collected according to your configured consent and cookie settings.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#111827] dark:text-[#F8FAFC]">
            3. Third-Party Links &amp; Future Affiliate Partners
          </h2>
          <p>
            Articles on TECHNEST include links to external manufacturer documentation, standards bodies, and potentially future retail partners. External sites operate under their own privacy policies and terms.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#111827] dark:text-[#F8FAFC]">
            4. Contact Regarding Privacy
          </h2>
          <p>
            For questions about this policy or data requests, contact{' '}
            <a href={`mailto:${SITE_CONFIG.contactEmailPlaceholder}`} className="text-[#2563EB] dark:text-[#22D3EE] underline">
              {SITE_CONFIG.contactEmailPlaceholder}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
};

export const TermsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Terms and Conditions' },
        ]}
      />
      <header className="space-y-3 border-b border-[#E2E8F0] dark:border-slate-800 pb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
          Terms and Conditions
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Last updated: December 2026
        </p>
      </header>

      <div className="space-y-6 text-base text-slate-700 dark:text-slate-300 leading-[1.75]">
        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#111827] dark:text-[#F8FAFC]">
            1. Informational Purpose
          </h2>
          <p>
            All articles, hardware comparisons, setup guides, and ergonomics recommendations published on TECHNEST are provided for general informational and educational purposes. Always verify hardware compatibility, power ratings, and manufacturer safety documentation before purchasing or connecting equipment.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#111827] dark:text-[#F8FAFC]">
            2. Intellectual Property
          </h2>
          <p>
            Original articles, layouts, diagrams, and branding published on TECHNEST are owned by TECHNEST and may not be republished in full without permission. Short excerpts with clear attribution and a link back to the original page are welcome.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#111827] dark:text-[#F8FAFC]">
            3. External Websites
          </h2>
          <p>
            TECHNEST links to external standards organizations, support portals, and third-party resources for reader convenience. We are not responsible for the content, availability, or policies of external websites.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#111827] dark:text-[#F8FAFC]">
            4. Changes to Terms
          </h2>
          <p>
            We may update these Terms and Conditions as the website evolves. Continued use of TECHNEST indicates acceptance of the current published terms.
          </p>
        </section>
      </div>
    </div>
  );
};

export const AffiliateDisclosurePage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Affiliate Disclosure' },
        ]}
      />
      <header className="space-y-3 border-b border-[#E2E8F0] dark:border-slate-800 pb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
          Affiliate Disclosure
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Transparency on reader-supported links and editorial independence
        </p>
      </header>

      <div className="space-y-6 text-base text-slate-700 dark:text-slate-300 leading-[1.75]">
        <p>
          TECHNEST is designed to provide clear, helpful technology buying guides and accessory education. To support ongoing research, writing, and website hosting, TECHNEST may participate in affiliate marketing programs in the future.
        </p>
        <p>
          If affiliate links are included in an article or product comparison table, TECHNEST may earn a small commission when readers click those links and make a qualifying purchase—at <strong>no additional cost</strong> to the reader.
        </p>
        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#111827] dark:text-[#F8FAFC]">
            How We Separate Editorial Guidance from Affiliate Links
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Editorial explanations, buying criteria, and compatibility checklists are written independently to help readers understand what to look for before spending money.
            </li>
            <li>
              Participation in any affiliate program is never a guarantee of positive coverage, and no affiliate partnerships are implied until formally established and disclosed.
            </li>
            <li>
              When affiliate links or sponsored placements appear on the site in the future, they will be clearly labeled adjacent to the recommendation.
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { CheckCircle2, Info, Mail } from 'lucide-react';
import { AppLink } from '../context/RouterContext';

interface SubmitState {
  status: 'idle' | 'submitting' | 'success' | 'notice' | 'error';
  message: string;
}

export const NewsletterSection: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<SubmitState>({ status: 'idle', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setState({
        status: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    setState({ status: 'submitting', message: '' });
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        setState({
          status: 'error',
          message: data.message || 'Unable to process your request right now.',
        });
        return;
      }

      if (data.configured === false) {
        setState({
          status: 'notice',
          message: data.message,
        });
      } else {
        setState({
          status: 'success',
          message: data.message,
        });
        setEmail('');
      }
    } catch {
      setState({
        status: 'error',
        message: 'Network error while validating your request. Please try again.',
      });
    }
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className={`rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-[#0B1220] text-[#F8FAFC] ${
        compact ? 'p-6 sm:p-8' : 'p-8 sm:p-12'
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-3">
          <p className="text-xs font-medium tracking-wider text-[#22D3EE]">
            TECHNEST Briefing
          </p>
          <h2
            id="newsletter-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white"
          >
            Smarter buying guides, delivered when they matter
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            Receive practical accessory comparisons, workspace setup checklists, and newly published buying guides—without daily spam.
          </p>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col sm:flex-row gap-3">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <div className="relative flex-1">
              <Mail
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#22D3EE]"
              />
            </div>
            <button
              type="submit"
              disabled={state.status === 'submitting'}
              className="px-5 py-2.5 min-h-[44px] rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-sm font-semibold text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {state.status === 'submitting' ? 'Checking...' : 'Subscribe'}
            </button>
          </form>

          {state.status === 'success' && (
            <div
              role="status"
              className="flex items-start gap-2 text-xs text-emerald-300 bg-emerald-950/60 border border-emerald-800 rounded-lg p-3"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{state.message}</span>
            </div>
          )}

          {state.status === 'notice' && (
            <div
              role="status"
              className="flex items-start gap-2 text-xs text-cyan-200 bg-slate-900/90 border border-cyan-800/70 rounded-lg p-3 leading-relaxed"
            >
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#22D3EE]" aria-hidden="true" />
              <span>{state.message}</span>
            </div>
          )}

          {state.status === 'error' && (
            <p role="alert" className="text-xs text-rose-300">
              {state.message}
            </p>
          )}

          <p className="text-xs text-slate-400">
            By subscribing, you agree to our{' '}
            <AppLink href="/privacy-policy" className="underline hover:text-white">
              Privacy Policy
            </AppLink>
            . Email storage requires connecting a provider (Resend or webhook) in server configuration.
          </p>
        </div>
      </div>
    </section>
  );
};

import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="w-full border-t border-light-outline-variant bg-light-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1.5">
          <p className="font-display text-[28px] leading-tight font-medium text-light-on-surface">
            {PORTFOLIO_PROFILE.displayName}
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-light-on-surface-variant">
            <a
              href={`mailto:${PORTFOLIO_PROFILE.email}`}
              className="hover:text-light-primary transition-colors"
            >
              {PORTFOLIO_PROFILE.email}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={`tel:${PORTFOLIO_PROFILE.phone.replace(/\s+/g, '')}`}
              className="tabular-nums hover:text-light-primary transition-colors"
            >
              {PORTFOLIO_PROFILE.phone}
            </a>
            <span aria-hidden="true">·</span>
            <span>{PORTFOLIO_PROFILE.locationLine}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface text-[13px] font-semibold uppercase tracking-[0.08em] transition-colors duration-150 hover:border-light-primary hover:text-light-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-light-primary" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          <a
            href={`mailto:${PORTFOLIO_PROFILE.email}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary text-[13px] font-semibold uppercase tracking-[0.08em] transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Email Zeynep</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

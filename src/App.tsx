/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Copy, MessageCircle, Phone } from 'lucide-react';
import { TabletCard } from './components/TabletCard';
import { Brand, SHOP, TABLETS } from './data/tablets';

type BrandFilter = 'All' | Brand;
const FILTER_OPTIONS: BrandFilter[] = ['All', 'Samsung', 'Apple', 'Xiaomi'];

function fallbackCopyText(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export default function App() {
  const [copied, setCopied] = useState(false);
  const [activeBrand, setActiveBrand] = useState<BrandFilter>('All');
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  const handleCopyNumber = useCallback(async () => {
    let success = false;

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(SHOP.phoneDisplay);
        success = true;
      } catch {
        success = fallbackCopyText(SHOP.phoneDisplay);
      }
    } else {
      success = fallbackCopyText(SHOP.phoneDisplay);
    }

    if (success) {
      setCopied(true);
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = window.setTimeout(() => setCopied(false), 2200);
    }
  }, []);

  const filteredTablets =
    activeBrand === 'All'
      ? TABLETS
      : TABLETS.filter((item) => item.brand === activeBrand);

  return (
    <div className="min-h-screen flex flex-col text-[#f8fafc]">
      {/* Monumental 3D Header */}
      <header className="hero-stage border-b border-white/[0.08] px-5 pt-16 pb-20 sm:px-8 sm:pt-20 sm:pb-24">
        {/* Subtle atmospheric gold radial spotlight behind extruded title */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-12 h-72 w-[min(92vw,760px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(223,176,70,0.18)_0%,rgba(223,176,70,0.04)_52%,transparent_76%)] blur-2xl"
        />

        {/* Architectural perspective grid floor */}
        <div className="hero-perspective-floor" aria-hidden="true" />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
          <div className="title-3d-wrap">
            <h1 className="title-3d">{SHOP.owner}</h1>
          </div>

          <p className="font-display mt-5 text-[1.15rem] font-medium tracking-[0.06em] text-[#c7d4e8] sm:text-[1.35rem]">
            {SHOP.subtitle}
          </p>

          <a
            href={SHOP.phoneHref}
            className="font-display mt-6 inline-block text-[clamp(1.65rem,4.6vw,2.65rem)] font-bold tracking-[0.03em] text-[#f9e4a2] drop-shadow-[0_4px_18px_rgba(223,176,70,0.28)] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fae094] tabular-nums"
          >
            {SHOP.phoneDisplay}
          </a>

          {/* Three Raised 3D Action Buttons */}
          <div className="mt-9 flex w-full max-w-xl flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={SHOP.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-3d-gold"
            >
              <MessageCircle className="h-[19px] w-[19px]" aria-hidden="true" />
              WhatsApp
            </a>

            <a href={SHOP.phoneHref} className="btn-3d-gold">
              <Phone className="h-[19px] w-[19px]" aria-hidden="true" />
              Call
            </a>

            <button
              type="button"
              onClick={handleCopyNumber}
              aria-live="polite"
              className="btn-3d-navy"
            >
              {copied ? (
                <>
                  <Check className="h-[19px] w-[19px] text-[#7fe0b2]" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-[18px] w-[18px]" aria-hidden="true" />
                  Copy number
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Products Section */}
      <main className="mx-auto w-full max-w-[1200px] flex-1 px-5 py-16 sm:px-8 sm:py-20">
        <section aria-labelledby="products-heading">
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="products-heading"
                className="font-display text-[clamp(1.85rem,3.4vw,2.5rem)] font-bold tracking-tight text-white [text-wrap:balance]"
              >
                Our tablets
              </h2>
              <p className="mt-1.5 text-[0.95rem] text-[#9eb0cd]">
                {filteredTablets.length}{' '}
                {filteredTablets.length === 1 ? 'model' : 'models'} available to inquire
              </p>
            </div>

            {/* Interactive Brand Filter */}
            <div
              role="group"
              aria-label="Filter tablets by brand"
              className="flex flex-wrap items-center gap-1 self-start rounded-xl border border-white/10 bg-[#0b1630]/80 p-1 backdrop-blur-md sm:self-auto"
            >
              {FILTER_OPTIONS.map((brand) => {
                const isActive = activeBrand === brand;
                return (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => setActiveBrand(brand)}
                    aria-pressed={isActive}
                    className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-4 py-1.5 text-[0.86rem] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fae094] ${
                      isActive
                        ? 'bg-gradient-to-b from-[#f3d47d] to-[#d6a339] text-[#1a1202] shadow-[0_2px_10px_rgba(223,176,70,0.28)]'
                        : 'text-[#b7c6df] hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    {brand}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {filteredTablets.map((tablet) => (
              <TabletCard key={tablet.id} tablet={tablet} />
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-8 border-t border-white/[0.08] bg-[#030712]/70 px-5 py-12 text-center sm:px-8">
        <div className="mx-auto max-w-2xl">
          <p className="text-[0.9rem] leading-relaxed text-[#8c9db9]">
            {SHOP.footerDisclaimer}
          </p>
          <p className="font-display mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[1.02rem] font-semibold text-white">
            <span className="text-[#ecc667]">{SHOP.displayName}</span>
            <span aria-hidden="true" className="text-[#ecc667]/60">
              ·
            </span>
            <a
              href={SHOP.phoneHref}
              className="transition-colors hover:text-[#fae094] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fae094] tabular-nums"
            >
              {SHOP.phoneDisplay}
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

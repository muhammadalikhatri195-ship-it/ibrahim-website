import React, { useRef } from 'react';
import { MessageCircle } from 'lucide-react';
import { TabletProduct, getProductWhatsAppUrl } from '../data/tablets';

interface TabletCardProps {
  tablet: TabletProduct;
}

export function TabletCard({ tablet }: TabletCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const frameRef = useRef<number | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * 18;
    const rotateX = (0.5 - py) * 14;
    const gx = `${(px * 100).toFixed(1)}%`;
    const gy = `${(py * 100).toFixed(1)}%`;

    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      el.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
      el.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
      el.style.setProperty('--gx', gx);
      el.style.setProperty('--gy', gy);
      el.style.setProperty('--glare-opacity', '1');
    });
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--glare-opacity', '0');
  };

  const depthSlices = [
    { z: tablet.depth / 2 - 2, bg: tablet.metalLight, opacity: 0.92 },
    { z: tablet.depth / 2 - 4, bg: tablet.metalMid, opacity: 0.95 },
    { z: tablet.depth / 2 - 6, bg: tablet.metalMid, opacity: 0.92 },
    { z: tablet.depth / 2 - 8, bg: tablet.metalDark, opacity: 0.95 },
    { z: -tablet.depth / 2 + 1.5, bg: tablet.metalDark, opacity: 0.98 },
  ];

  const tabletVars = {
    '--tab-w': `${tablet.width}px`,
    '--tab-h': `${tablet.height}px`,
    '--tab-d': `${tablet.depth}px`,
    '--tab-bezel': `${tablet.bezel}px`,
    '--tab-radius': `${tablet.radius}px`,
    '--tab-rx': `${tablet.rotateX}deg`,
    '--tab-ry': `${tablet.rotateY}deg`,
    '--tab-rz': `${tablet.rotateZ}deg`,
    '--tab-metal-light': tablet.metalLight,
    '--tab-metal-mid': tablet.metalMid,
    '--tab-metal-dark': tablet.metalDark,
    '--tab-rim': tablet.rim,
    '--screen-bg': tablet.screenBg,
    '--float-duration': `${tablet.floatDuration}s`,
    '--float-delay': `${tablet.floatDelay}s`,
  } as React.CSSProperties;

  return (
    <div className="tablet-card-perspective h-full">
      <article
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="tablet-card flex h-full flex-col p-6"
      >
        <div className="tablet-card-inner flex h-full flex-col">
          {/* 3D CSS Tablet Showcase Stage */}
          <div className="tablet-stage mb-5" style={tabletVars} aria-hidden="true">
            {/* Soft colored display glow behind the floating device */}
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-85"
              style={{ background: tablet.halo }}
            />

            {/* Synchronized floor shadow beneath the hovering tablet */}
            <div className="tablet-floor-shadow" />

            {/* Floating solid 3D tablet */}
            <div className="tablet-float-wrapper">
              <div className="tablet-3d-body">
                {/* Back chassis face */}
                <div className="tablet-face tablet-back" />

                {/* Layered rounded corner slices for convincing solid thickness */}
                {depthSlices.map((slice, idx) => (
                  <div
                    key={idx}
                    className="tablet-depth-slice"
                    style={{
                      transform: `translateZ(${slice.z}px)`,
                      background: slice.bg,
                      opacity: slice.opacity,
                    }}
                  />
                ))}

                {/* Solid extruded aluminum edges */}
                <div className="tablet-face tablet-side-right">
                  <span className="tablet-hw-btn top-[18%] h-[18px]" />
                  <span className="tablet-hw-btn top-[36%] h-[28px]" />
                </div>
                <div className="tablet-face tablet-side-left" />
                <div className="tablet-face tablet-side-top">
                  <span className="tablet-hw-btn-top" />
                </div>
                <div className="tablet-face tablet-side-bottom">
                  <span className="tablet-usbc" />
                </div>

                {/* Front bezel & glowing gradient screen */}
                <div className="tablet-face tablet-front">
                  {/* Camera lens dot positioned naturally */}
                  {!tablet.hasNotch && (
                    <span
                      className="tablet-front-camera"
                      style={{ top: `${Math.max(2, (tablet.bezel - 4) / 2)}px` }}
                    />
                  )}

                  <div className="tablet-screen">
                    {/* Optional slim top notch with dual lens dot for Ultra flagship */}
                    {tablet.hasNotch && (
                      <div className="absolute left-1/2 top-0 z-10 flex h-[7px] w-[32px] -translate-x-1/2 items-center justify-center gap-1 rounded-b-[5px] bg-[#070a11]">
                        <span className="h-[3px] w-[3px] rounded-full bg-[#3f64b8]" />
                        <span className="h-[2.5px] w-[2.5px] rounded-full bg-[#1e2d4f]" />
                      </div>
                    )}

                    {/* Layered atmospheric wallpaper orbs */}
                    <div
                      className="tablet-screen-orb -left-[20%] -top-[18%] h-[85%] w-[85%]"
                      style={{ background: tablet.screenOrbA }}
                    />
                    <div
                      className="tablet-screen-orb -bottom-[24%] -right-[18%] h-[90%] w-[90%]"
                      style={{ background: tablet.screenOrbB }}
                    />

                    {/* Subtle minimalist wallpaper geometric arc */}
                    <div className="absolute -bottom-[28%] left-[8%] h-[86%] w-[110%] rounded-full border border-white/20 bg-white/[0.04]" />
                    <div className="absolute -right-[24%] top-[16%] h-[68%] w-[68%] rounded-full border border-white/15" />

                    {/* Crisp screen clock readout */}
                    <div className="relative z-[2] flex h-full flex-col justify-between p-3">
                      <div className="flex items-center justify-end gap-1 opacity-75">
                        <span className="h-[3px] w-[8px] rounded-full bg-white/85" />
                        <span className="h-[4px] w-[10px] rounded-[1px] border border-white/80" />
                      </div>
                      <div className="my-auto text-center">
                        <span className="font-display block text-[1.15rem] font-semibold tracking-tight text-white/90 drop-shadow-sm tabular-nums">
                          {tablet.screenTime}
                        </span>
                      </div>
                      <div className="mx-auto h-[2.5px] w-[30%] rounded-full bg-white/75" />
                    </div>

                    {/* Diagonal reflective glass sheen */}
                    <div className="tablet-screen-glare" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details — consistent hierarchy across all cards */}
          <div className="flex flex-1 flex-col">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#ecc667]">
              {tablet.brand}
            </span>
            <h3 className="font-display mt-1 text-[1.28rem] font-bold leading-snug tracking-tight text-white">
              {tablet.model}
            </h3>

            {/* Unboxed metadata specs with typographic separators */}
            <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.9rem] leading-relaxed text-[#bcc8dd]">
              {tablet.specs.map((spec, idx) => (
                <React.Fragment key={spec}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[#ecc667]/65">
                      ·
                    </span>
                  )}
                  <span className="tabular-nums">{spec}</span>
                </React.Fragment>
              ))}
            </p>

            {/* Bottom aligned price & direct WhatsApp inquiry */}
            <div className="mt-auto flex items-end justify-between gap-4 border-t border-white/10 pt-5">
              <div>
                <span className="block text-[0.72rem] font-medium text-[#8c9db9]">
                  Price
                </span>
                <span className="font-display text-[1.48rem] font-bold leading-none tracking-tight text-white tabular-nums">
                  {tablet.price}
                </span>
              </div>
              <a
                href={getProductWhatsAppUrl(tablet)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ask Ibrahim on WhatsApp about ${tablet.brand} ${tablet.model}`}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[10px] border border-[#ecc667]/35 bg-[#ecc667]/10 px-3.5 py-2 text-[0.82rem] font-semibold text-[#fae094] transition-colors hover:border-[#fae094]/70 hover:bg-[#ecc667]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fae094]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Inquire
              </a>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

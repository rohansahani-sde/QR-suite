import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Hero({ onScrollToGenerator, heroDataUrl }) {
  const heroRef = useRef(null);
  const blob1Ref = useRef(null);
  const blob2Ref = useRef(null);
  const blob3Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.5 });
      tl.fromTo('.hero-label', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' })
        .fromTo('.hero-title', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }, '-=0.3')
        .fromTo('.hero-sub', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.5')
        .fromTo('.hero-cta', { y: 20, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.1, ease: 'back.out(1.7)' }, '-=0.4')
        .fromTo('.hero-qr-wrap', { scale: 0.8, opacity: 0, rotation: -5 }, { scale: 1, opacity: 1, rotation: 0, duration: 1.1, ease: 'back.out(1.2)' }, '-=0.6');

      gsap.to(blob1Ref.current, { x: 40, y: -50, rotation: 30, duration: 8, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      gsap.to(blob2Ref.current, { x: -30, y: 40, rotation: -20, duration: 10, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2 });
      gsap.to(blob3Ref.current, { x: 20, y: 30, rotation: 15, duration: 7, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1 });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Animate the mirror image when it updates
  useEffect(() => {
    if (!heroDataUrl) return;
    const img = document.getElementById('hero-qr-img');
    if (!img) return;
    gsap.fromTo(img, { scale: 0.93, opacity: 0.5 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.3)' });
  }, [heroDataUrl]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Floating blobs */}
      <div ref={blob1Ref} className="gradient-blob w-96 h-96 bg-sage-300 top-10 -left-24 animate-float" />
      <div ref={blob2Ref} className="gradient-blob w-72 h-72 bg-sage-200 bottom-20 right-10 animate-float-slow" />
      <div ref={blob3Ref} className="gradient-blob w-48 h-48 bg-sage-400 top-1/2 right-1/3 animate-float-slower opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
        {/* Left */}
        <div className="space-y-8">
          <div className="hero-label section-label w-fit">
            <span className="w-2 h-2 rounded-full bg-sage-500 animate-pulse" />
            Premium QR Generator
          </div>

          <h1 className="hero-title font-display font-black text-5xl sm:text-6xl xl:text-7xl text-charcoal leading-[1.05] tracking-tight text-balance">
            Generate{' '}
            <span className="text-gradient">Beautiful</span>
            <br />QR Codes
          </h1>

          <p className="hero-sub text-charcoal/60 text-lg sm:text-xl max-w-lg leading-relaxed">
            Create QR codes for websites, contacts, locations, emails, SMS and more.{' '}
            <span className="text-sage-600 font-semibold">Instant. Beautiful. Free.</span>
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="hero-cta btn-primary text-base" onClick={onScrollToGenerator}>
              Start Generating
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M3 9h12M11 5l4 4-4 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <a href="https://digitalheroesco.com" target="_blank" rel="noopener noreferrer" className="hero-cta btn-secondary text-base">
              Built for Digital Heroes
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 12L12 2M12 2H6M12 2v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-8 pt-4">
            {[{ val: '7', label: 'QR Types' }, { val: '∞', label: 'Generations' }, { val: '100%', label: 'Free' }].map((s) => (
              <div key={s.label} className="hero-cta">
                <div className="text-3xl font-black text-charcoal">{s.val}</div>
                <div className="text-sm text-charcoal/50 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — live mirror of Generator QR (img, not canvas) */}
        <div className="hero-qr-wrap flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-4xl bg-gradient-to-br from-sage-300/40 to-sage-500/20 blur-xl scale-110" />
            <div className="relative card p-6 sm:p-8 flex flex-col items-center gap-5 shadow-[0_30px_80px_rgba(92,137,99,0.2)]">
              <div className="flex items-center gap-2 text-sm font-semibold text-sage-600">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Live Preview
              </div>

              {heroDataUrl ? (
                <img
                  id="hero-qr-img"
                  src={heroDataUrl}
                  alt="Live QR code preview"
                  className="rounded-2xl block w-64 h-64 sm:w-[280px] sm:h-[280px] max-w-full object-contain"
                  style={{ imageRendering: 'pixelated' }}
                />
              ) : (
                /* Skeleton before first render */
                <div className="rounded-2xl bg-sage-100 animate-pulse flex items-center justify-center w-64 h-64 sm:w-[280px] sm:h-[280px] max-w-full">
                  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="opacity-20">
                    <rect x="4" y="4" width="24" height="24" rx="3" fill="#5c8963" />
                    <rect x="36" y="4" width="24" height="24" rx="3" fill="#5c8963" />
                    <rect x="4" y="36" width="24" height="24" rx="3" fill="#5c8963" />
                    <rect x="38" y="38" width="8" height="8" fill="#5c8963" />
                    <rect x="50" y="38" width="8" height="8" fill="#5c8963" />
                    <rect x="38" y="50" width="8" height="8" fill="#5c8963" />
                    <rect x="50" y="50" width="8" height="8" fill="#5c8963" />
                  </svg>
                </div>
              )}

              <div className="text-xs text-charcoal/40 font-medium">Updates as you type ↓</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

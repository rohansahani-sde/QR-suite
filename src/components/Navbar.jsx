import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Generator', href: '#generator' },
  { label: 'Features', href: '#features' },
  { label: 'History', href: '#history' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '/contact', isPage: true },
];

export default function Navbar({ currentPath = '/', navigate }) {
  const navRef = useRef(null);
  const lastScrollY = useRef(0);
  const [active, setActive] = useState('home');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Entrance animation
    gsap.fromTo(
      navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
    );

    // Hide/show on scroll
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastScrollY.current && currentY > 100) {
        gsap.to(navRef.current, { y: -100, duration: 0.4, ease: 'power2.inOut' });
      } else {
        gsap.to(navRef.current, { y: 0, duration: 0.4, ease: 'power2.out' });
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync active nav item with path
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (currentPath === '/contact') {
      setActive('contact');
    } else {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        setActive(hash);
      } else {
        setActive('home');
      }
    }
  }, [currentPath]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const handleNav = (e, href) => {
    e.preventDefault();
    const id = href.replace('#', '');
    setActive(id);

    if (currentPath !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <nav
      ref={navRef}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-4xl"
    >
      <div className={`pill-nav px-6 py-3 transition-all duration-300 ease-in-out ${isOpen ? 'rounded-[2rem]' : 'rounded-full'}`}>
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNav(e, '#home')}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-sage-500 to-sage-700 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-sage-500/40 transition-shadow duration-300">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="1" y="1" width="6" height="6" rx="1" fill="white" />
                <rect x="9" y="1" width="6" height="6" rx="1" fill="white" />
                <rect x="1" y="9" width="6" height="6" rx="1" fill="white" />
                <rect x="10" y="10" width="2" height="2" fill="white" />
                <rect x="13" y="10" width="2" height="2" fill="white" />
                <rect x="10" y="13" width="2" height="2" fill="white" />
                <rect x="13" y="13" width="2" height="2" fill="white" />
              </svg>
            </div>
            <span className="font-bold text-lg text-charcoal tracking-tight">QR Suite</span>
          </a>

          {/* Links - hidden on mobile */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  if (link.isPage) {
                    navigate(link.href);
                  } else {
                    handleNav(e, link.href);
                  }
                }}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  active === (link.isPage ? 'contact' : link.href.replace('#', ''))
                    ? 'bg-sage-600 text-white shadow-md'
                    : 'text-charcoal/70 hover:text-charcoal hover:bg-sage-50'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* CTA */}
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 bg-charcoal text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-sage-700 transition-all duration-300 shadow-lg"
            >
              Built for Digital Heroes
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2.5 7h9M8.5 4l3 3-3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>

            {/* Hamburger button (visible below md) */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-sage-50 text-charcoal transition-colors duration-200"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Links Dropdown */}
        <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-80 opacity-100 mt-4 pb-2' : 'max-h-0 opacity-0 pointer-events-none'}`}>
          <div className="flex flex-col gap-1.5 border-t border-sage-100/60 pt-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  setIsOpen(false);
                  if (link.isPage) {
                    navigate(link.href);
                  } else {
                    handleNav(e, link.href);
                  }
                }}
                className={`px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 block ${
                  active === (link.isPage ? 'contact' : link.href.replace('#', ''))
                    ? 'bg-sage-600 text-white shadow-sm'
                    : 'text-charcoal/70 hover:text-charcoal hover:bg-sage-50'
                }`}
              >
                {link.label}
              </a>
            ))}
            {/* Mobile CTA */}
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex sm:hidden items-center justify-center gap-1.5 bg-charcoal text-white text-sm font-semibold px-5 py-3 rounded-full hover:bg-sage-700 transition-all duration-300 shadow-md mt-2"
            >
              Built for Digital Heroes
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2.5 7h9M8.5 4l3 3-3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

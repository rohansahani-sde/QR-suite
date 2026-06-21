import { useRef } from 'react';
import { useScrollReveal } from '../hooks/useAnimation';
import { Mail, ExternalLink } from 'lucide-react';

// Official GitHub mark SVG
function GitHubIcon({ size = 13 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.6.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon({ size = 13 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const NAV_LINKS = ['Home', 'Generator', 'Features', 'History', 'Contact'];

export default function Footer({ currentPath = '/', navigate }) {
  const ref = useRef(null);
  useScrollReveal(ref, { y: 30 });

  const handleNav = (label) => {
    if (label.toLowerCase() === 'contact') {
      navigate('/contact');
    } else {
      if (currentPath !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(label.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        document.getElementById(label.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer ref={ref} className="relative overflow-hidden bg-charcoal text-white opacity-0">
      {/* Large faded background text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span className="text-[12vw] font-black text-white/[0.03] tracking-widest whitespace-nowrap">
          QR SUITE
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-sage-400 to-sage-600 rounded-2xl flex items-center justify-center shadow-lg">
                <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
                  <rect x="1" y="1" width="6" height="6" rx="1" fill="white" />
                  <rect x="9" y="1" width="6" height="6" rx="1" fill="white" />
                  <rect x="1" y="9" width="6" height="6" rx="1" fill="white" />
                  <rect x="10" y="10" width="2" height="2" fill="white" />
                  <rect x="13" y="10" width="2" height="2" fill="white" />
                  <rect x="10" y="13" width="2" height="2" fill="white" />
                  <rect x="13" y="13" width="2" height="2" fill="white" />
                </svg>
              </div>
              <span className="font-black text-2xl tracking-tight">QR Suite</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Generate beautiful QR codes instantly. Free, fast, and fully customizable.
            </p>
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              id="footer-dh-btn"
              className="inline-flex items-center gap-2 bg-white text-charcoal font-bold px-5 py-2.5 rounded-full
                hover:bg-sage-100 transition-all duration-300 text-sm shadow-lg shadow-white/10"
            >
              Built for Digital Heroes
              <ExternalLink size={12} />
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white text-sm tracking-widest uppercase mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => handleNav(link)}
                    className="text-white/50 hover:text-white text-sm font-medium transition-colors duration-200"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Developer */}
          <div>
            <h4 className="font-bold text-white text-sm tracking-widest uppercase mb-5">Developer</h4>
            <div className="space-y-3">
              <div className="text-white font-semibold text-sm">Rohan Sahani</div>
              <a
                href="mailto:sahanirohan313@gmail.com"
                className="flex items-center gap-2 text-white/50 hover:text-white text-sm font-medium transition-colors duration-200"
              >
                <Mail size={13} /> sahanirohan313@gmail.com
              </a>
              <a
                href="https://github.com/rohansahani-sde/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/50 hover:text-white text-sm font-medium transition-colors duration-200"
              >
                <GitHubIcon size={13} /> GitHub
              </a>
              <a
                href="https://linkedin.com/in/rohansahani/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/50 hover:text-white text-sm font-medium transition-colors duration-200"
              >
                <LinkedInIcon size={13} /> LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © {new Date().getFullYear()} QR Suite · Built by{' '}
            <span className="text-white/60 font-semibold">Rohan Sahani</span>
          </p>
          <p className="text-white/30 text-sm">
            Made with ❤️ for{' '}
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sage-400 hover:text-sage-300 font-semibold transition-colors"
            >
              Digital Heroes Co.
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

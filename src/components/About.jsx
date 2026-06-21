import { useRef } from 'react';
import { useScrollReveal } from '../hooks/useAnimation';
import { Mail, ExternalLink, Heart } from 'lucide-react';

// Official GitHub mark SVG
function GitHubIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.6.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

// Inline LinkedIn SVG (lucide-react doesn't export brand icons)
function LinkedInIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function About() {
  const ref = useRef(null);
  useScrollReveal(ref, { y: 40 });

  return (
    <section id="about" ref={ref} className="py-24 px-6 max-w-5xl mx-auto">
      <div className="card p-6 sm:p-12 text-center relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-sage-200/40 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-sage-300/30 blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          <div className="section-label w-fit mx-auto mb-2">About QR Suite</div>

          <h2 className="font-display font-black text-4xl sm:text-5xl text-charcoal flex items-center justify-center gap-3">
            Built with <Heart size={36} className="text-red-400 fill-red-400" />
          </h2>

          <p className="text-charcoal/60 text-lg max-w-2xl mx-auto leading-relaxed">
            QR Suite helps users generate beautiful and customizable QR codes for everyday use —
            from sharing websites and contact info to encoding GPS locations and composing emails.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
            {/* Dev card */}
            <div className="card bg-sage-50/60 p-6 flex flex-col items-center gap-3 min-w-[220px]">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-sage-400 to-sage-700
                flex items-center justify-center text-white font-black text-2xl shadow-lg">
                R
              </div>
              <div className="text-center">
                <div className="font-black text-charcoal text-lg">Rohan Sahani</div>
                <div className="text-sm text-charcoal/50 font-medium">Developer</div>
              </div>
              <div className="flex flex-col gap-2 w-full">
                <a
                  href="mailto:sahanirohan313@gmail.com"
                  className="flex items-center gap-2 text-sm text-sage-700 hover:text-sage-900 transition-colors font-medium justify-center"
                >
                  <Mail size={14} /> sahanirohan313@gmail.com
                </a>
                <a
                  href="https://github.com/rohansahani-sde"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-charcoal/60 hover:text-charcoal transition-colors font-medium justify-center"
                >
                  <GitHubIcon size={14} /> GitHub
                </a>
                <a
                  href="https://linkedin.com/in/rohansahani/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 transition-colors font-medium justify-center"
                >
                  <LinkedInIcon size={14} /> LinkedIn
                </a>
              </div>
            </div>

            <div className="hidden sm:block w-px h-32 bg-sage-200" />

            <div className="flex flex-col gap-4 max-w-xs text-left">
              <div>
                <div className="font-bold text-charcoal text-base mb-3">Built for</div>
                <a
                  href="https://digitalheroesco.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-charcoal text-white font-bold px-5 py-2.5 rounded-full
                    hover:bg-sage-700 transition-all duration-300 shadow-lg text-sm"
                >
                  Built for Digital Heroes
                  <ExternalLink size={12} />
                </a>
              </div>
              <p className="text-sm text-charcoal/50 leading-relaxed">
                This project was created as part of a technical showcase for Digital Heroes Co. —
                a premium digital agency.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

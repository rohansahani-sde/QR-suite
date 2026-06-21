import { useRef } from 'react';
import { useScrollReveal } from '../hooks/useAnimation';
import { MousePointerClick, PenLine, Palette, Download } from 'lucide-react';

const STEPS = [
  {
    num: '01',
    title: 'Choose QR Type',
    desc: 'Select from 7 QR types: Website, Text, Email, Phone, SMS, Location, or Contact.',
    Icon: MousePointerClick,
  },
  {
    num: '02',
    title: 'Enter Information',
    desc: 'Fill in the relevant fields. Your QR code updates live as you type — no submit needed.',
    Icon: PenLine,
  },
  {
    num: '03',
    title: 'Customize Design',
    desc: 'Pick your colors, choose a size, and optionally embed a logo in the center.',
    Icon: Palette,
  },
  {
    num: '04',
    title: 'Download QR',
    desc: 'Export your perfect QR as a high-quality PNG or JPG, ready to use anywhere.',
    Icon: Download,
  },
];

export default function HowItWorks() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef, { selector: '.step-card', stagger: 0.15, y: 40 });

  return (
    <section ref={sectionRef} className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <div className="section-label w-fit mx-auto mb-4">Simple Process</div>
        <h2 className="font-display font-black text-4xl sm:text-5xl text-charcoal">
          How It Works
        </h2>
        <p className="text-charcoal/50 mt-3 text-lg">
          From zero to QR in under 30 seconds.
        </p>
      </div>

      <div className="relative">
        {/* Connecting line */}
        <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-sage-300 to-transparent z-0" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {STEPS.map(({ num, title, desc, Icon }, i) => (
            <div
              key={num}
              className="step-card card p-7 flex flex-col items-center text-center gap-5 opacity-0
                hover:-translate-y-2 hover:shadow-[0_16px_50px_rgba(92,137,99,0.13)] transition-all duration-400"
            >
              {/* Number badge */}
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-sage-600 text-white font-black text-lg
                  flex items-center justify-center shadow-lg shadow-sage-600/30">
                  {num}
                </div>
                <span className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md text-sage-600">
                  <Icon size={16} strokeWidth={2} />
                </span>
              </div>

              <div>
                <h3 className="font-bold text-charcoal text-lg mb-2">{title}</h3>
                <p className="text-charcoal/55 text-sm leading-relaxed">{desc}</p>
              </div>

              {i < STEPS.length - 1 && (
                <div className="lg:hidden text-sage-300 text-2xl font-light">↓</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

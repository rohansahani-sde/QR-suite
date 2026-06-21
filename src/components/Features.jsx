import { useRef } from 'react';
import { useScrollReveal } from '../hooks/useAnimation';
import {
  Zap, UserCheck, Navigation, ImageIcon, Palette,
  History, Download
} from 'lucide-react';

const FEATURES = [
  {
    Icon: Zap,
    title: 'Instant Generation',
    desc: 'QR codes update live as you type. No button clicks needed — just watch the magic happen.',
    gradient: 'from-yellow-50 to-amber-50',
    border: 'border-l-yellow-400',
    iconColor: 'text-yellow-500',
  },
  {
    Icon: UserCheck,
    title: 'Contact QR (vCard)',
    desc: 'Generate scannable vCard QR codes. Recipients can save your contact with one tap.',
    gradient: 'from-blue-50 to-blue-50',
    border: 'border-l-blue-400',
    iconColor: 'text-blue-500',
  },
  {
    Icon: Navigation,
    title: 'Location QR',
    desc: 'Encode GPS coordinates into a QR. Perfect for maps, events, and physical locations.',
    gradient: 'from-red-50 to-red-50',
    border: 'border-l-red-400',
    iconColor: 'text-red-500',
  },
  {
    Icon: ImageIcon,
    title: 'Logo Support',
    desc: 'Embed brand logos — Amazon, Instagram, LinkedIn or your own — right inside the QR code.',
    gradient: 'from-purple-50 to-purple-50',
    border: 'border-l-purple-400',
    iconColor: 'text-purple-500',
  },
  {
    Icon: Palette,
    title: 'Color Customization',
    desc: 'Pick any foreground and background color with a beautiful hex color picker.',
    gradient: 'from-pink-50 to-rose-50',
    border: 'border-l-pink-400',
    iconColor: 'text-pink-500',
  },
  {
    Icon: History,
    title: 'QR History',
    desc: 'Auto-saved history of your last 10 QR codes. Reuse, open, or delete anytime.',
    gradient: 'from-sage-50 to-sage-50',
    border: 'border-l-sage-500',
    iconColor: 'text-sage-600',
  },
  {
    Icon: Download,
    title: 'High Quality Export',
    desc: 'Download as PNG or JPG at your chosen resolution — up to 500×500 pixels.',
    gradient: 'from-teal-50 to-teal-50',
    border: 'border-l-teal-400',
    iconColor: 'text-teal-500',
  },
];

export default function Features() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef, { selector: '.feat-card', stagger: 0.1, y: 50 });

  return (
    <section id="features" ref={sectionRef} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="section-label w-fit mx-auto mb-4">Why QR Suite</div>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-charcoal">
            Everything You Need
          </h2>
          <p className="text-charcoal/50 mt-3 text-lg max-w-xl mx-auto">
            Packed with premium features that make QR code creation delightful.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map(({ Icon, title, desc, gradient, border, iconColor }) => (
            <div
              key={title}
              className={`feat-card relative overflow-hidden rounded-3xl p-7 border-l-4 ${border}
                bg-gradient-to-br ${gradient} border border-sage-100/50
                hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,0,0,0.09)]
                transition-all duration-400 cursor-default opacity-0`}
            >
              <div className={`w-11 h-11 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-5 ${iconColor}`}>
                <Icon size={22} strokeWidth={1.8} />
              </div>
              <h3 className="font-bold text-charcoal text-lg mb-2">{title}</h3>
              <p className="text-charcoal/55 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

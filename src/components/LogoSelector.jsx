import { useRef } from 'react';
import { X, Upload, ImageIcon } from 'lucide-react';

// Proper inline SVG brand logos rendered as React components
function AmazonLogo() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" width="28" height="28">
      <text y="52" x="50" textAnchor="middle" fontSize="52" fontFamily="Arial Black, Arial" fontWeight="900" fill="#FF9900">a</text>
      <path d="M20 68 Q50 82 80 68" stroke="#FF9900" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <path d="M75 63 L80 68 L76 74" stroke="#FF9900" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function InstagramLogo() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" width="28" height="28">
      <defs>
        <linearGradient id="ig-g" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFDC80"/>
          <stop offset="25%" stopColor="#FCAF45"/>
          <stop offset="50%" stopColor="#F77737"/>
          <stop offset="75%" stopColor="#C13584"/>
          <stop offset="100%" stopColor="#833AB4"/>
        </linearGradient>
      </defs>
      <rect x="8" y="8" width="84" height="84" rx="22" fill="url(#ig-g)"/>
      <rect x="8" y="8" width="84" height="84" rx="22" fill="none" stroke="white" strokeWidth="0"/>
      <circle cx="50" cy="50" r="20" stroke="white" strokeWidth="6" fill="none"/>
      <circle cx="72" cy="28" r="5" fill="white"/>
    </svg>
  );
}

function LinkedInLogo() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" width="28" height="28">
      <rect width="100" height="100" rx="16" fill="#0077B5"/>
      <rect x="16" y="38" width="17" height="46" fill="white"/>
      <circle cx="24.5" cy="26" r="10" fill="white"/>
      <path d="M42 38h16v7s4-9 16-9c14 0 18 9 18 22v28H76V62c0-7-3-11-9-11s-10 4-10 11v22H42V38z" fill="white"/>
    </svg>
  );
}

// Serialized SVG brand logos for encoding in the QR code


const AMAZON_SVG = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <text y="52" x="50" text-anchor="middle" font-size="52" font-family="Arial Black,Arial" font-weight="900" fill="#FF9900">a</text>
  <path d="M20 68 Q50 82 80 68" stroke="#FF9900" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M75 63 L80 68 L76 74" stroke="#FF9900" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const INSTAGRAM_SVG = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="ig-g" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFDC80"/>
      <stop offset="25%" stop-color="#FCAF45"/>
      <stop offset="50%" stop-color="#F77737"/>
      <stop offset="75%" stop-color="#C13584"/>
      <stop offset="100%" stop-color="#833AB4"/>
    </linearGradient>
  </defs>
  <rect x="8" y="8" width="84" height="84" rx="22" fill="url(#ig-g)"/>
  <circle cx="50" cy="50" r="20" stroke="white" stroke-width="6" fill="none"/>
  <circle cx="72" cy="28" r="5" fill="white"/>
</svg>`;

const LINKEDIN_SVG = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="16" fill="#0077B5"/>
  <rect x="16" y="38" width="17" height="46" fill="white"/>
  <circle cx="24.5" cy="26" r="10" fill="white"/>
  <path d="M42 38h16v7s4-9 16-9c14 0 18 9 18 22v28H76V62c0-7-3-11-9-11s-10 4-10 11v22H42V38z" fill="white"/>
</svg>`;

function getSvgDataUrl(svgString) {
  const encoded = encodeURIComponent(svgString);
  return `data:image/svg+xml,${encoded}`;
}

const PRESET_LOGOS = {
  amazon:    getSvgDataUrl(AMAZON_SVG),
  instagram: getSvgDataUrl(INSTAGRAM_SVG),
  linkedin:  getSvgDataUrl(LINKEDIN_SVG),
};

const LOGO_OPTIONS = [
  { id: 'none',      label: 'No Logo',   Preview: () => <X size={18} className="text-charcoal/40" /> },
  { id: 'amazon',    label: 'Amazon',    Preview: AmazonLogo },
  { id: 'instagram', label: 'Instagram', Preview: InstagramLogo },
  { id: 'linkedin',  label: 'LinkedIn',  Preview: LinkedInLogo },
  { id: 'custom',    label: 'Upload',    Preview: () => <Upload size={18} className="text-sage-500" /> },
];

export default function LogoSelector({ selected, onSelect }) {
  const fileRef = useRef(null);

  const handleSelect = (id) => {
    if (id === 'custom') {
      fileRef.current?.click();
      return;
    }
    onSelect(id, id === 'none' ? null : PRESET_LOGOS[id]);
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      onSelect('custom', ev.target.result);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-3">
      <h3 className="font-bold text-charcoal text-base flex items-center gap-2">
        <ImageIcon size={18} className="text-sage-600" />
        Logo
      </h3>
      <div className="flex flex-wrap gap-2">
        {LOGO_OPTIONS.map(({ id, label, Preview }) => {
          const isActive = selected === id || (id === 'custom' && selected === 'custom');
          return (
            <button
              key={id}
              id={`logo-${id}`}
              onClick={() => handleSelect(id)}
              className={`flex flex-col items-center justify-center gap-2 px-3 py-3 rounded-2xl border-2
                text-xs font-semibold transition-all duration-200 min-w-[72px] min-h-[72px]
                ${isActive
                  ? 'border-sage-500 bg-sage-50 text-sage-700 shadow-md shadow-sage-200/60'
                  : 'border-sage-200 text-charcoal/60 hover:border-sage-400 hover:bg-sage-50/50 bg-white'
                }`}
            >
              <Preview />
              <span className="text-[11px] leading-none">{label}</span>
            </button>
          );
        })}
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />
    </div>
  );
}

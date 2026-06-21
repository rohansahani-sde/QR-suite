import { useState, useRef } from 'react';
import { gsap } from 'gsap';
import { Download, CheckCircle2 } from 'lucide-react';
import { downloadQR } from '../utils/downloadQR';

function Toast({ message, visible }) {
  return (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3
        bg-charcoal text-white px-6 py-3.5 rounded-full shadow-2xl text-sm font-semibold
        pointer-events-none transition-all duration-300
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
    >
      <CheckCircle2 size={16} className="text-green-400 flex-shrink-0" />
      {message}
    </div>
  );
}

export default function DownloadButtons({ canvasId, disabled }) {
  const [toast, setToast] = useState({ visible: false, message: '' });
  const pngRef = useRef(null);
  const jpgRef = useRef(null);

  const showToast = (msg) => {
    setToast({ visible: true, message: msg });
    setTimeout(() => setToast({ visible: false, message: '' }), 3000);
  };

  const spawnParticles = (buttonEl) => {
    if (!buttonEl) return;
    const rect = buttonEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const colors = ['#7ea687', '#5c8963', '#a9c4ad', '#3a5940', '#cddccf'];
    for (let i = 0; i < 12; i++) {
      const p = document.createElement('div');
      const angle = (i / 12) * Math.PI * 2;
      const dist = 60 + Math.random() * 40;
      p.style.cssText = `
        position:fixed; width:8px; height:8px; border-radius:50%; z-index:9999;
        left:${cx}px; top:${cy}px; pointer-events:none;
        background:${colors[i % colors.length]};
        --tx:${Math.cos(angle) * dist}px; --ty:${Math.sin(angle) * dist}px;
      `;
      p.classList.add('particle');
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 900);
    }
  };

  const handleDownload = async (format, ref) => {
    if (disabled) return;
    gsap.fromTo(ref.current, { scale: 0.95 }, { scale: 1, duration: 0.4, ease: 'back.out(1.7)' });
    const ok = await downloadQR(canvasId, format, `qr-suite-${Date.now()}`);
    if (ok) {
      spawnParticles(ref.current);
      showToast(`Downloaded as ${format.toUpperCase()}!`);
    }
  };

  return (
    <>
      <div className="flex gap-3">
        <button
          ref={pngRef}
          id="download-png"
          disabled={disabled}
          onClick={() => handleDownload('png', pngRef)}
          className="flex-1 btn-primary justify-center py-3 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Download size={15} strokeWidth={2.2} />
          PNG
        </button>
        <button
          ref={jpgRef}
          id="download-jpg"
          disabled={disabled}
          onClick={() => handleDownload('jpg', jpgRef)}
          className="flex-1 btn-secondary justify-center py-3 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Download size={15} strokeWidth={2.2} />
          JPG
        </button>
      </div>
      <Toast visible={toast.visible} message={toast.message} />
    </>
  );
}

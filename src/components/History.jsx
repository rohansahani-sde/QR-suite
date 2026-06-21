import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Globe, Type, Mail, Phone, MessageSquare, MapPin, User,
  RefreshCw, Trash2, Inbox, ExternalLink
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const TYPE_LABELS = {
  website: 'Website', text: 'Text', email: 'Email',
  phone: 'Phone', sms: 'SMS', location: 'Location', contact: 'Contact',
};

const TYPE_ICONS = {
  website:  <Globe size={14} />,
  text:     <Type size={14} />,
  email:    <Mail size={14} />,
  phone:    <Phone size={14} />,
  sms:      <MessageSquare size={14} />,
  location: <MapPin size={14} />,
  contact:  <User size={14} />,
};

function HistoryCard({ item, onDelete, onReuse }) {
  return (
    <div className="bg-white rounded-3xl p-5 flex flex-col gap-4 border border-sage-100/60
      shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1
      hover:shadow-[0_16px_50px_rgba(0,0,0,0.09)] transition-all duration-300">
      {/* QR thumbnail */}
      <div className="w-full aspect-square rounded-2xl overflow-hidden bg-cream flex items-center justify-center border border-sage-100">
        <img
          src={item.dataUrl}
          alt={`QR for ${item.type}`}
          className="w-full h-full object-contain"
          style={{ imageRendering: 'pixelated' }}
        />
      </div>

      {/* Info */}
      <div>
        <div className="flex items-center gap-1.5 mb-1">
          <span className="text-sage-600">{TYPE_ICONS[item.type] || <Globe size={14} />}</span>
          <span className="font-bold text-charcoal text-sm">
            {TYPE_LABELS[item.type] || item.type} QR
          </span>
        </div>
        <p className="text-xs text-charcoal/45 truncate">{item.label || 'QR Code'}</p>
        <p className="text-xs text-charcoal/35 mt-0.5">
          {new Date(item.timestamp).toLocaleString(undefined, {
            month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
          })}
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          id={`history-reuse-${item.id}`}
          onClick={() => onReuse(item)}
          title="Reuse"
          className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-xl
            bg-sage-50 text-sage-700 hover:bg-sage-100 transition-colors"
        >
          <RefreshCw size={12} /> Reuse
        </button>
        <a
          href={item.dataUrl}
          download={`qr-${item.type}-${item.id}.png`}
          id={`history-open-${item.id}`}
          title="Download"
          className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-xl
            bg-charcoal/5 text-charcoal/70 hover:bg-charcoal/10 transition-colors"
        >
          <ExternalLink size={12} /> Open
        </a>
        <button
          id={`history-delete-${item.id}`}
          onClick={() => onDelete(item.id)}
          title="Delete"
          className="flex items-center justify-center px-3 py-2 rounded-xl bg-red-50 text-red-400
            hover:bg-red-100 transition-colors"
        >
          <Trash2 size={12} />
        </button>
      </div>
    </div>
  );
}

export default function History({ history, onDelete, onReuse }) {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    if (!gridRef.current) return;
    const items = gridRef.current.querySelectorAll('.hist-item');
    if (!items.length) return;

    // Set initial state via GSAP (not CSS class) so ScrollTrigger can animate
    gsap.set(items, { opacity: 0, y: 30 });

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      onEnter: () => {
        gsap.to(items, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
        });
      },
      once: true,
    });

    return () => trigger.kill();
  }, [history]);   // re-run when history changes (new items added)

  return (
    <section id="history" ref={sectionRef} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
          <div>
            <div className="section-label w-fit mb-4">Recent QRs</div>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-charcoal">
              Your History
            </h2>
          </div>
          {history.length > 0 && (
            <p className="text-charcoal/40 text-sm font-medium">
              {history.length} of 10 slots used
            </p>
          )}
        </div>

        {history.length === 0 ? (
          <div className="text-center py-20 bg-sage-50/50 rounded-3xl border border-sage-100">
            <div className="flex justify-center mb-4">
              <Inbox size={56} className="text-sage-300" />
            </div>
            <h3 className="font-bold text-charcoal text-xl mb-2">No history yet</h3>
            <p className="text-charcoal/45 text-sm">
              Generate a QR code and click "Save to History" to see it here.
            </p>
          </div>
        ) : (
          <div ref={gridRef} className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {history.map((item) => (
              <div key={item.id} className="hist-item">
                <HistoryCard item={item} onDelete={onDelete} onReuse={onReuse} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

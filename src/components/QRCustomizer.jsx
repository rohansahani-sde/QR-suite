import { HexColorPicker } from 'react-colorful';
import { useState } from 'react';
import { Palette } from 'lucide-react';

const SIZES = [
  { label: '200×200', value: 200 },
  { label: '300×300', value: 300 },
  { label: '500×500', value: 500 },
];

function ColorButton({ color, label, onChange }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <label className="block text-xs font-semibold text-charcoal/60 mb-2 uppercase tracking-wide">{label}</label>
      <button
        id={`color-btn-${label.replace(/\s+/g, '-').toLowerCase()}`}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-3 px-4 py-2.5 rounded-2xl border-2 border-sage-200 bg-white
          hover:border-sage-400 transition-colors w-full"
      >
        <span
          className="w-6 h-6 rounded-lg shadow-inner flex-shrink-0 border border-black/10"
          style={{ background: color }}
        />
        <span className="text-sm font-mono text-charcoal/70">{color}</span>
      </button>
      {open && (
        <div className="absolute z-30 mt-2 p-3 bg-white rounded-2xl shadow-2xl border border-sage-100">
          <HexColorPicker color={color} onChange={onChange} />
          <button
            onClick={() => setOpen(false)}
            className="mt-3 w-full text-xs font-semibold text-sage-600 bg-sage-50 py-2 rounded-xl
              hover:bg-sage-100 transition-colors"
          >
            Done
          </button>
        </div>
      )}
    </div>
  );
}

export default function QRCustomizer({ options, onUpdate }) {
  return (
    <div className="space-y-6">
      <h3 className="font-bold text-charcoal text-base flex items-center gap-2">
        <Palette size={18} className="text-sage-600" />
        Customize
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <ColorButton color={options.fgColor} label="Foreground" onChange={(c) => onUpdate({ fgColor: c })} />
        <ColorButton color={options.bgColor} label="Background" onChange={(c) => onUpdate({ bgColor: c })} />
      </div>

      <div>
        <label className="block text-xs font-semibold text-charcoal/60 mb-2 uppercase tracking-wide">QR Size</label>
        <div className="flex gap-2">
          {SIZES.map((s) => (
            <button
              key={s.value}
              id={`size-${s.value}`}
              onClick={() => onUpdate({ size: s.value })}
              className={`flex-1 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-200 border-2 ${
                options.size === s.value
                  ? 'bg-sage-600 text-white border-sage-600 shadow-lg'
                  : 'text-charcoal/60 border-sage-200 hover:border-sage-400 bg-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

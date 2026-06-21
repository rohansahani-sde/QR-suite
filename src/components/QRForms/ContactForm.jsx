import { CheckCircle2 } from 'lucide-react';

export default function ContactForm({ data, onChange }) {
  const fields = [
    { id: 'contact-name',    key: 'name',    label: 'Full Name',    placeholder: 'Rohan Sahani',          type: 'text' },
    { id: 'contact-phone',   key: 'phone',   label: 'Phone Number', placeholder: '+1 555 000 0000',       type: 'tel' },
    { id: 'contact-email',   key: 'email',   label: 'Email',        placeholder: 'rohan@example.com',     type: 'email' },
    { id: 'contact-company', key: 'company', label: 'Company',      placeholder: 'Digital Heroes Co.',    type: 'text' },
    { id: 'contact-website', key: 'website', label: 'Website',      placeholder: 'https://example.com',   type: 'url' },
  ];

  return (
    <div className="space-y-4">
      {fields.map((f) => (
        <div key={f.key}>
          <label className="block text-sm font-semibold text-charcoal/70 mb-2">{f.label}</label>
          <input
            id={f.id}
            type={f.type}
            className="input-field"
            placeholder={f.placeholder}
            value={data[f.key] || ''}
            onChange={(e) => onChange({ ...data, [f.key]: e.target.value })}
          />
        </div>
      ))}
      <div className="flex items-center gap-2 text-xs text-sage-700 bg-sage-50 rounded-xl px-3 py-2 font-medium">
        <CheckCircle2 size={14} className="text-sage-500 flex-shrink-0" />
        Generates a vCard 3.0 — scan to save contact directly
      </div>
    </div>
  );
}

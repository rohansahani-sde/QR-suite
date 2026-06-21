export default function EmailForm({ data, onChange }) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-charcoal/70 mb-2">Email Address</label>
        <input
          id="email-address"
          type="email"
          className="input-field"
          placeholder="contact@example.com"
          value={data.email || ''}
          onChange={(e) => onChange({ ...data, email: e.target.value })}
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-charcoal/70 mb-2">Subject</label>
        <input
          id="email-subject"
          type="text"
          className="input-field"
          placeholder="Hello from QR Suite"
          value={data.subject || ''}
          onChange={(e) => onChange({ ...data, subject: e.target.value })}
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-charcoal/70 mb-2">Message</label>
        <textarea
          id="email-message"
          className="input-field min-h-[100px] resize-none"
          placeholder="Your message here…"
          value={data.message || ''}
          onChange={(e) => onChange({ ...data, message: e.target.value })}
        />
      </div>
    </div>
  );
}

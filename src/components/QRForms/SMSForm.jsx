export default function SMSForm({ data, onChange }) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-charcoal/70 mb-2">Phone Number</label>
        <input
          id="sms-phone"
          type="tel"
          className="input-field"
          placeholder="+1 555 000 0000"
          value={data.phone || ''}
          onChange={(e) => onChange({ ...data, phone: e.target.value })}
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-charcoal/70 mb-2">Message</label>
        <textarea
          id="sms-message"
          className="input-field min-h-[100px] resize-none"
          placeholder="Your SMS message…"
          value={data.message || ''}
          onChange={(e) => onChange({ ...data, message: e.target.value })}
        />
      </div>
    </div>
  );
}

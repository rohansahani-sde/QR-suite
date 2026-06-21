export default function PhoneForm({ data, onChange }) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-charcoal/70 mb-2">Phone Number</label>
        <input
          id="phone-number"
          type="tel"
          className="input-field"
          placeholder="+1 555 000 0000"
          value={data.phone || ''}
          onChange={(e) => onChange({ phone: e.target.value })}
        />
      </div>
    </div>
  );
}

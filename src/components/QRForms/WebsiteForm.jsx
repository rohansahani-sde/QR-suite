export default function WebsiteForm({ data, onChange }) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-charcoal/70 mb-2">Website URL</label>
        <input
          id="website-url"
          type="url"
          className="input-field"
          placeholder="https://example.com"
          value={data.url || ''}
          onChange={(e) => onChange({ url: e.target.value })}
        />
      </div>
    </div>
  );
}

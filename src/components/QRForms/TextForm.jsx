export default function TextForm({ data, onChange }) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-charcoal/70 mb-2">Your Text</label>
        <textarea
          id="text-content"
          className="input-field min-h-[120px] resize-none"
          placeholder="Enter any text here…"
          value={data.text || ''}
          onChange={(e) => onChange({ text: e.target.value })}
        />
      </div>
    </div>
  );
}

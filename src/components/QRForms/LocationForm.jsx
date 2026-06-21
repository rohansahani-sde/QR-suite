export default function LocationForm({ data, onChange }) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-charcoal/70 mb-2">Latitude</label>
        <input
          id="location-lat"
          type="number"
          step="any"
          className="input-field"
          placeholder="e.g. 40.7128"
          value={data.lat || ''}
          onChange={(e) => onChange({ ...data, lat: e.target.value })}
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-charcoal/70 mb-2">Longitude</label>
        <input
          id="location-lng"
          type="number"
          step="any"
          className="input-field"
          placeholder="e.g. -74.0060"
          value={data.lng || ''}
          onChange={(e) => onChange({ ...data, lng: e.target.value })}
        />
      </div>
    </div>
  );
}

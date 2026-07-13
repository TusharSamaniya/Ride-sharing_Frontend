import { useMemo, useState } from 'react';

const VEHICLES = [
  { type: 'BIKE', label: 'Bike', perKm: 6, base: 15 },
  { type: 'AUTO', label: 'Auto', perKm: 9, base: 20 },
  { type: 'HATCHBACK', label: 'Hatchback', perKm: 12, base: 30 },
  { type: 'SEDAN', label: 'Sedan', perKm: 15, base: 40 },
  { type: 'SUV', label: 'SUV', perKm: 20, base: 60 }
];

export default function FareCalculator() {
  const [distance, setDistance] = useState(6);
  const [vehicle, setVehicle] = useState('SEDAN');

  const fares = useMemo(
    () => VEHICLES.map((v) => ({ ...v, fare: Math.round(v.base + v.perKm * distance) })),
    [distance]
  );

  const selected = fares.find((f) => f.type === vehicle);

  return (
    <div className="bg-white rounded-2xl border border-ink/10 p-6 md:p-8">
      <p className="text-sm text-ink/50 mb-1">Estimate your fare</p>
      <div className="flex items-center gap-4 mb-6">
        <input
          type="range"
          min="1"
          max="40"
          step="1"
          value={distance}
          onChange={(e) => setDistance(Number(e.target.value))}
          className="flex-1 accent-brand-600"
        />
        <span className="text-sm font-medium w-16 text-right">{distance} km</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-6">
        {fares.map((v) => (
          <button
            key={v.type}
            onClick={() => setVehicle(v.type)}
            className={`text-left px-4 py-3 rounded-xl border transition-colors ${
              v.type === vehicle ? 'border-brand-600 bg-brand-50' : 'border-ink/10 hover:border-ink/30'
            }`}
          >
            <p className="text-sm font-medium">{v.label}</p>
            <p className="text-xs text-ink/50">₹{v.fare}</p>
          </button>
        ))}
      </div>

      <div className="flex items-baseline justify-between">
        <div>
          <p className="text-xs text-ink/50">Estimated fare for {selected.label}</p>
          <p className="font-display text-3xl">₹{selected.fare}</p>
        </div>
        <p className="text-xs text-ink/40">Final fare may vary with traffic and demand</p>
      </div>
    </div>
  );
}

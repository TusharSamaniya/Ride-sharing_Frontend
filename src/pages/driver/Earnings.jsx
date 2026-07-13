import { useEffect, useState } from 'react';
import { getDriverRides } from '../../api/rides';

export default function Earnings() {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDriverRides()
      .then(setRides)
      .finally(() => setLoading(false));
  }, []);

  const completed = rides.filter((r) => r.status === 'COMPLETED');
  const total = completed.reduce((sum, r) => sum + Number(r.finalFare ?? r.estimatedFare ?? 0), 0);

  return (
    <div className="max-w-4xl mx-auto px-5 py-10">
      <h1 className="font-display text-2xl md:text-3xl mb-8">Earnings</h1>

      <div className="grid sm:grid-cols-2 gap-4 mb-10">
        <div className="bg-white rounded-xl border border-ink/10 p-6">
          <p className="text-xs text-ink/50 mb-1">Total earnings</p>
          <p className="font-display text-3xl">₹{total.toFixed(0)}</p>
        </div>
        <div className="bg-white rounded-xl border border-ink/10 p-6">
          <p className="text-xs text-ink/50 mb-1">Completed rides</p>
          <p className="font-display text-3xl">{completed.length}</p>
        </div>
      </div>

      {loading && <p className="text-sm text-ink/50">Loading…</p>}
      <div className="space-y-3">
        {completed.map((r) => (
          <div key={r.rideId} className="bg-white rounded-xl border border-ink/10 p-5 flex items-center justify-between">
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{r.pickupAddress} → {r.dropoffAddress}</p>
              <p className="text-xs text-ink/50 mt-1">{r.completedAt ? new Date(r.completedAt).toLocaleString() : ''}</p>
            </div>
            <span className="text-sm font-medium">₹{r.finalFare ?? r.estimatedFare}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

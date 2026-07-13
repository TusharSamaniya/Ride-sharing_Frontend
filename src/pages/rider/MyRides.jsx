import { useEffect, useState } from 'react';
import { getMyRides } from '../../api/rides';

const statusColor = {
  REQUESTED: 'bg-amber-400/20 text-amber-500',
  ACCEPTED: 'bg-brand-50 text-brand-700',
  DRIVER_ARRIVED: 'bg-brand-50 text-brand-700',
  IN_PROGRESS: 'bg-brand-50 text-brand-700',
  COMPLETED: 'bg-ink/5 text-ink/70',
  CANCELLED: 'bg-red-50 text-red-600'
};

export default function MyRides() {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyRides()
      .then(setRides)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-5 py-10">
      <h1 className="font-display text-2xl md:text-3xl mb-8">My rides</h1>

      {loading && <p className="text-sm text-ink/50">Loading your rides…</p>}
      {!loading && rides.length === 0 && (
        <p className="text-sm text-ink/50">You haven't booked a ride yet — head to Book a ride to get started.</p>
      )}

      <div className="space-y-3">
        {rides.map((r) => (
          <div key={r.rideId} className="bg-white rounded-xl border border-ink/10 p-5 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{r.pickupAddress} → {r.dropoffAddress}</p>
              <p className="text-xs text-ink/50 mt-1">
                {r.driverName ? `Driver: ${r.driverName}` : 'No driver assigned'} · {r.requestedAt ? new Date(r.requestedAt).toLocaleString() : ''}
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              {r.finalFare != null && <span className="text-sm font-medium">₹{r.finalFare}</span>}
              <span className={`text-xs px-2.5 py-1 rounded-full ${statusColor[r.status] || 'bg-ink/5 text-ink/70'}`}>{r.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

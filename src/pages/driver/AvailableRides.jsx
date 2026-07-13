import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAvailableRides, acceptRide } from '../../api/rides';

export default function AvailableRides() {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [acceptingId, setAcceptingId] = useState(null);
  const navigate = useNavigate();

  const load = () => {
    setLoading(true);
    getAvailableRides()
      .then(setRides)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    const interval = setInterval(load, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleAccept = async (id) => {
    setAcceptingId(id);
    try {
      await acceptRide(id);
      navigate('/driver/current-ride');
    } catch {
      /* someone else may have accepted it first */
      load();
    } finally {
      setAcceptingId(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-5 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-2xl md:text-3xl">Available rides</h1>
        <button onClick={load} className="text-sm text-ink/50">Refresh</button>
      </div>

      {loading && <p className="text-sm text-ink/50">Looking for nearby ride requests…</p>}
      {!loading && rides.length === 0 && (
        <p className="text-sm text-ink/50">No ride requests nearby right now. Stay online — new ones will appear here.</p>
      )}

      <div className="space-y-3">
        {rides.map((r) => (
          <div key={r.rideId} className="bg-white rounded-xl border border-ink/10 p-5 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{r.pickupAddress} → {r.dropoffAddress}</p>
              <p className="text-xs text-ink/50 mt-1">
                {r.riderName} · {r.distanceKm != null ? `${r.distanceKm} km` : ''}
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              {r.estimatedFare != null && <span className="text-sm font-medium">₹{r.estimatedFare}</span>}
              <button
                disabled={acceptingId === r.rideId}
                onClick={() => handleAccept(r.rideId)}
                className="px-4 py-2 rounded-lg bg-ink text-paper text-sm disabled:opacity-50"
              >
                {acceptingId === r.rideId ? 'Accepting…' : 'Accept'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

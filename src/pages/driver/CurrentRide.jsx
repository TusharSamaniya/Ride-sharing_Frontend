import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { getDriverRides, startRide, completeRide, cancelRide } from '../../api/rides';
import { setAvailability, updateLocation } from '../../api/drivers';
import { extractErrorMessage } from '../../utils/errors';

const ACTIVE_STATUSES = ['ACCEPTED', 'DRIVER_ARRIVED', 'IN_PROGRESS'];
const PAYMENT_METHODS = ['Cash', 'Card', 'UPI'];

export default function CurrentRide() {
  const [ride, setRide] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  // Local step machine for the parts your backend doesn't model yet:
  // 'trip' -> ride is ACCEPTED/IN_PROGRESS, driving it
  // 'payment' -> ride just reached COMPLETED, collecting payment (mocked — no
  //              payment endpoint exists on the backend yet)
  // 'done' -> payment confirmed, ready to go back online
  const [step, setStep] = useState('trip');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const navigate = useNavigate();

  const load = () => {
    getDriverRides()
      .then((all) => setRide(all.find((r) => ACTIVE_STATUSES.includes(r.status)) || null))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (!ride) return undefined;
    const push = () => {
      if (!navigator.geolocation) return;
      navigator.geolocation.getCurrentPosition((pos) => {
        updateLocation(pos.coords.latitude, pos.coords.longitude).catch(() => {});
      });
    };
    push();
    const interval = setInterval(push, 8000);
    return () => clearInterval(interval);
  }, [ride?.rideId]);

  const doAction = async (fn) => {
    setBusy(true);
    setError('');
    try {
      const updated = await fn(ride.rideId);
      if (updated.status === 'COMPLETED') {
        setRide(updated);
        setStep('payment');
      } else {
        setRide(updated);
      }
    } catch (e) {
      setError(extractErrorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  const handleCancelRide = async () => {
    setBusy(true);
    setError('');
    try {
      await cancelRide(ride.rideId, 'Cancelled by driver');
      setRide(null);
      load();
    } catch (e) {
      setError(extractErrorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  const confirmPayment = () => setStep('done');

  const goBackOnline = async () => {
    setBusy(true);
    try {
      await setAvailability(true);
    } catch {
      /* non-fatal — driver can toggle manually from About me if this fails */
    } finally {
      setBusy(false);
      setRide(null);
      setStep('trip');
      navigate('/driver/available-rides');
    }
  };

  if (loading) return <div className="max-w-2xl mx-auto px-5 py-10 text-sm text-ink/50">Loading…</div>;

  if (!ride) {
    return (
      <div className="max-w-2xl mx-auto px-5 py-10">
        <h1 className="font-display text-2xl md:text-3xl mb-4">Current ride</h1>
        <p className="text-sm text-ink/50">You don't have an active ride. Accept one from Available rides to get started.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-5 py-10">
      <h1 className="font-display text-2xl md:text-3xl mb-8">Current ride</h1>

      <div className="bg-white rounded-2xl border border-ink/10 p-6">
        {step === 'trip' && (
          <>
            <p className="text-xs px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 inline-block mb-4">{ride.status}</p>

            <p className="text-sm font-medium mb-1">{ride.riderName}</p>
            {ride.riderPhone && (
              <a href={`tel:${ride.riderPhone}`} className="inline-flex items-center gap-2 text-xs text-brand-700 mb-4">
                <Phone size={13} /> {ride.riderPhone}
              </a>
            )}

            <div className="text-sm text-ink/60 space-y-1 mb-5">
              <p><span className="text-ink/40">From:</span> {ride.pickupAddress}</p>
              <p><span className="text-ink/40">To:</span> {ride.dropoffAddress}</p>
              {ride.estimatedFare != null && <p><span className="text-ink/40">Earning for this ride:</span> ₹{ride.estimatedFare}</p>}
            </div>

            {error && <p className="text-sm text-red-600 mb-4">{error}</p>}

            <div className="flex gap-2">
              {ride.status === 'ACCEPTED' && (
                <button disabled={busy} onClick={() => doAction(startRide)} className="px-5 py-2.5 rounded-xl bg-ink text-paper text-sm disabled:opacity-50">
                  Start trip
                </button>
              )}
              {ride.status === 'IN_PROGRESS' && (
                <button disabled={busy} onClick={() => doAction(completeRide)} className="px-5 py-2.5 rounded-xl bg-ink text-paper text-sm disabled:opacity-50">
                  Reached destination
                </button>
              )}
              <button disabled={busy} onClick={handleCancelRide} className="px-5 py-2.5 rounded-xl border border-red-200 text-red-600 text-sm disabled:opacity-50">
                Cancel
              </button>
            </div>
          </>
        )}

        {step === 'payment' && (
          <>
            <p className="text-xs px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 inline-block mb-4">Trip completed</p>
            <p className="text-sm text-ink/60 mb-1">Fare to collect</p>
            <p className="font-display text-3xl mb-6">₹{ride.finalFare ?? ride.estimatedFare}</p>

            <p className="text-xs text-ink/40 mb-2">Payment method</p>
            <div className="flex gap-2 mb-6">
              {PAYMENT_METHODS.map((m) => (
                <button
                  key={m}
                  onClick={() => setPaymentMethod(m)}
                  className={`flex-1 px-4 py-2.5 rounded-lg text-sm border ${
                    paymentMethod === m ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-ink/10 text-ink/60'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            <button onClick={confirmPayment} className="w-full px-5 py-3 rounded-xl bg-ink text-paper text-sm font-medium">
              Confirm {paymentMethod} payment received
            </button>
            <p className="text-xs text-ink/40 mt-3">Payment collection is simulated in this demo — no live payment gateway is connected.</p>
          </>
        )}

        {step === 'done' && (
          <>
            <p className="font-display text-xl mb-2">Payment confirmed</p>
            <p className="text-sm text-ink/60 mb-6">Nice work — that ride has been added to your earnings. Go back online to receive your next request.</p>
            <button disabled={busy} onClick={goBackOnline} className="w-full px-5 py-3 rounded-xl bg-brand-600 text-white text-sm font-medium disabled:opacity-60">
              {busy ? 'Going online…' : 'Go online for next ride'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

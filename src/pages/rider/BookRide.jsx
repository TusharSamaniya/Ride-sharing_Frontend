import { useEffect, useMemo, useRef, useState } from 'react';
import { MapPin, Navigation, ArrowUpDown, X, Phone, Star } from 'lucide-react';
import RideMap from '../../components/RideMap';
import LocationSearchInput from '../../components/LocationSearchInput';
import { reverseGeocode, distanceKm } from '../../utils/geocode';
import { requestRide, getRideById, cancelRide } from '../../api/rides';
import { useRideSocket } from '../../hooks/useRideSocket';
import { extractErrorMessage } from '../../utils/errors';

const STATUS_LABEL = {
  REQUESTED: 'Waiting for a driver to accept your ride…',
  ACCEPTED: 'Your driver is on the way to pick you up',
  DRIVER_ARRIVED: 'Your driver has arrived',
  IN_PROGRESS: 'Trip in progress',
  COMPLETED: 'Trip completed',
  CANCELLED: 'Ride cancelled'
};

const VEHICLES = [
  { type: 'BIKE', label: 'Bike', perKm: 6, base: 15 },
  { type: 'AUTO', label: 'Auto', perKm: 9, base: 20 },
  { type: 'HATCHBACK', label: 'Hatchback', perKm: 12, base: 30 },
  { type: 'SEDAN', label: 'Sedan', perKm: 15, base: 40 },
  { type: 'SUV', label: 'SUV', perKm: 20, base: 60 }
];

export default function BookRide() {
  const [pickup, setPickup] = useState(null); // { lat, lng, label }
  const [drop, setDrop] = useState(null);
  const [vehicle, setVehicle] = useState('SEDAN');
  const [ride, setRide] = useState(null);
  const [driverLoc, setDriverLoc] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const pollRef = useRef(null);

  const { connected } = useRideSocket(ride?.rideId, {
    onStatus: (status) => setRide((r) => (r ? { ...r, status } : r)),
    onDriverLocation: (loc) => setDriverLoc(loc)
  });

  useEffect(() => {
    if (!ride?.rideId || ['COMPLETED', 'CANCELLED'].includes(ride.status)) return undefined;
    pollRef.current = setInterval(async () => {
      try {
        setRide(await getRideById(ride.rideId));
      } catch {
        /* ignore transient errors */
      }
    }, 6000);
    return () => clearInterval(pollRef.current);
  }, [ride?.rideId, ride?.status]);

  const km = pickup && drop ? distanceKm(pickup, drop) : 0;
  const fares = useMemo(
    () => VEHICLES.map((v) => ({ ...v, fare: Math.round(v.base + v.perKm * km) })),
    [km]
  );
  const selectedFare = fares.find((f) => f.type === vehicle)?.fare;

  const swap = () => {
    const p = pickup;
    setPickup(drop);
    setDrop(p);
  };

  const handleMapClick = async (latlng) => {
    const label = await reverseGeocode(latlng.lat, latlng.lng);
    if (!pickup) setPickup({ ...latlng, label });
    else setDrop({ ...latlng, label });
  };

  const requestNewRide = async () => {
    if (!pickup || !drop) return;
    setSubmitting(true);
    setErrorMsg('');
    try {
      const created = await requestRide({
        pickupLatitude: pickup.lat,
        pickupLongitude: pickup.lng,
        pickupAddress: pickup.label,
        dropoffLatitude: drop.lat,
        dropoffLongitude: drop.lng,
        dropoffAddress: drop.label
      });
      setRide(created);
    } catch (e) {
      setErrorMsg(extractErrorMessage(e, 'Could not request a ride. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = async () => {
    if (!ride) return;
    try {
      await cancelRide(ride.rideId, 'Cancelled by rider');
      setRide((r) => ({ ...r, status: 'CANCELLED' }));
    } catch (e) {
      setErrorMsg(extractErrorMessage(e, 'Could not cancel the ride.'));
    }
  };

  const resetForNewRide = () => {
    setRide(null);
    setDriverLoc(null);
    setPickup(null);
    setDrop(null);
  };

  const active = ride && !['COMPLETED', 'CANCELLED'].includes(ride.status);
  const waiting = ride?.status === 'REQUESTED';

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      <p className="text-xs font-medium text-brand-600 mb-1">BOOK A RIDE</p>
      <h1 className="font-display text-2xl md:text-3xl mb-8">Where are you headed?</h1>

      <div className="grid md:grid-cols-[400px_1fr] gap-6">
        <div className="space-y-4">
          {!ride && (
            <div className="bg-white rounded-2xl border border-ink/10 p-6">
              <p className="text-xs text-ink/50 mb-3">Select locations, get an instant estimate, and book in one click.</p>

              <div className="space-y-1 mb-2">
                <p className="text-xs text-ink/40 mb-1">Pickup location</p>
                <LocationSearchInput
                  icon={<MapPin size={16} className="text-brand-600 shrink-0" />}
                  placeholder="Select pickup point"
                  value={pickup?.label}
                  onSelect={(p) => setPickup({ lat: p.lat, lng: p.lng, label: p.label })}
                />
              </div>

              <div className="flex justify-end -my-1 relative z-10">
                <button onClick={swap} className="p-1.5 rounded-full border border-ink/10 bg-white" aria-label="Swap pickup and drop-off">
                  <ArrowUpDown size={14} className="text-ink/50" />
                </button>
              </div>

              <div className="space-y-1 mb-5">
                <p className="text-xs text-ink/40 mb-1">Drop-off location</p>
                <LocationSearchInput
                  icon={<Navigation size={16} className="text-ink/40 shrink-0" />}
                  placeholder="Select destination"
                  value={drop?.label}
                  onSelect={(p) => setDrop({ lat: p.lat, lng: p.lng, label: p.label })}
                />
              </div>

              {pickup && drop && (
                <>
                  <p className="text-xs text-ink/40 mb-2">{km.toFixed(1)} km · choose your ride</p>
                  <div className="grid grid-cols-2 gap-2 mb-5">
                    {fares.map((v) => (
                      <button
                        key={v.type}
                        onClick={() => setVehicle(v.type)}
                        className={`text-left px-3.5 py-2.5 rounded-lg border transition-colors ${
                          v.type === vehicle ? 'border-brand-600 bg-brand-50' : 'border-ink/10 hover:border-ink/30'
                        }`}
                      >
                        <p className="text-sm font-medium">{v.label}</p>
                        <p className="text-xs text-ink/50">₹{v.fare}</p>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {errorMsg && <p className="text-sm text-red-600 mb-3">{errorMsg}</p>}

              {pickup && drop ? (
                <button
                  disabled={submitting}
                  onClick={requestNewRide}
                  className="w-full px-5 py-3 rounded-xl bg-ink text-paper font-medium text-sm disabled:opacity-50"
                >
                  {submitting ? 'Requesting…' : `Request ${VEHICLES.find((v) => v.type === vehicle).label} · ₹${selectedFare}`}
                </button>
              ) : (
                <button disabled className="w-full px-5 py-3 rounded-xl bg-ink/10 text-ink/40 font-medium text-sm">
                  Get fare estimate
                </button>
              )}

              <p className="text-xs text-ink/40 mt-4 bg-ink/5 rounded-lg px-3 py-2.5">
                A driver must be online for your ride to be assigned. Drivers go online from their dashboard.
              </p>
            </div>
          )}

          {ride && (
            <div className="bg-white rounded-2xl border border-ink/10 p-5">
              <p className="text-sm font-medium mb-1">{STATUS_LABEL[ride.status] || ride.status}</p>
              <p className="text-xs text-ink/40 mb-4">{connected ? 'Live updates connected' : 'Reconnecting…'}</p>

              {waiting && (
                <div className="flex items-center gap-3 bg-brand-50 text-brand-700 text-sm rounded-lg px-4 py-3 mb-4">
                  <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
                  Your ride is waiting — please wait for a driver to accept
                </div>
              )}

              {ride.driverId && (
                <div className="border-t border-ink/10 pt-4 mt-1 space-y-2">
                  <p className="text-sm font-medium">{ride.driverName}</p>
                  <div className="flex items-center gap-1 text-xs text-ink/60">
                    <Star size={12} className="fill-amber-400 text-amber-400" /> {ride.driverRating ?? '—'}
                  </div>
                  <p className="text-xs text-ink/60">{ride.vehicleColor} {ride.vehicleMake} {ride.vehicleModel} · {ride.licensePlate}</p>
                  {ride.driverPhone && (
                    <a href={`tel:${ride.driverPhone}`} className="inline-flex items-center gap-2 text-xs text-brand-700 mt-1">
                      <Phone size={13} /> {ride.driverPhone}
                    </a>
                  )}
                </div>
              )}

              <div className="text-xs text-ink/60 mt-4 space-y-1 border-t border-ink/10 pt-4">
                <p><span className="text-ink/40">From:</span> {ride.pickupAddress}</p>
                <p><span className="text-ink/40">To:</span> {ride.dropoffAddress}</p>
                {ride.estimatedFare != null && <p><span className="text-ink/40">Estimated fare:</span> ₹{ride.estimatedFare}</p>}
              </div>

              {active ? (
                <button onClick={handleCancel} className="w-full mt-5 px-5 py-2.5 rounded-xl border border-red-200 text-red-600 text-sm flex items-center justify-center gap-2">
                  <X size={14} /> Cancel ride
                </button>
              ) : (
                <button onClick={resetForNewRide} className="w-full mt-5 px-5 py-2.5 rounded-xl bg-ink text-paper text-sm">
                  Book another ride
                </button>
              )}
            </div>
          )}
        </div>

        <RideMap
          height={560}
          pickup={pickup}
          drop={drop}
          driverLocation={driverLoc}
          onMapClick={!ride ? handleMapClick : undefined}
        />
      </div>
    </div>
  );
}

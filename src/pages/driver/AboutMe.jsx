import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import ProfileCard from '../../components/ProfileCard';
import { getMyDriverProfile, setAvailability } from '../../api/drivers';

export default function AboutMe() {
  const [driver, setDriver] = useState(null);
  const [toggling, setToggling] = useState(false);

  useEffect(() => {
    getMyDriverProfile().then(setDriver);
  }, []);

  const toggleAvailability = async () => {
    if (!driver) return;
    setToggling(true);
    try {
      await setAvailability(!driver.isAvailable);
      setDriver((d) => ({ ...d, isAvailable: !d.isAvailable }));
    } finally {
      setToggling(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto px-5 py-10">
      <h1 className="font-display text-2xl md:text-3xl mb-8">About me</h1>
      <ProfileCard>
        {driver && (
          <div className="border-t border-ink/10 mt-6 pt-5 space-y-2 text-sm">
            <div className="flex items-center gap-1 mb-2">
              <Star size={14} className="fill-amber-400 text-amber-400" />
              <span className="font-medium">{driver.averageRating ?? '—'}</span>
              <span className="text-ink/40">· {driver.totalRides ?? 0} rides completed</span>
            </div>
            <p><span className="text-ink/40">Vehicle:</span> {driver.vehicleColor} {driver.vehicleMake} {driver.vehicleModel}</p>
            <p><span className="text-ink/40">Plate:</span> {driver.licensePlate}</p>
            <p><span className="text-ink/40">Type:</span> {driver.vehicleType}</p>
            <p><span className="text-ink/40">Licence:</span> {driver.licenseNumber}</p>
            <p><span className="text-ink/40">Verified:</span> {driver.isVerified ? 'Yes' : 'Pending review'}</p>

            <button
              onClick={toggleAvailability}
              disabled={toggling}
              className={`mt-4 w-full px-4 py-2.5 rounded-lg text-sm font-medium ${
                driver.isAvailable ? 'bg-ink/5 text-ink' : 'bg-brand-600 text-white'
              }`}
            >
              {driver.isAvailable ? 'Go offline' : 'Go online'}
            </button>
          </div>
        )}
      </ProfileCard>
    </div>
  );
}

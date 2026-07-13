import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Navigation } from 'lucide-react';
import FareCalculator from '../../components/FareCalculator';

export default function BookRidePreview() {
  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');

  return (
    <div className="max-w-6xl mx-auto px-5 py-16">
      <h1 className="font-display text-3xl md:text-4xl mb-3">Book a ride</h1>
      <p className="text-ink/60 mb-10 max-w-lg">Enter your pickup and drop-off to see an estimated fare. Sign up to actually request a ride and get matched with a driver.</p>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div className="bg-white rounded-2xl border border-ink/10 p-6 md:p-8">
          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-3 border border-ink/10 rounded-lg px-4 py-3">
              <MapPin size={18} className="text-brand-600" />
              <input
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                placeholder="Pickup location"
                className="flex-1 outline-none text-sm bg-transparent"
              />
            </div>
            <div className="flex items-center gap-3 border border-ink/10 rounded-lg px-4 py-3">
              <Navigation size={18} className="text-ink/40" />
              <input
                value={drop}
                onChange={(e) => setDrop(e.target.value)}
                placeholder="Drop-off location"
                className="flex-1 outline-none text-sm bg-transparent"
              />
            </div>
          </div>

          {(pickup || drop) && (
            <p className="text-sm text-ink/60 mb-6">
              <span className="font-medium text-ink">{pickup || '...'}</span> to{' '}
              <span className="font-medium text-ink">{drop || '...'}</span>
            </p>
          )}

          <Link to="/signup" className="block text-center w-full px-6 py-3 rounded-xl bg-ink text-paper font-medium">
            Sign up to request this ride
          </Link>
          <p className="text-center text-xs text-ink/40 mt-3">
            Already have an account? <Link to="/login" className="underline">Log in</Link>
          </p>
        </div>

        <FareCalculator />
      </div>
    </div>
  );
}

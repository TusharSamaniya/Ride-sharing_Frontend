import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerAsDriver, getMyDriverProfile } from '../../api/drivers';
import { extractErrorMessage } from '../../utils/errors';

const VEHICLE_TYPES = ['BIKE', 'AUTO', 'HATCHBACK', 'SEDAN', 'SUV', 'SPORTSCAR'];

export default function Onboarding() {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);
  const [form, setForm] = useState({
    licenseNumber: '',
    vehicleMake: '',
    vehicleModel: '',
    vehicleColor: '',
    vehicleYear: new Date().getFullYear().toString(),
    licensePlate: '',
    vehicleType: 'SEDAN'
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // If we already stored a "driver profile exists" flag, skip the API call
    // entirely — avoids loops when the backend is cold-starting on Render.
    if (localStorage.getItem('rs_driver_registered') === 'true') {
      navigate('/driver/available-rides', { replace: true });
      return;
    }
    // Otherwise check with the API (handles page refresh after registration)
    getMyDriverProfile()
      .then(() => {
        localStorage.setItem('rs_driver_registered', 'true');
        navigate('/driver/available-rides', { replace: true });
      })
      .catch((err) => {
        // 404 / "Driver profile not found" = genuinely not registered yet
        // Any other error (network, 500) = don't assume missing, just show form
        const status = err?.response?.status;
        if (!status || status === 404 || status === 400) {
          setChecking(false); // show the form
        } else {
          // Server error or no response — show form but with a warning
          setError('Could not verify your driver profile status. You can still fill in the form.');
          setChecking(false);
        }
      });
  }, [navigate]);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      // vehicleType MUST match the enum name exactly (uppercase).
      // vehicleYear must be an integer.
      await registerAsDriver({
        licenseNumber: form.licenseNumber.trim(),
        vehicleMake: form.vehicleMake.trim(),
        vehicleModel: form.vehicleModel.trim(),
        vehicleColor: form.vehicleColor.trim(),
        vehicleYear: form.vehicleYear ? parseInt(form.vehicleYear, 10) : null,
        licensePlate: form.licensePlate.trim(),
        vehicleType: form.vehicleType  // already uppercase from the select options
      });
      // Store flag so RequireDriverProfile never bounces us back to this page
      localStorage.setItem('rs_driver_registered', 'true');
      navigate('/driver/available-rides', { replace: true });
    } catch (err) {
      const msg = extractErrorMessage(err, 'Could not save your driver details. Please check the form and try again.');
      setError(msg);
    } finally {
      setSaving(false);
    }
  };

  if (checking) {
    return (
      <div className="max-w-md mx-auto px-5 py-16 text-center">
        <p className="text-sm text-ink/50">Checking your driver profile…</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-5 py-14">
      <h1 className="font-display text-2xl mb-1">Complete your driver profile</h1>
      <p className="text-sm text-ink/60 mb-8">
        Add your licence and vehicle details so riders can be matched with you.
        This only needs to be done once.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs text-ink/50 mb-1 block">Licence number *</label>
          <input
            required
            placeholder="e.g. DL-0420260012345"
            value={form.licenseNumber}
            onChange={update('licenseNumber')}
            className="w-full border border-ink/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-ink/50 mb-1 block">Vehicle make *</label>
            <input
              required
              placeholder="e.g. Toyota"
              value={form.vehicleMake}
              onChange={update('vehicleMake')}
              className="border border-ink/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-500 w-full"
            />
          </div>
          <div>
            <label className="text-xs text-ink/50 mb-1 block">Model *</label>
            <input
              required
              placeholder="e.g. Innova"
              value={form.vehicleModel}
              onChange={update('vehicleModel')}
              className="border border-ink/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-500 w-full"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-ink/50 mb-1 block">Colour</label>
            <input
              placeholder="e.g. White"
              value={form.vehicleColor}
              onChange={update('vehicleColor')}
              className="border border-ink/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-500 w-full"
            />
          </div>
          <div>
            <label className="text-xs text-ink/50 mb-1 block">Year</label>
            <input
              type="number"
              min="2000"
              max={new Date().getFullYear()}
              placeholder="e.g. 2022"
              value={form.vehicleYear}
              onChange={update('vehicleYear')}
              className="border border-ink/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-500 w-full"
            />
          </div>
        </div>

        <div>
          <label className="text-xs text-ink/50 mb-1 block">Licence plate *</label>
          <input
            required
            placeholder="e.g. ABC-4827"
            value={form.licensePlate}
            onChange={update('licensePlate')}
            className="w-full border border-ink/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-500"
          />
        </div>

        <div>
          <label className="text-xs text-ink/50 mb-1 block">Vehicle type *</label>
          <select
            value={form.vehicleType}
            onChange={update('vehicleType')}
            className="w-full border border-ink/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-500 bg-white"
          >
            {VEHICLE_TYPES.map((t) => (
              <option key={t} value={t}>
                {t.charAt(0) + t.slice(1).toLowerCase()}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={saving}
          className="w-full px-6 py-3 rounded-xl bg-ink text-paper font-medium text-sm disabled:opacity-60"
        >
          {saving ? 'Saving your details…' : 'Finish setup'}
        </button>
      </form>
    </div>
  );
}

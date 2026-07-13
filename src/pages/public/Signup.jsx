import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Signup() {
  const { register, loading, error } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phoneNumber: '',
    role: 'RIDER'
  });
  const [fieldErrors, setFieldErrors] = useState({});

  const update = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    setFieldErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFieldErrors({});

    // Client-side phone validation matching backend pattern ^[0-9]{10}$
    const phone = form.phoneNumber.replace(/\s/g, '');
    if (phone && !/^[0-9]{10}$/.test(phone)) {
      setFieldErrors({ phoneNumber: 'Phone number must be exactly 10 digits (numbers only)' });
      return;
    }

    try {
      const user = await register({ ...form, phoneNumber: phone || undefined });
      // Drivers need to complete their vehicle profile first
      navigate(user.role === 'DRIVER' ? '/driver/onboarding' : '/rider/book');
    } catch {
      // error is surfaced via AuthContext
    }
  };

  return (
    <div className="max-w-sm mx-auto px-5 py-16">
      <h1 className="font-display text-2xl mb-1">Create your account</h1>
      <p className="text-sm text-ink/60 mb-8">
        Sign up as a rider to book trips, or a driver to start earning.
      </p>

      {/* Role selector */}
      <div className="flex gap-2 mb-6">
        {['RIDER', 'DRIVER'].map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setForm({ ...form, role: r })}
            className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium border ${
              form.role === r
                ? 'border-brand-600 bg-brand-50 text-brand-700'
                : 'border-ink/10 text-ink/60 hover:border-ink/30'
            }`}
          >
            {r === 'RIDER' ? '🚗  I want to ride' : '🚖  I want to drive'}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <input
              required
              placeholder="First name"
              value={form.firstName}
              onChange={update('firstName')}
              className="w-full border border-ink/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-500"
            />
            {fieldErrors.firstName && <p className="text-xs text-red-600 mt-1">{fieldErrors.firstName}</p>}
          </div>
          <div>
            <input
              required
              placeholder="Last name"
              value={form.lastName}
              onChange={update('lastName')}
              className="w-full border border-ink/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-500"
            />
            {fieldErrors.lastName && <p className="text-xs text-red-600 mt-1">{fieldErrors.lastName}</p>}
          </div>
        </div>

        <div>
          <input
            required
            type="email"
            placeholder="Email address"
            value={form.email}
            onChange={update('email')}
            className="w-full border border-ink/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-500"
          />
          {fieldErrors.email && <p className="text-xs text-red-600 mt-1">{fieldErrors.email}</p>}
        </div>

        <div>
          <input
            placeholder="Phone number (10 digits, optional)"
            value={form.phoneNumber}
            onChange={update('phoneNumber')}
            className="w-full border border-ink/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-500"
          />
          {fieldErrors.phoneNumber && (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.phoneNumber}</p>
          )}
          <p className="text-xs text-ink/40 mt-1">Enter 10 digits only, e.g. 9876543210</p>
        </div>

        <div>
          <input
            required
            type="password"
            placeholder="Password (min 8 characters)"
            value={form.password}
            onChange={update('password')}
            className="w-full border border-ink/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-500"
          />
          {fieldErrors.password && <p className="text-xs text-red-600 mt-1">{fieldErrors.password}</p>}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full px-6 py-3 rounded-xl bg-ink text-paper font-medium text-sm disabled:opacity-60"
        >
          {loading ? 'Creating your account…' : 'Sign up'}
        </button>
      </form>

      <p className="text-sm text-ink/60 mt-6">
        Already have an account?{' '}
        <Link to="/login" className="underline text-ink">
          Log in
        </Link>
      </p>
    </div>
  );
}

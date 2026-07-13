import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await login(email, password);
      navigate(user.role === 'DRIVER' ? '/driver/available-rides' : '/rider/book');
    } catch {
      /* error already surfaced via context */
    }
  };

  return (
    <div className="max-w-sm mx-auto px-5 py-20">
      <h1 className="font-display text-2xl mb-1">Welcome back</h1>
      <p className="text-sm text-ink/60 mb-8">Log in to book a ride or manage your trips.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          required
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-ink/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-500"
        />
        <input
          required
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-ink/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-500"
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button disabled={loading} className="w-full px-6 py-3 rounded-xl bg-ink text-paper font-medium text-sm disabled:opacity-60">
          {loading ? 'Logging in…' : 'Log in'}
        </button>
      </form>

      <p className="text-sm text-ink/60 mt-6">
        Don't have an account? <Link to="/signup" className="underline text-ink">Sign up</Link>
      </p>
    </div>
  );
}

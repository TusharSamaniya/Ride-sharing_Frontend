import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { getMyDriverProfile } from '../api/drivers';

export default function RequireDriverProfile({ children }) {
  const [status, setStatus] = useState('checking');

  useEffect(() => {
    // Fast path: if registration succeeded in this browser session/before,
    // we stored a flag — no network call needed.
    if (localStorage.getItem('rs_driver_registered') === 'true') {
      setStatus('ok');
      return;
    }

    getMyDriverProfile()
      .then(() => {
        localStorage.setItem('rs_driver_registered', 'true');
        setStatus('ok');
      })
      .catch((err) => {
        const status = err?.response?.status;
        // Only redirect to onboarding for a genuine "profile doesn't exist" error.
        // 404 or 400 with "Driver profile not found" = needs onboarding.
        // Network errors (no status) or 5xx = unknown; DON'T redirect to onboarding
        // as that creates an infinite loop — show a retry prompt instead.
        if (status === 404 || status === 400) {
          setStatus('missing');
        } else {
          // Network error / server error — let them retry rather than loop
          setStatus('error');
        }
      });
  }, []);

  if (status === 'checking') {
    return (
      <div className="max-w-lg mx-auto px-5 py-16 text-center text-sm text-ink/50">
        Loading your profile…
      </div>
    );
  }

  if (status === 'missing') {
    return <Navigate to="/driver/onboarding" replace />;
  }

  if (status === 'error') {
    return (
      <div className="max-w-lg mx-auto px-5 py-16 text-center">
        <p className="text-sm text-ink/60 mb-4">
          Could not load your driver profile right now. The server may be waking up — please wait a moment and try again.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="px-5 py-2.5 rounded-xl bg-ink text-paper text-sm"
        >
          Retry
        </button>
      </div>
    );
  }

  return children;
}

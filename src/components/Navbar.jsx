import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Car, Menu, X, Bell, Circle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const publicLinks = [
  { to: '/', label: 'Home' },
  { to: '/book-ride', label: 'Book a ride' },
  { to: '/become-a-driver', label: 'Become a driver' },
  { to: '/safety', label: 'Safety' },
  { to: '/about', label: 'About us' }
];

const linkClass = ({ isActive }) =>
  `text-sm transition-colors ${isActive ? 'text-ink font-medium' : 'text-ink/60 hover:text-ink'}`;

function Avatar({ name }) {
  const initials = (name || 'U').slice(0, 2).toUpperCase();
  return (
    <div className="w-9 h-9 rounded-full bg-brand-500 text-white flex items-center justify-center text-xs font-medium">
      {initials}
    </div>
  );
}

export default function Navbar() {
  const { isAuthenticated, isDriver, user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const doLogout = () => {
    logout();
    navigate('/');
  };

  const riderLinks = [
    { to: '/rider/book', label: 'Book a ride' },
    { to: '/rider/my-rides', label: 'My rides' },
    { to: '/rider/about-me', label: 'About me' }
  ];

  const driverLinks = [
    { to: '/driver/available-rides', label: 'Available rides' },
    { to: '/driver/current-ride', label: 'Current ride' },
    { to: '/driver/earnings', label: 'Earnings' },
    { to: '/driver/about-me', label: 'About me' }
  ];

  const links = !isAuthenticated ? publicLinks : isDriver ? driverLinks : riderLinks;

  return (
    <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur border-b border-ink/10">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link to={isAuthenticated ? (isDriver ? '/driver/available-rides' : '/rider/book') : '/'} className="flex items-center gap-2 font-display text-lg">
          <Car size={20} className="text-brand-600" strokeWidth={2} />
          RideShare
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          {!isAuthenticated ? (
            <>
              <Link to="/login" className="text-sm px-4 py-2 rounded-md border border-ink/15 hover:border-ink/30">
                Log in
              </Link>
              <Link to="/signup" className="text-sm px-4 py-2 rounded-md bg-ink text-paper hover:bg-ink/90">
                Sign up
              </Link>
            </>
          ) : (
            <>
              {isDriver && (
                <span className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-brand-50 text-brand-700">
                  <Circle size={8} className="fill-brand-500 text-brand-500" /> Online
                </span>
              )}
              <Bell size={18} className="text-ink/50" />
              <button onClick={doLogout} className="text-sm text-ink/60 hover:text-ink">
                Log out
              </button>
              <Avatar name={user?.firstName} />
            </>
          )}
        </div>

        <button className="lg:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-ink/10 bg-paper px-5 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
          {!isAuthenticated ? (
            <div className="flex gap-3 pt-2">
              <Link to="/login" className="flex-1 text-center text-sm px-4 py-2 rounded-md border border-ink/15" onClick={() => setOpen(false)}>
                Log in
              </Link>
              <Link to="/signup" className="flex-1 text-center text-sm px-4 py-2 rounded-md bg-ink text-paper" onClick={() => setOpen(false)}>
                Sign up
              </Link>
            </div>
          ) : (
            <button onClick={doLogout} className="text-left text-sm text-ink/60">
              Log out
            </button>
          )}
        </div>
      )}
    </header>
  );
}

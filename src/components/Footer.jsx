import { Link } from 'react-router-dom';
import { Car, Github, Linkedin, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-paper/70">
      <div className="max-w-6xl mx-auto px-5 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 text-paper font-display text-lg mb-3">
            <Car size={18} /> RideShare
          </div>
          <p className="text-sm">A ride whenever you need one, and an income whenever you're free.</p>
        </div>
        <div>
          <p className="text-paper text-sm font-medium mb-3">Company</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-paper">About us</Link></li>
            <li><Link to="/safety" className="hover:text-paper">Safety</Link></li>
            <li><Link to="/become-a-driver" className="hover:text-paper">Become a driver</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-paper text-sm font-medium mb-3">Product</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/book-ride" className="hover:text-paper">Book a ride</Link></li>
            <li><Link to="/" className="hover:text-paper">Pricing</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-paper text-sm font-medium mb-3">Connect</p>
          <div className="flex gap-4">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} className="hover:text-paper" /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter"><Twitter size={18} className="hover:text-paper" /></a>
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} className="hover:text-paper" /></a>
            <a href="mailto:hello@example.com" aria-label="Email"><Mail size={18} className="hover:text-paper" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-paper/10 py-5 text-center text-xs">© {new Date().getFullYear()} RideShare. Built as a portfolio project.</div>
    </footer>
  );
}

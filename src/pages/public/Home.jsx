import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, ShieldCheck, Wallet, Bike, Car, Truck, ChevronDown } from 'lucide-react';
import FareCalculator from '../../components/FareCalculator';

const steps = [
  { title: 'Set your pickup and drop', desc: 'Tell us where you are and where you\'re headed.' },
  { title: 'Choose your ride', desc: 'Pick from bikes, autos, hatchbacks, sedans, and SUVs.' },
  { title: 'Track it live', desc: 'Watch your driver arrive on the map, in real time.' },
  { title: 'Arrive, rate, done', desc: 'Pay in-app and rate your trip in a tap.' }
];

const services = [
  { icon: Bike, name: 'Bike', desc: 'Quick and affordable for solo trips.' },
  { icon: Car, name: 'Sedan', desc: 'Comfortable rides for everyday travel.' },
  { icon: Truck, name: 'SUV', desc: 'Extra space for groups and luggage.' }
];

const faqs = [
  { q: 'How is the fare calculated?', a: 'Fares are based on distance, vehicle type, and current demand. You\'ll always see an estimate before you confirm.' },
  { q: 'Can I cancel a ride after booking?', a: 'Yes, you can cancel from the My Rides page before the driver arrives. A small fee may apply after acceptance.' },
  { q: 'How do I become a driver?', a: 'Head to the Become a driver page, sign up, and complete your vehicle details — you can start accepting rides right after.' },
  { q: 'Is my ride tracked for safety?', a: 'Every ride is tracked live on the map and shared with emergency contacts if you choose to enable it.' }
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-ink/10 py-4">
      <button className="w-full flex items-center justify-between text-left" onClick={() => setOpen((o) => !o)}>
        <span className="font-medium">{q}</span>
        <ChevronDown size={18} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <p className="text-sm text-ink/60 mt-2">{a}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 pt-16 pb-20 md:pt-24 md:pb-28 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-brand-600 text-sm font-medium mb-3">Wherever you're going</p>
            <h1 className="font-display text-4xl md:text-5xl leading-tight mb-5">A ride in minutes, a driver you can trust</h1>
            <p className="text-ink/60 mb-8 max-w-md">Book a bike, auto, or car in seconds. Track your ride live and split the fare with friends — all from one app.</p>
            <div className="flex gap-3">
              <Link to="/book-ride" className="px-6 py-3 rounded-xl bg-ink text-paper font-medium">Book a ride</Link>
              <Link to="/become-a-driver" className="px-6 py-3 rounded-xl border border-ink/15 font-medium">Become a driver</Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.15 }}>
            <img src="https://picsum.photos/seed/rideshare-hero/900/700" alt="A rider being picked up by a driver" className="rounded-2xl w-full object-cover aspect-[4/3]" />
          </motion.div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-16 border-t border-ink/10">
        <h2 className="font-display text-2xl md:text-3xl mb-10">How it works</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-white rounded-xl border border-ink/10 p-5"
            >
              <p className="text-brand-600 font-display text-2xl mb-3">{String(i + 1).padStart(2, '0')}</p>
              <p className="font-medium mb-1">{s.title}</p>
              <p className="text-sm text-ink/60">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-16 border-t border-ink/10 grid md:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="font-display text-2xl md:text-3xl mb-4">Know before you go</h2>
          <p className="text-ink/60 mb-6 max-w-md">Get an instant fare estimate for your trip, before you even open the app.</p>
          <div className="space-y-4 max-w-sm">
            <div className="flex gap-3 items-start">
              <MapPin className="text-brand-600 mt-0.5" size={18} />
              <p className="text-sm text-ink/60">Prices shown are estimates and may vary with live traffic and demand.</p>
            </div>
            <div className="flex gap-3 items-start">
              <Wallet className="text-brand-600 mt-0.5" size={18} />
              <p className="text-sm text-ink/60">Pay by card, wallet, or cash — whatever works for you.</p>
            </div>
            <div className="flex gap-3 items-start">
              <ShieldCheck className="text-brand-600 mt-0.5" size={18} />
              <p className="text-sm text-ink/60">Every driver is verified before their first ride.</p>
            </div>
          </div>
        </div>
        <FareCalculator />
      </section>

      <section className="max-w-6xl mx-auto px-5 py-16 border-t border-ink/10">
        <h2 className="font-display text-2xl md:text-3xl mb-10">Choose your ride</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.name} className="bg-white rounded-xl border border-ink/10 p-6">
              <s.icon className="text-brand-600 mb-4" size={28} />
              <p className="font-medium mb-1">{s.name}</p>
              <p className="text-sm text-ink/60">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-5 py-16 border-t border-ink/10">
        <h2 className="font-display text-2xl md:text-3xl mb-6">Frequently asked questions</h2>
        {faqs.map((f) => (
          <FAQItem key={f.q} {...f} />
        ))}
      </section>
    </div>
  );
}

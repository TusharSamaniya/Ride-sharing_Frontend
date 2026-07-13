import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserPlus, ClipboardList, CarFront, Wallet } from 'lucide-react';

const steps = [
  { icon: UserPlus, title: 'Create your account', desc: 'Sign up and choose "Driver" as your account type.' },
  { icon: ClipboardList, title: 'Add your driver details', desc: 'Enter your licence number and vehicle information — make, model, colour, plate, and type.' },
  { icon: CarFront, title: 'Go online', desc: 'Toggle yourself available whenever you want to start receiving ride requests nearby.' },
  { icon: Wallet, title: 'Get paid', desc: 'Track your earnings after every completed ride, right from your dashboard.' }
];

export default function BecomeDriver() {
  return (
    <div>
      <section className="max-w-6xl mx-auto px-5 py-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="font-display text-3xl md:text-4xl mb-4">Drive when you want, earn what you need</h1>
          <p className="text-ink/60 mb-8 max-w-md">Set your own hours, keep your own vehicle, and get paid for every ride you complete.</p>
          <Link to="/signup" className="inline-block px-6 py-3 rounded-xl bg-ink text-paper font-medium">Sign up to drive</Link>
        </div>
        <img src="https://picsum.photos/seed/rideshare-driver/900/700" alt="A driver in their car ready to accept rides" className="rounded-2xl w-full object-cover aspect-[4/3]" />
      </section>

      <section className="max-w-6xl mx-auto px-5 py-16 border-t border-ink/10">
        <h2 className="font-display text-2xl md:text-3xl mb-10">How to become a driver</h2>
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
              <s.icon className="text-brand-600 mb-4" size={24} />
              <p className="text-xs text-ink/40 mb-1">Step {i + 1}</p>
              <p className="font-medium mb-1">{s.title}</p>
              <p className="text-sm text-ink/60">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

import { useState } from 'react';
import { ShieldCheck, MapPinned, PhoneCall, Star, ChevronDown } from 'lucide-react';

const reasons = [
  { icon: ShieldCheck, title: 'Verified drivers', desc: 'Every driver completes a background check and vehicle inspection before their first ride.' },
  { icon: MapPinned, title: 'Live ride tracking', desc: 'Every trip is tracked from pickup to drop-off, visible to you at all times.' },
  { icon: PhoneCall, title: '24/7 support', desc: 'Reach a real person any time something feels off during a ride.' },
  { icon: Star, title: 'Two-way ratings', desc: 'Riders and drivers rate each other, keeping standards high on both sides.' }
];

const tips = [
  'Always check the driver\'s name, photo, and vehicle plate match the app before getting in.',
  'Share your live trip status with a friend or family member.',
  'Sit in the back seat when riding alone.',
  'Trust your instincts — you can cancel a ride at any point before it starts.'
];

const blogs = [
  { title: 'How we verify every driver on the platform', img: 'safety-blog-1' },
  { title: 'Five habits that make any ride safer', img: 'safety-blog-2' },
  { title: 'What happens after you report a ride', img: 'safety-blog-3' }
];

const faqs = [
  { q: 'What if I feel unsafe during a ride?', a: 'Use the in-app emergency button to alert support and share your live location immediately.' },
  { q: 'Are all drivers background checked?', a: 'Yes, every driver completes identity and licence verification before approval.' }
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

export default function Safety() {
  return (
    <div>
      <section className="max-w-6xl mx-auto px-5 py-16">
        <h1 className="font-display text-3xl md:text-4xl mb-3">Your safety, built into every ride</h1>
        <p className="text-ink/60 max-w-lg">From driver verification to live tracking, safety isn't a feature we added — it's the foundation everything else is built on.</p>
      </section>

      <section className="max-w-6xl mx-auto px-5 pb-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r) => (
            <div key={r.title} className="bg-white rounded-xl border border-ink/10 p-5">
              <r.icon className="text-brand-600 mb-4" size={24} />
              <p className="font-medium mb-1">{r.title}</p>
              <p className="text-sm text-ink/60">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-16 border-t border-ink/10 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="font-display text-2xl mb-6">Tips to stay safe</h2>
          <ul className="space-y-3">
            {tips.map((t) => (
              <li key={t} className="text-sm text-ink/60 flex gap-3">
                <span className="text-brand-600 mt-0.5">—</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <img src="https://picsum.photos/seed/rideshare-safety/800/600" alt="A driver checking their vehicle before a trip" className="rounded-2xl w-full object-cover aspect-[4/3]" />
      </section>

      <section className="max-w-6xl mx-auto px-5 py-16 border-t border-ink/10">
        <h2 className="font-display text-2xl mb-8">From the safety blog</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {blogs.map((b) => (
            <div key={b.title} className="bg-white rounded-xl border border-ink/10 overflow-hidden">
              <img src={`https://picsum.photos/seed/${b.img}/500/300`} alt="" className="w-full aspect-[5/3] object-cover" />
              <p className="font-medium p-4 text-sm">{b.title}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-5 py-16 border-t border-ink/10">
        <h2 className="font-display text-2xl mb-6">Safety FAQs</h2>
        {faqs.map((f) => (
          <FAQItem key={f.q} {...f} />
        ))}
      </section>
    </div>
  );
}

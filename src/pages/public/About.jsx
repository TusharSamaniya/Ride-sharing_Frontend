import { useState } from 'react';
import { Linkedin, Twitter, Mail, Github } from 'lucide-react';

const techStack = ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router', 'Axios', 'Leaflet'];
const backendStack = ['Spring Boot 3', 'Spring Security + JWT', 'PostgreSQL', 'WebSocket (STOMP)', 'Docker', 'Render'];

export default function About() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${form.name || 'a visitor'} via RideShare`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:your.email@example.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-5 py-16">
      <h1 className="font-display text-3xl md:text-4xl mb-3">About me</h1>
      <p className="text-ink/60 mb-10 max-w-lg">
        I'm a software engineer who built RideShare end-to-end — backend, frontend, and everything that connects them —
        as a project to sharpen full-stack skills with real, working infrastructure.
      </p>

      <div className="flex gap-4 mb-14">
        <a href="https://www.linkedin.com/in/tushar-samaniya-4b69b1290/" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg border border-ink/15">
          <Linkedin size={16} /> LinkedIn
        </a>
        <a href="https://x.com/Tushar_Samaniya" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg border border-ink/15">
          <Twitter size={16} /> Twitter
        </a>
        <a href="mailto:tusharsamaniya.me@gmail.com" className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg border border-ink/15">
          <Mail size={16} /> Email
        </a>
        <a href="https://github.com/TusharSamaniya" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg border border-ink/15">
  <Github size={16} /> GitHub
</a>
      </div>

      <div className="grid md:grid-cols-2 gap-10 mb-14">
        <div>
          <h2 className="font-display text-xl mb-4">Tech I work with</h2>
          <div className="flex flex-wrap gap-2">
            {techStack.map((t) => (
              <span key={t} className="text-xs px-3 py-1.5 rounded-full bg-brand-50 text-brand-700">{t}</span>
            ))}
          </div>
        </div>
        <div>
          <h2 className="font-display text-xl mb-4">Built this project with</h2>
          <div className="flex flex-wrap gap-2">
            {backendStack.map((t) => (
              <span key={t} className="text-xs px-3 py-1.5 rounded-full bg-ink/5 text-ink/70">{t}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-ink/10 p-6 md:p-8">
        <h2 className="font-display text-xl mb-4">Get in touch</h2>
        {sent ? (
          <p className="text-sm text-brand-700">Your email app should have opened with your message ready to send. Thanks for reaching out!</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              required
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border border-ink/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-500"
            />
            <input
              required
              type="email"
              placeholder="Your email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full border border-ink/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-500"
            />
            <textarea
              required
              rows={4}
              placeholder="Your message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full border border-ink/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-500"
            />
            <button type="submit" className="px-6 py-3 rounded-xl bg-ink text-paper font-medium text-sm">Send message</button>
          </form>
        )}
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { getMyProfile, updateMyProfile } from '../api/users';

export default function ProfileCard({ children }) {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ firstName: '', lastName: '', phoneNumber: '' });
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getMyProfile().then((p) => {
      setProfile(p);
      setForm({ firstName: p.firstName || '', lastName: p.lastName || '', phoneNumber: p.phoneNumber || '' });
    });
  }, []);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await updateMyProfile(form);
      setProfile(updated);
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  if (!profile) return <p className="text-sm text-ink/50">Loading profile…</p>;

  return (
    <div className="bg-white rounded-2xl border border-ink/10 p-6 md:p-8">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-full bg-brand-500 text-white flex items-center justify-center text-xl font-medium">
          {(profile.firstName || 'U').slice(0, 1).toUpperCase()}
        </div>
        <div>
          <p className="font-display text-xl">{profile.firstName} {profile.lastName}</p>
          <p className="text-sm text-ink/50">{profile.email}</p>
        </div>
      </div>

      {!editing ? (
        <div className="space-y-2 text-sm border-t border-ink/10 pt-4">
          <p><span className="text-ink/40">Phone:</span> {profile.phoneNumber || '—'}</p>
          <p><span className="text-ink/40">Role:</span> {profile.role}</p>
          <button onClick={() => setEditing(true)} className="mt-4 text-sm px-4 py-2 rounded-lg border border-ink/15">
            Edit profile
          </button>
        </div>
      ) : (
        <form onSubmit={save} className="space-y-3 border-t border-ink/10 pt-4">
          <div className="grid grid-cols-2 gap-3">
            <input
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              placeholder="First name"
              className="border border-ink/10 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-brand-500"
            />
            <input
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              placeholder="Last name"
              className="border border-ink/10 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-brand-500"
            />
          </div>
          <input
            value={form.phoneNumber}
            onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
            placeholder="Phone number"
            className="w-full border border-ink/10 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-brand-500"
          />
          <div className="flex gap-2">
            <button disabled={saving} className="px-4 py-2 rounded-lg bg-ink text-paper text-sm">{saving ? 'Saving…' : 'Save'}</button>
            <button type="button" onClick={() => setEditing(false)} className="px-4 py-2 rounded-lg border border-ink/15 text-sm">Cancel</button>
          </div>
        </form>
      )}

      {children}
    </div>
  );
}

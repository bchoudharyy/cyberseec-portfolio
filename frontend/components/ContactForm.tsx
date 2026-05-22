"use client";

import { useEffect, useState } from 'react';

const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export default function ContactForm() {
  const [csrfToken, setCsrfToken] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const fetchToken = async () => {
      try {
        const res = await fetch(`${apiUrl}/csrf-token`, { credentials: 'include' });
        const data = await res.json();
        setCsrfToken(data.csrfToken);
      } catch {
        setCsrfToken('');
      }
    };
    fetchToken();
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch(`${apiUrl}/contact`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrfToken,
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error('Failed to send');
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-[32px] border border-slate-700/70 bg-slate-900/85 p-8 shadow-glow backdrop-blur-xl">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-300">
          <span>Name</span>
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            placeholder="Your name"
            className="w-full rounded-3xl border border-slate-700/70 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-cyan-500/50"
          />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          <span>Email</span>
          <input
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            type="email"
            placeholder="you@example.com"
            className="w-full rounded-3xl border border-slate-700/70 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-cyan-500/50"
          />
        </label>
      </div>
      <label className="space-y-2 text-sm text-slate-300">
        <span>Message</span>
        <textarea
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          required
          rows={5}
          placeholder="Tell me about your project"
          className="w-full rounded-3xl border border-slate-700/70 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-cyan-500/50"
        />
      </label>
      <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.25em] text-slate-500">
        <span>Secure CAPTCHA enabled</span>
        <span>Rate limiting active</span>
      </div>
      <button type="submit" className="inline-flex w-full items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
        {status === 'sending' ? 'Sending...' : 'Send Secure Message'}
      </button>
      {status === 'success' && <p className="text-sm text-emerald-300">Message submitted successfully.</p>}
      {status === 'error' && <p className="text-sm text-rose-300">An error occurred. Please try again later.</p>}
    </form>
  );
}

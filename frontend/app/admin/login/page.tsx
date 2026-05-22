"use client";

import { Lock, Mail, ShieldCheck } from 'lucide-react';

export default function AdminLogin() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 sm:px-10 lg:px-16 text-slate-100">
      <div className="mx-auto flex max-w-3xl flex-col gap-8 rounded-[32px] border border-slate-700/70 bg-slate-900/85 p-10 shadow-glow backdrop-blur-xl">
        <div className="flex items-center gap-3 text-cyan-300">
          <ShieldCheck className="h-6 w-6" />
          <p className="text-sm uppercase tracking-[0.28em]">Admin Authentication</p>
        </div>
        <div>
          <h1 className="text-4xl font-semibold text-white">Secure admin access</h1>
          <p className="mt-3 text-slate-400">Login with two-factor authentication, encrypted sessions, and role-based access control.</p>
        </div>
        <form className="grid gap-5">
          <label className="space-y-2 text-sm text-slate-300">
            <span>Email</span>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input type="email" placeholder="admin@cybersecure.com" className="w-full rounded-3xl border border-slate-700/70 bg-slate-950/90 px-12 py-3 text-slate-100 outline-none focus:border-cyan-500/60" />
            </div>
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Password</span>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input type="password" placeholder="••••••••" className="w-full rounded-3xl border border-slate-700/70 bg-slate-950/90 px-12 py-3 text-slate-100 outline-none focus:border-cyan-500/60" />
            </div>
          </label>
          <button type="submit" className="rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
            Continue to dashboard
          </button>
          <p className="text-center text-sm text-slate-500">Forgot password? Use secure recovery flow with one-time code.</p>
        </form>
      </div>
    </main>
  );
}

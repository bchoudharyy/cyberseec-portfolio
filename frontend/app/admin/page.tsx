"use client";

import Link from 'next/link';
import { ShieldCheck, Activity, MessageSquare, BarChart3, ServerCog } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 sm:px-10 lg:px-16 text-slate-100">
      <div className="mx-auto max-w-7xl space-y-8">
        <section className="rounded-[32px] border border-slate-700/80 bg-slate-900/80 p-8 shadow-glow backdrop-blur-xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Admin Dashboard</p>
              <h1 className="mt-3 text-4xl font-semibold text-white">Security monitoring, content management, and analytics.</h1>
            </div>
            <Link href="/admin/login" className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-500/20">
              Secure Login
            </Link>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-3">
          {[
            { icon: ShieldCheck, label: 'Threat Alerts', stats: '5 active' },
            { icon: BarChart3, label: 'Visitor Sessions', stats: '14.2k' },
            { icon: ServerCog, label: 'API Requests', stats: '24.5k' },
          ].map((item) => (
            <div key={item.label} className="rounded-[28px] border border-slate-700/70 bg-slate-950/70 p-6 shadow-glow backdrop-blur-xl">
              <div className="inline-flex items-center gap-3 text-cyan-300">
                <item.icon className="h-6 w-6" />
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/90">{item.label}</p>
              </div>
              <p className="mt-4 text-3xl font-semibold text-white">{item.stats}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[32px] border border-slate-700/70 bg-slate-950/75 p-8 shadow-glow backdrop-blur-xl">
            <div className="flex items-center gap-3 text-cyan-300">
              <Activity className="h-5 w-5" />
              <p className="text-sm uppercase tracking-[0.28em]">Audit & Log Stream</p>
            </div>
            <div className="mt-6 space-y-4 text-slate-300">
              <div className="rounded-3xl bg-slate-900/80 p-4 ring-1 ring-slate-700/70">
                <p className="text-sm">Failed login attempt blocked from 192.168.4.12</p>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-4 ring-1 ring-slate-700/70">
                <p className="text-sm">New private project entry created: Threat Intelligence Platform</p>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-4 ring-1 ring-slate-700/70">
                <p className="text-sm">API rate limiter enforced 320 requests/min for /api/contact</p>
              </div>
            </div>
          </div>
          <div className="rounded-[32px] border border-slate-700/70 bg-slate-950/75 p-8 shadow-glow backdrop-blur-xl">
            <div className="flex items-center gap-3 text-cyan-300">
              <MessageSquare className="h-5 w-5" />
              <p className="text-sm uppercase tracking-[0.28em]">Recent Messages</p>
            </div>
            <div className="mt-6 space-y-4 text-slate-300">
              {['NDA intake request', 'Enterprise audit inquiry', 'Secure integration proposal'].map((message) => (
                <div key={message} className="rounded-3xl bg-slate-900/80 p-4 ring-1 ring-slate-700/70">
                  <p className="text-sm">{message}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

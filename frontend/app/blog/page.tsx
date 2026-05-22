"use client";

import Link from 'next/link';

const articles = [
  { title: 'Building a Secure API Gateway', excerpt: 'Design patterns for zero-trust API security and runtime protection.', slug: 'secure-api-gateway', date: 'Nov 2025' },
  { title: 'CTF Exploit Pipeline', excerpt: 'End-to-end analysis of a vulnerability chain from reconnaissance to exploitation.', slug: 'ctf-exploit-pipeline', date: 'Oct 2025' },
  { title: 'Hardening Linux Systems', excerpt: 'Practical hardening controls for server infrastructure and detection monitoring.', slug: 'linux-hardening', date: 'Sep 2025' },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 sm:px-10 lg:px-16 text-slate-100">
      <div className="mx-auto max-w-6xl space-y-8">
        <section className="rounded-[32px] border border-slate-700/70 bg-slate-900/85 p-10 shadow-glow backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.32em] text-cyan-300/90">Research & Writing</p>
          <h1 className="mt-4 text-4xl font-semibold text-white">Cybersecurity research, blogs, and technical writeups.</h1>
          <p className="mt-4 max-w-3xl text-slate-300 leading-7">Read deep-dive articles focused on secure engineering, offensive security, and incident response workflows.</p>
        </section>
        <section className="grid gap-6 lg:grid-cols-3">
          {articles.map((article) => (
            <article key={article.slug} className="rounded-3xl border border-slate-700/70 bg-slate-950/80 p-8 transition hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-slate-900/90">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{article.date}</p>
              <h2 className="mt-4 text-2xl font-semibold text-white">{article.title}</h2>
              <p className="mt-4 text-slate-300 leading-7">{article.excerpt}</p>
              <Link href={`#${article.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300">
                Read more
              </Link>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

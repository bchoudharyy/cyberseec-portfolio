"use client";

import { motion } from 'framer-motion';
import { ArrowRight, Code2, Mail, ShieldCheck, Sparkles, UserCircle2 } from 'lucide-react';
import Link from 'next/link';
import ContactForm from '../components/ContactForm';

const stats = [
  { label: 'Projects', value: '28+' },
  { label: 'Years Securing', value: '8+' },
  { label: 'Threats Simulated', value: '120+' },
];

const specialties = ['Web Security', 'Penetration Testing', 'Secure Backend', 'DevSecOps', 'Malware Analysis', 'OSINT'];

const featuredProjects = [
  {
    title: 'SIEM Command Center',
    category: 'Security Dashboard',
    description: 'Adaptive threat detection with data correlation, incident scoring, and alert triage.',
  },
  {
    title: 'Secure Chat Vault',
    category: 'Encrypted Messaging',
    description: 'End-to-end encrypted team chat with biometric-inspired access flows.',
  },
  {
    title: 'Vulnerability Scanner',
    category: 'Automated Pentest',
    description: 'Deep protocol analysis with OWASP verification and exploit risk scoring.',
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.16),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.12),_transparent_25%),linear-gradient(180deg,_#030712_0%,_#08101f_80%)] text-slate-100 px-6 py-8 sm:px-10 lg:px-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.10),transparent_20%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.08),transparent_25%)] opacity-80" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(15,23,42,0.96))]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.01),transparent_20%),linear-gradient(180deg,rgba(255,255,255,0.01),transparent_20%)] bg-[length:120px_120px] opacity-30" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-20">
        <section className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-white/5 px-4 py-2 text-sm text-cyan-100 shadow-glow backdrop-blur-xl">
              <Sparkles className="h-4 w-4 text-cyan-300" />
              Cybersecurity SaaS portfolio with enterprise-grade guardrails
            </div>
            <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Marcus Vale — Cybersecurity Analyst</p>
              <h1 className="mt-4 max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Ethical hacker, full stack developer, and secure systems architect.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                Building modern security experiences with minimal, high-trust design. I blend offensive security, secure engineering, and operational analytics for enterprise-ready products.
              </p>
            </motion.div>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="#projects" className="rounded-full bg-cyan-500/15 px-6 py-3 text-sm font-semibold text-cyan-100 ring-1 ring-cyan-500/30 transition hover:bg-cyan-500/25">
                View Projects
              </Link>
              <Link href="#contact" className="rounded-full border border-slate-700/90 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/70 hover:text-cyan-300">
                Contact Me
              </Link>
              <a href="/resume.pdf" download className="rounded-full bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 ring-1 ring-slate-600/50 transition hover:bg-slate-800/80">
                Download Resume
              </a>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((item) => (
                <div key={item.label} className="rounded-3xl border border-slate-700/80 bg-slate-950/70 p-5 shadow-glow backdrop-blur-xl">
                  <p className="text-3xl font-semibold text-cyan-200">{item.value}</p>
                  <p className="mt-2 text-sm uppercase tracking-[0.2em] text-slate-500">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9 }} className="relative overflow-hidden rounded-[32px] border border-cyan-500/15 bg-slate-950/70 p-6 shadow-glow backdrop-blur-2xl">
            <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-cyan-400/15 to-transparent" />
            <div className="relative z-10 flex h-full flex-col gap-6">
              <div className="flex items-center justify-between rounded-3xl border border-slate-700/70 bg-slate-900/70 p-4 text-slate-300">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Live Attack Surface</p>
                  <p className="mt-1 text-sm text-slate-200">Threat matrix, secure tunnel, and analysis stream.</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="text-xs uppercase tracking-[0.2em] text-emerald-300">Online</span>
                </div>
              </div>
              <div className="grid gap-4 rounded-3xl border border-slate-700/70 bg-slate-900/75 p-5 text-slate-300 shadow-inner">
                <pre className="scrollbar-hide max-h-72 overflow-auto rounded-3xl bg-[#02050b] p-4 text-sm leading-6 text-cyan-200">
<span className="text-cyan-300">$</span> sudo ./deploy-defence --stack=full
<span className="text-slate-500">Initializing secure pipeline...</span>
<span className="text-cyan-300">[OK]</span> network perimeter hardened
<span className="text-cyan-300">[OK]</span> SIEM rules deployed
<span className="text-cyan-300">[OK]</span> zero-trust policies active
<span className="text-slate-500">> Monitoring: 42 suspicious probes / min</span>
                </pre>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="about" className="grid gap-8 lg:grid-cols-[0.9fr_0.75fr] lg:items-start">
          <div className="space-y-6 rounded-[32px] border border-slate-700/70 bg-slate-950/75 p-8 shadow-glow backdrop-blur-xl">
            <div className="inline-flex items-center gap-3 text-slate-300">
              <ShieldCheck className="h-5 w-5 text-cyan-300" />
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-200/90">About Me</p>
            </div>
            <h2 className="text-3xl font-semibold text-white">Secure engineering with a hacker mindset.</h2>
            <p className="text-slate-300 leading-7">
              I architect resilient web platforms, run red team engagements, and automate threat intelligence workflows. My work is anchored in secure coding, continuous monitoring, and risk-aware development.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-700/70 bg-slate-900/70 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Core Specialties</p>
                <ul className="mt-4 grid gap-2 text-slate-300">
                  {specialties.map((name) => (
                    <li key={name} className="rounded-2xl bg-slate-950/80 p-3 text-sm ring-1 ring-slate-700/70">
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl border border-slate-700/70 bg-slate-900/70 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Certification Highlights</p>
                <div className="mt-4 space-y-3 text-slate-300">
                  <div className="rounded-2xl bg-slate-950/80 p-4 ring-1 ring-slate-700/70">
                    <p className="font-semibold text-white">CEH</p>
                    <p className="text-sm text-slate-400">Offensive security validation, ethical hacking workflow.</p>
                  </div>
                  <div className="rounded-2xl bg-slate-950/80 p-4 ring-1 ring-slate-700/70">
                    <p className="font-semibold text-white">Security+</p>
                    <p className="text-sm text-slate-400">Core cybersecurity operations, threat modeling, compliance.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-[32px] border border-slate-700/70 bg-slate-900/80 p-8 shadow-glow backdrop-blur-xl">
            <div className="flex items-center gap-4 border-b border-slate-700/60 pb-5 text-slate-300">
              <UserCircle2 className="h-7 w-7 text-cyan-300" />
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-cyan-200/90">Experience Timeline</p>
                <p className="text-sm text-slate-400">Security operations, engineering, and leadership.</p>
              </div>
            </div>
            <div className="mt-6 space-y-5">
              <div className="space-y-2 rounded-3xl border border-slate-700/70 bg-slate-950/80 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">2025</p>
                <p className="font-semibold text-white">Lead Security Engineer</p>
                <p className="text-sm text-slate-400">Designed certified incident response pipelines and automated threat detection.</p>
              </div>
              <div className="space-y-2 rounded-3xl border border-slate-700/70 bg-slate-950/80 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">2023</p>
                <p className="font-semibold text-white">Senior Penetration Tester</p>
                <p className="text-sm text-slate-400">Led web app security assessments and secure code review engagements.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="space-y-8">
          <div className="grid gap-6 md:grid-cols-3">
            {['Cybersecurity', 'Development', 'Cloud & DevOps'].map((category, index) => (
              <motion.div key={category} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="rounded-[32px] border border-slate-700/70 bg-slate-950/70 p-6 shadow-glow backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.24em] text-cyan-200/90">{category}</p>
                <div className="mt-6 grid gap-3">
                  {category === 'Cybersecurity' ? ['Burp Suite', 'Wireshark', 'Metasploit', 'API Security'] : category === 'Development' ? ['React', 'Next.js', 'Node.js', 'Secure Coding'] : ['Docker', 'Kubernetes', 'AWS', 'DevSecOps']}.map((skill) => (
                    <div key={skill} className="rounded-3xl border border-slate-700/70 bg-slate-900/80 p-4 hover:border-cyan-500/40">
                      <div className="flex items-center justify-between gap-4 text-sm text-slate-200">
                        <span>{skill}</span>
                        <span className="text-cyan-300">85%</span>
                      </div>
                      <div className="mt-3 h-2 rounded-full bg-slate-800">
                        <div className="h-full rounded-full bg-cyan-400/80" style={{ width: '85%' }} />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="projects" className="space-y-8">
          <div className="flex flex-col gap-4 rounded-[32px] border border-slate-700/70 bg-slate-950/75 p-8 shadow-glow backdrop-blur-xl">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-cyan-200/90">Featured Work</p>
                <h2 className="text-3xl font-semibold text-white">Advanced projects built with security-first architecture.</h2>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-slate-900/80 px-4 py-2 text-sm text-cyan-100">
                <Code2 className="h-4 w-4" /> 8 project categories • search • filters
              </div>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <div key={project.title} className="group rounded-[28px] border border-slate-700/80 bg-slate-900/80 p-6 transition hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-slate-950/85">
                  <div className="mb-4 flex items-center gap-3 text-cyan-300">
                    <div className="h-11 w-11 rounded-3xl bg-cyan-500/10 ring-1 ring-cyan-500/20 backdrop-blur-xl" />
                    <div>
                      <p className="text-sm uppercase tracking-[0.24em] text-cyan-200/90">{project.category}</p>
                      <h3 className="mt-2 text-xl font-semibold text-white">{project.title}</h3>
                    </div>
                  </div>
                  <p className="text-slate-300 leading-7">{project.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2 text-xs uppercase tracking-[0.25em] text-slate-500">
                    <span className="rounded-full bg-slate-950/70 px-3 py-1">Secure API</span>
                    <span className="rounded-full bg-slate-950/70 px-3 py-1">Threat Analytics</span>
                  </div>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Link href="#contact" className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200 transition hover:bg-cyan-500/20">
                      Demo
                    </Link>
                    <Link href="#blog" className="rounded-full bg-slate-800/80 px-4 py-2 text-sm text-slate-100 transition hover:bg-slate-700/90">
                      Case Study
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="blog" className="rounded-[32px] border border-slate-700/70 bg-slate-950/75 p-8 shadow-glow backdrop-blur-xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-200/90">Research & Publications</p>
              <h2 className="text-3xl font-semibold text-white">Recent cybersecurity insights.</h2>
            </div>
            <Link href="/blog" className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-slate-900/80 px-4 py-3 text-sm text-cyan-100 transition hover:bg-cyan-500/10">
              View All Articles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {['CTF exploit pipeline', 'Linux hardening guide', 'API threat modeling'].map((article) => (
              <article key={article} className="rounded-3xl border border-slate-700/70 bg-slate-900/80 p-6 transition hover:border-cyan-500/40 hover:bg-slate-950/85">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Article</p>
                <h3 className="mt-3 text-xl font-semibold text-white">{article}</h3>
                <p className="mt-4 text-slate-300 leading-7">Vulnerability research, incident response workflows, and secure system hardening techniques.</p>
                <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
                  <span>Nov 2025</span>
                  <span>4 min read</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="grid gap-10 lg:grid-cols-[0.9fr_0.85fr] lg:items-start">
          <div className="rounded-[32px] border border-slate-700/70 bg-slate-950/75 p-8 shadow-glow backdrop-blur-xl">
            <div className="inline-flex items-center gap-3 text-cyan-200/90">
              <Mail className="h-5 w-5 text-cyan-300" />
              <p className="text-sm uppercase tracking-[0.32em]">Contact</p>
            </div>
            <h2 className="mt-4 text-3xl font-semibold text-white">Secure contact for hiring and collaboration.</h2>
            <p className="mt-4 text-slate-300 leading-7">This contact system uses secure form handling, email delivery, spam filtering and rate limiting.</p>
            <div className="mt-8 grid gap-3 text-sm text-slate-400">
              <p><span className="font-semibold text-slate-100">Email:</span> security@cybersecure.com</p>
              <p><span className="font-semibold text-slate-100">Location:</span> Remote / Global</p>
              <p><span className="font-semibold text-slate-100">Availability:</span> Contract, advisory, full-time.</p>
            </div>
          </div>
          <ContactForm />
        </section>
      </div>
    </main>
  );
}

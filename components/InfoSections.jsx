"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowUpRight, Play, Bell, MapPin, Phone, MessageCircle, CalendarDays, ArrowRight } from "lucide-react";
import { college, notices, quickLinks, faqs, socials, nav } from "@/lib/data";
import { Reveal, SectionHeading, Magnetic } from "./Effects";
import Icon, { BrandIcon } from "./Icon";

/* ================= NOTICES + EVENTS ================= */
export function Notices() {
  return (
    <section id="news" className="section bg-navy-50/60 dark:bg-navy-950/60">
      <div className="container-x">
        <SectionHeading eyebrow="News & Notices" title="What's happening at" highlight="KBN." />
        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          {/* featured event */}
          <Reveal className="lg:col-span-2">
            <div className="group relative h-full min-h-[420px] overflow-hidden rounded-3xl bg-navy-950 text-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://www.kbncollege.ac.in/images/kbn-college-cultural-event.webp" alt="Cultural fest at KBN College" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-60 transition duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-linear-to-t from-navy-950 via-navy-950/50 to-transparent" />
              <div className="relative flex h-full flex-col justify-end p-7 sm:p-8">
                <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-gold-400 px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-950">
                  <CalendarDays className="h-3.5 w-3.5" /> Coming soon
                </span>
                <h3 className="font-display text-4xl font-semibold sm:text-5xl">
                  UDBHAV<span className="text-gold-400">-2027</span>
                </h3>
                <p className="mt-3 max-w-sm text-white/70">The students&apos; fest returns. Culture, competitions and celebrations — stay tuned for dates.</p>
                <a href="https://www.instagram.com/kbncollegeofficial/" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex w-fit items-center gap-2 font-semibold text-gold-300">
                  Follow for updates <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* notice board */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="glass h-full rounded-3xl p-3 sm:p-4">
              <div className="flex items-center gap-3 px-3 py-3">
                <span className="relative grid h-9 w-9 place-items-center rounded-full bg-navy-900 text-gold-300 dark:bg-white/10">
                  <Bell className="h-4 w-4" />
                  <span className="absolute right-1 top-1 h-2 w-2 animate-ping rounded-full bg-crimson-500" />
                </span>
                <p className="font-semibold text-navy-900 dark:text-white">Notice board</p>
              </div>
              <ul className="divide-y divide-navy-100 dark:divide-white/10">
                {notices.map((n, i) => (
                  <motion.li key={n.title} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
                    <a href={n.href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl px-3 py-4 transition hover:bg-white dark:hover:bg-white/5">
                      <span className="w-14 shrink-0 text-center font-display text-lg font-semibold text-gold-600 dark:text-gold-300">{n.date}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium text-navy-900 dark:text-white">{n.title}</span>
                        <span className="text-xs uppercase tracking-wider text-navy-500 dark:text-navy-300">{n.tag}</span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-navy-400 transition group-hover:rotate-45 group-hover:text-gold-500" />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* quick links */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {quickLinks.map((q, i) => (
            <Reveal key={q.label} delay={i * 0.05}>
              <a href={q.href} target="_blank" rel="noopener noreferrer" className="group flex h-full items-center gap-3 rounded-2xl border border-navy-100 bg-white p-4 transition hover:-translate-y-1 hover:border-gold-400 dark:border-white/10 dark:bg-white/[0.03]">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy-900 text-gold-300 transition group-hover:bg-gold-400 group-hover:text-navy-950 dark:bg-white/10">
                  <Icon name={q.icon} className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold text-navy-900 dark:text-white">{q.label}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= CAMPUS TOUR VIDEO ================= */
export function Tour() {
  const [play, setPlay] = useState(false);
  return (
    <section id="tour" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Virtual Tour" title="Step inside" highlight="KBN College." />
        <Reveal delay={0.1} className="mt-12">
          <div className="relative mx-auto aspect-video max-w-5xl overflow-hidden rounded-[2rem] shadow-2xl shadow-navy-900/20 ring-1 ring-navy-100 dark:ring-white/10">
            {play ? (
              <iframe
                className="h-full w-full"
                src="https://www.youtube-nocookie.com/embed/_Y0V2HopPV0?autoplay=1&rel=0"
                title="KBN College campus video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button onClick={() => setPlay(true)} data-cursor="Play" className="group relative h-full w-full" aria-label="Play campus video">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://img.youtube.com/vi/_Y0V2HopPV0/maxresdefault.jpg" alt="KBN College campus video thumbnail" loading="lazy" className="h-full w-full object-cover transition duration-1000 group-hover:scale-105" />
                <span className="absolute inset-0 bg-navy-950/40 transition group-hover:bg-navy-950/25" />
                <span className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold-400 text-navy-950 shadow-2xl sm:h-28 sm:w-28">
                  <span className="absolute inset-0 animate-ping rounded-full bg-gold-400/50" />
                  <Play className="relative h-8 w-8 fill-current sm:h-10 sm:w-10" />
                </span>
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= FAQ ================= */
export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <SectionHeading align="left" eyebrow="FAQ" title="Questions," highlight="answered." text="Can't find what you're looking for? Call or WhatsApp our admissions desk." />
          <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-3">
            <a href={college.phoneHref} className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-3 text-sm font-semibold text-white dark:bg-white dark:text-navy-950">
              <Phone className="h-4 w-4" /> {college.phone}
            </a>
            <a href={college.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-navy-200 px-5 py-3 text-sm font-semibold text-navy-900 dark:border-white/15 dark:text-white">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </Reveal>
        </div>
        <div className="space-y-3 lg:col-span-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.04}>
              <div className={`rounded-2xl border transition-colors ${open === i ? "border-gold-400 bg-gold-100/40 dark:bg-gold-400/5" : "border-navy-100 bg-white dark:border-white/10 dark:bg-white/[0.02]"}`}>
                <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6" aria-expanded={open === i}>
                  <span className="font-semibold text-navy-900 dark:text-white sm:text-lg">{f.q}</span>
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition duration-300 ${open === i ? "rotate-45 bg-gold-400 text-navy-950" : "bg-navy-50 text-navy-700 dark:bg-white/10 dark:text-white"}`}>
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }} className="overflow-hidden">
                      <p className="px-5 pb-6 leading-relaxed text-navy-700/80 dark:text-navy-200/75 sm:px-6">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= ADMISSIONS CTA ================= */
export function AdmissionsCTA() {
  return (
    <section id="admissions" className="px-3 pb-20 sm:px-4 sm:pb-24">
      <Reveal>
        <div className="noise relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-navy-950 px-6 py-16 text-center text-white sm:px-12 sm:py-24">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://www.kbncollege.ac.in/images/kbn-college-campus.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-linear-to-br from-navy-950 via-navy-950/80 to-navy-800/60" />
          <div className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 animate-blob rounded-full bg-gold-500/30 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-80 w-80 animate-blob rounded-full bg-crimson-500/25 blur-[100px] [animation-delay:-9s]" />
          <div className="relative">
            <span className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" /> Admissions Open
            </span>
            <h2 className="mx-auto mt-6 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Begin your story at <span className="italic text-gradient">KBN College.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-white/70 sm:text-lg">
              Join 3,000+ students at Vijayawada&apos;s NAAC A++ autonomous college. Apply online for UG and PG programmes today.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Magnetic>
                <a href="https://www.kbncollege.ac.in/" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 rounded-full bg-gold-400 py-2 pl-7 pr-2 text-lg font-semibold text-navy-950 shadow-[0_10px_50px_-10px_rgba(248,185,58,.9)]">
                  Apply Online
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-navy-950 text-gold-300 transition group-hover:rotate-[-45deg]"><ArrowRight className="h-5 w-5" /></span>
                </a>
              </Magnetic>
              <Magnetic>
                <a href="https://www.kbncollege.ac.in/" target="_blank" rel="noopener noreferrer" className="glass-dark inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold hover:bg-white/15">
                  Download Brochure 2026
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ================= FOOTER ================= */
export function Footer() {
  const cols = nav.filter((n) => n.children).slice(0, 3);
  return (
    <footer id="contact" className="relative overflow-hidden bg-ink pt-20 text-white">
      <div className="grid-pattern absolute inset-0 opacity-20" />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-white p-1.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={college.logo} alt="KBN College logo" className="h-full w-full object-contain" />
              </span>
              <div>
                <p className="font-display text-xl font-semibold">KBN College</p>
                <p className="text-xs uppercase tracking-[0.18em] text-gold-300">Autonomous · Vijayawada</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm leading-relaxed text-white/60">
              {college.name} (Autonomous). Run by the {college.society}. Affiliated to {college.affiliation}. NAAC A++.
            </p>
            <div className="mt-6 space-y-3 text-sm text-white/70">
              <p className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" /> {college.address}</p>
              <a href={college.phoneHref} className="flex gap-3 hover:text-gold-300"><Phone className="h-4 w-4 shrink-0 text-gold-400" /> {college.phone}</a>
            </div>
            <div className="mt-6 flex gap-2">
              {socials.map((s) => (
                <Magnetic key={s.name} strength={0.5}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition hover:border-gold-400 hover:bg-gold-400 hover:text-navy-950">
                    <BrandIcon name={s.icon} className="h-4 w-4" />
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-2">
            {cols.map((c) => (
              <div key={c.label}>
                <p className="font-semibold text-gold-300">{c.label}</p>
                <ul className="mt-4 space-y-2.5 text-sm text-white/60">
                  {c.children.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="group inline-flex items-center gap-1 transition hover:text-white">
                        <span className="h-px w-0 bg-gold-400 transition-all group-hover:w-3" />
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <p className="font-semibold text-gold-300">Find us</p>
            <div className="mt-4 overflow-hidden rounded-2xl ring-1 ring-white/10">
              <iframe
                title="KBN College location map"
                src={college.mapEmbed}
                className="h-56 w-full grayscale invert-[.9] hue-rotate-180 transition hover:grayscale-0 hover:invert-0 hover:hue-rotate-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        {/* giant wordmark */}
        <div className="pointer-events-none mt-16 select-none overflow-hidden">
          <motion.p
            initial={{ y: "60%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="bg-linear-to-b from-white/15 to-white/0 bg-clip-text text-center font-display text-[22vw] font-semibold leading-[0.8] text-transparent lg:text-[15rem]"
          >
            KBN
          </motion.p>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Kakaraparti Bhavanarayana College (Autonomous). All rights reserved.</p>
          <p className="italic">&ldquo;{college.motto}&rdquo; — {college.mottoMeaning}</p>
        </div>
      </div>
    </footer>
  );
}

"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ArrowUpRight, TrendingUp, Building2, Handshake } from "lucide-react";
import { facilities, amenities, recruiters, gallery, clubs, cells, awards } from "@/lib/data";
import { Reveal, SectionHeading, Counter, Marquee, TiltCard } from "./Effects";
import Icon from "./Icon";

/* ================= CAMPUS (bento) ================= */
export function Campus() {
  return (
    <section id="campus" className="section">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading align="left" eyebrow="Campus at a glance" title="A campus that" highlight="inspires." />
          <Reveal delay={0.2} className="max-w-sm text-navy-700/80 dark:text-navy-200/70">
            Libraries, labs, museums, sports grounds and arts spaces in the heart of Vijayawada.
          </Reveal>
        </div>

        <div className="mt-12 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[240px] md:grid-cols-4">
          {facilities.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06} className={`group relative overflow-hidden rounded-3xl ${f.span}`}>
              <div data-cursor="Explore" className="h-full w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.img} alt={f.title} loading="lazy" className="h-full w-full object-cover transition duration-[1.2s] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-linear-to-t from-navy-950/90 via-navy-950/30 to-transparent transition group-hover:from-navy-950" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                  <span className="glass-dark mb-3 inline-grid h-10 w-10 place-items-center rounded-xl text-gold-300">
                    <Icon name={f.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="text-xl font-semibold sm:text-2xl">{f.title}</h3>
                  <p className="mt-1 max-h-0 overflow-hidden text-sm text-white/75 opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100 max-md:max-h-20 max-md:opacity-100">
                    {f.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-8 flex flex-wrap justify-center gap-3">
          {amenities.map((a) => (
            <span key={a} className="rounded-full border border-navy-100 bg-navy-50/60 px-4 py-2 text-sm text-navy-700 transition hover:border-gold-400 hover:bg-gold-100 dark:border-white/10 dark:bg-white/5 dark:text-navy-200 dark:hover:bg-gold-400/10">
              {a}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ================= PLACEMENTS ================= */
export function Placements() {
  const items = [
    { icon: TrendingUp, value: 511, suffix: "+", label: "Placements in 2025" },
    { icon: Handshake, value: 500, suffix: "+", label: "Job offers in 2024" },
    { icon: Building2, value: 5, suffix: "+", label: "Top MNC recruiters" },
  ];
  return (
    <section id="placements" className="section overflow-hidden bg-navy-950 text-white">
      <div className="pointer-events-none absolute -right-40 top-0 h-[30rem] w-[30rem] animate-blob rounded-full bg-gold-500/15 blur-[130px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[26rem] w-[26rem] animate-blob rounded-full bg-navy-500/30 blur-[120px] [animation-delay:-8s]" />
      <div className="container-x relative">
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <SectionHeading light align="left" eyebrow="Training & Placements" title="Careers that" highlight="take flight." />
          <Reveal delay={0.15} className="text-white/70 lg:text-lg">
            Our Training & Placement Cell connects students with leading recruiters through training, internships and campus drives.
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.label} delay={i * 0.1}>
              <TiltCard className="glass-dark rounded-3xl p-8">
                <it.icon className="h-7 w-7 text-gold-300" />
                <p className="mt-6 font-display text-5xl font-semibold sm:text-6xl">
                  <Counter value={it.value} suffix={it.suffix} />
                </p>
                <p className="mt-2 text-white/60">{it.label}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-16">
          <p className="mb-6 text-center text-sm font-semibold uppercase tracking-[0.25em] text-white/50">Our recruiters</p>
          <Marquee duration={28}>
            {[...recruiters, ...recruiters].map((r, i) => (
              <span key={i} className="mx-3 grid h-20 w-44 place-items-center rounded-2xl bg-white px-6 shadow-lg transition hover:-translate-y-1 sm:w-52">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.logo} alt={r.name} loading="lazy" className="max-h-10 w-auto object-contain grayscale transition hover:grayscale-0" />
              </span>
            ))}
          </Marquee>
        </Reveal>

        <Reveal delay={0.2} className="mt-12 text-center">
          <a href="https://www.kbncollege.ac.in/" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-medium transition hover:border-gold-400 hover:bg-gold-400 hover:text-navy-950">
            View placement statistics 2026 <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= GALLERY (masonry + lightbox) ================= */
export function Gallery() {
  const [idx, setIdx] = useState(null);
  const close = () => setIdx(null);
  const prev = () => setIdx((i) => (i - 1 + gallery.length) % gallery.length);
  const next = () => setIdx((i) => (i + 1) % gallery.length);

  useEffect(() => {
    if (idx === null) return;
    const k = (e) => { if (e.key === "Escape") close(); if (e.key === "ArrowLeft") prev(); if (e.key === "ArrowRight") next(); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [idx]);

  return (
    <section id="gallery" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Gallery" title="Moments from" highlight="campus life." />
        <div className="mt-12 columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
          {gallery.map((g, i) => (
            <Reveal key={g.src} delay={(i % 4) * 0.06} className="mb-3 break-inside-avoid sm:mb-4">
              <motion.button
                layoutId={`g-${i}`}
                onClick={() => setIdx(i)}
                data-cursor="View"
                className="group relative block w-full overflow-hidden rounded-2xl"
                aria-label={`Open image: ${g.alt}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.src} alt={g.alt} loading="lazy" className={`w-full object-cover transition duration-700 group-hover:scale-110 ${i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/3]"}`} />
                <span className="absolute inset-0 flex items-end bg-linear-to-t from-navy-950/80 to-transparent p-4 text-left text-sm font-medium text-white opacity-0 transition group-hover:opacity-100">
                  {g.alt}
                </span>
              </motion.button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {idx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-navy-950/90 p-4 backdrop-blur-xl"
            onClick={close}
            data-lenis-prevent
          >
            <motion.img
              layoutId={`g-${idx}`}
              key={gallery[idx].src}
              src={gallery[idx].src}
              alt={gallery[idx].alt}
              className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button onClick={close} aria-label="Close" className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white text-navy-950"><X /></button>
            <button onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous" className="glass-dark absolute left-3 grid h-12 w-12 place-items-center rounded-full text-white sm:left-6"><ChevronLeft /></button>
            <button onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next" className="glass-dark absolute right-3 grid h-12 w-12 place-items-center rounded-full text-white sm:right-6"><ChevronRight /></button>
            <p className="absolute bottom-6 text-sm text-white/70">{idx + 1} / {gallery.length} · {gallery[idx].alt}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ================= STUDENT LIFE ================= */
export function StudentLife() {
  return (
    <section id="life" className="section overflow-hidden bg-navy-50/60 dark:bg-navy-950/60">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <SectionHeading align="left" eyebrow="Student Life" title="Clubs, causes &" highlight="community." text="From NCC parades to PRAGNA quiz battles, students lead, serve and create beyond the classroom." />
            <Reveal delay={0.2} className="mt-8 overflow-hidden rounded-3xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://www.kbncollege.ac.in/images/kbn-college-practical-learning.webp" alt="Practical learning at KBN College" loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-700 hover:scale-105" />
            </Reveal>
          </div>
          <div className="lg:col-span-3">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {clubs.map((c, i) => (
                <Reveal key={c.name} delay={i * 0.04}>
                  <div className="group flex h-full flex-col items-start gap-4 rounded-2xl border border-navy-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-gold-400 hover:shadow-xl hover:shadow-gold-500/10 dark:border-white/10 dark:bg-white/[0.03]">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-100 text-gold-600 transition group-hover:scale-110 group-hover:bg-gold-400 group-hover:text-navy-950 dark:bg-gold-400/10 dark:text-gold-300">
                      <Icon name={c.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-semibold text-navy-900 dark:text-white">{c.name}</span>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2} className="glass mt-6 rounded-3xl p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-navy-500 dark:text-navy-300">Student support cells</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {cells.map((c) => (
                  <span key={c} className="rounded-full bg-navy-900 px-3.5 py-1.5 text-xs font-medium text-white dark:bg-white/10">{c}</span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= ACHIEVEMENTS ================= */
export function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Honours & Awards" title="Excellence," highlight="recognised." text="Our faculty and students have earned state and national recognition for teaching, scholarship and service." />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {awards.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.07} className={i === 0 ? "lg:row-span-2" : ""}>
              <TiltCard max={5} className={`group relative h-full overflow-hidden rounded-3xl border border-navy-100 p-7 dark:border-white/10 ${i === 0 ? "bg-linear-to-br from-navy-900 to-navy-950 text-white" : "bg-white dark:bg-white/[0.03]"}`}>
                <div className="flex items-center justify-between">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl ${i === 0 ? "bg-gold-400 text-navy-950" : "bg-gold-100 text-gold-600 dark:bg-gold-400/10 dark:text-gold-300"}`}>
                    <Icon name={a.icon} className="h-6 w-6" />
                  </span>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${i === 0 ? "bg-white/10 text-gold-200" : "bg-navy-50 text-navy-600 dark:bg-white/5 dark:text-navy-200"}`}>{a.meta}</span>
                </div>
                <h3 className={`mt-6 text-2xl font-semibold ${i === 0 ? "" : "text-navy-950 dark:text-white"}`}>{a.title}</h3>
                <p className={`mt-3 leading-relaxed ${i === 0 ? "text-white/70" : "text-navy-700/80 dark:text-navy-200/70"}`}>{a.text}</p>
                {i === 0 && (
                  <p className="mt-10 font-display text-7xl font-semibold text-white/10">★</p>
                )}
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

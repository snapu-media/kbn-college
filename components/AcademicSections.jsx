"use client";
import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Quote, CheckCircle2 } from "lucide-react";
import { IMG, college, stats, programs, departments, journey } from "@/lib/data";
import { Reveal, SectionHeading, Counter, TiltCard, ParallaxImage, Marquee } from "./Effects";
import Icon from "./Icon";

/* ================= ABOUT ================= */
export function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-12, 12]);
  const y2 = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section id="about" ref={ref} className="section overflow-hidden">
      <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-gold-300/20 blur-[120px] dark:bg-gold-500/10" />
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* collage */}
        <div className="relative mx-auto w-full max-w-xl">
          <Reveal>
            <ParallaxImage src={IMG + "kbn_college_entrance.webp"} alt="KBN College main entrance" className="aspect-[4/5] w-[78%] rounded-[2rem] shadow-2xl" />
          </Reveal>
          <motion.div style={{ y: y2 }} className="absolute -bottom-6 right-0 w-[55%] overflow-hidden rounded-[1.5rem] border-[6px] border-white shadow-2xl dark:border-ink">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG + "kbn-college-student-event.webp"} alt="Students at a KBN College event" loading="lazy" className="aspect-square w-full object-cover" />
          </motion.div>
          {/* rotating seal */}
          <motion.div style={{ rotate }} className="absolute -top-6 right-6 grid h-32 w-32 place-items-center sm:h-36 sm:w-36">
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slow">
              <defs><path id="circle" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" /></defs>
              <text className="fill-navy-800 text-[15px] font-semibold uppercase tracking-[0.32em] dark:fill-gold-300">
                <textPath href="#circle">Est. 1965 · Autonomous · NAAC A++ ·</textPath>
              </text>
            </svg>
            <span className="grid h-16 w-16 place-items-center rounded-full bg-gold-400 font-display text-xl font-bold text-navy-950 shadow-lg">A++</span>
          </motion.div>
        </div>

        <div>
          <SectionHeading
            align="left"
            eyebrow="About KBN"
            title="Over a century of shaping"
            highlight="enlightened minds."
            text={`Established in ${college.established} and run by the ${college.society} — which has served education in Vijayawada since 1907 — KBN College is an autonomous institution affiliated to ${college.affiliation}, accredited with NAAC's highest A++ grade.`}
          />
          <Reveal delay={0.2}>
            <figure className="glass mt-8 rounded-2xl p-6">
              <Quote className="h-6 w-6 text-gold-500" />
              <blockquote className="mt-3 font-display text-2xl italic text-navy-900 dark:text-white">&ldquo;{college.motto}&rdquo;</blockquote>
              <figcaption className="mt-2 text-sm text-navy-600 dark:text-navy-300">College motto — {college.mottoMeaning}</figcaption>
            </figure>
          </Reveal>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              "UGC Autonomous since 2010",
              "NAAC A++ accredited",
              "12 UG departments",
              "98+ smart classrooms & labs",
              "NCC, NSS & 10+ clubs",
              "Girls' hostel on campus",
            ].map((t, i) => (
              <Reveal key={t} delay={0.25 + i * 0.05} as="li" className="flex items-center gap-3 text-[15px] text-navy-800 dark:text-navy-100">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-500" /> {t}
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.4}>
            <a href="https://www.kbncollege.ac.in/" target="_blank" rel="noopener noreferrer" className="group mt-9 inline-flex items-center gap-2 font-semibold text-navy-900 dark:text-gold-300">
              <span className="relative">
                Read our history
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-100 bg-current transition-transform group-hover:scale-x-0" />
              </span>
              <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ================= STATS ================= */
export function Stats() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-24">
      <div className="grid-pattern absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute left-1/4 top-0 h-72 w-72 animate-blob rounded-full bg-gold-500/20 blur-[100px]" />
      <div className="container-x relative">
        <Reveal>
          <p className="text-center text-sm font-semibold uppercase tracking-[0.25em] text-gold-300">KBN by the numbers</p>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-white/10 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.07} className="group relative bg-navy-950 p-6 text-center transition-colors hover:bg-navy-900 sm:p-8">
              <span className="absolute inset-x-6 top-0 h-px origin-left scale-x-0 bg-gold-400 transition-transform duration-500 group-hover:scale-x-100" />
              <p className="font-display text-4xl font-semibold text-white sm:text-5xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-xs uppercase tracking-wider text-white/60 sm:text-sm">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= PROGRAMMES ================= */
const tabs = [
  { id: "ug", label: "Undergraduate" },
  { id: "pg", label: "Postgraduate" },
  { id: "other", label: "Diploma & Add-on" },
];

export function Programs() {
  const [tab, setTab] = useState("ug");
  return (
    <section id="programs" className="section overflow-hidden bg-navy-50/60 dark:bg-navy-950/60">
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-navy-300/30 blur-[120px] dark:bg-navy-600/20" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Academics"
          title="Programmes built for"
          highlight="tomorrow."
          text="20+ undergraduate and 5 postgraduate programmes across sciences, computing, commerce, management, languages and humanities."
        />

        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <div className="glass relative inline-flex rounded-full p-1.5">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`relative rounded-full px-4 py-2.5 text-sm font-semibold transition-colors sm:px-6 ${
                  tab === t.id ? "text-navy-950" : "text-navy-700 hover:text-navy-950 dark:text-navy-200 dark:hover:text-white"
                }`}
              >
                {tab === t.id && (
                  <motion.span layoutId="prog-tab" className="absolute inset-0 -z-10 rounded-full bg-gold-400 shadow-md" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                )}
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45 }}
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {programs[tab].map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                <TiltCard className="group h-full rounded-3xl border border-navy-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-2xl hover:shadow-navy-900/10 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="flex items-start justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy-900 text-gold-300 transition duration-500 group-hover:rotate-[-8deg] group-hover:bg-gold-400 group-hover:text-navy-950 dark:bg-white/10">
                      <Icon name={p.icon} className="h-6 w-6" />
                    </span>
                    <span className="rounded-full bg-navy-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-navy-600 dark:bg-white/5 dark:text-navy-200">{p.tag}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-navy-950 dark:text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-700/80 dark:text-navy-200/70">{p.desc}</p>
                  <a href="https://www.kbncollege.ac.in/" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 dark:text-gold-300">
                    Know more <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <Reveal delay={0.1} className="mt-16">
          <p className="mb-5 text-center text-sm font-semibold uppercase tracking-[0.2em] text-navy-500 dark:text-navy-300">Our departments</p>
          <Marquee duration={50}>
            {departments.map((d) => (
              <span key={d} className="mx-2 whitespace-nowrap rounded-full border border-navy-200 bg-white px-5 py-2.5 text-sm font-medium text-navy-800 dark:border-white/10 dark:bg-white/5 dark:text-navy-100">
                {d}
              </span>
            ))}
          </Marquee>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= JOURNEY (horizontal scroll on desktop) ================= */
export function Journey() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-62%"]);
  const line = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const Card = ({ j, i }) => (
    <div className="glass group relative w-full shrink-0 rounded-3xl p-7 transition hover:-translate-y-2 lg:w-[380px] lg:p-8">
      <span className="font-display text-6xl font-semibold text-transparent [-webkit-text-stroke:1.5px_var(--color-gold-500)] transition group-hover:text-gold-400 lg:text-7xl">
        {j.year}
      </span>
      <h3 className="mt-4 text-2xl font-semibold text-navy-950 dark:text-white">{j.title}</h3>
      <p className="mt-2 leading-relaxed text-navy-700/80 dark:text-navy-200/70">{j.text}</p>
      <span className="absolute right-6 top-6 font-mono text-xs text-navy-400">0{i + 1}</span>
    </div>
  );

  return (
    <>
      {/* desktop: pinned horizontal scroll */}
      <section ref={ref} className="relative hidden h-[260vh] lg:block">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="pointer-events-none absolute inset-0 grid-pattern opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
          <div className="container-x relative">
            <SectionHeading align="left" eyebrow="Our Journey" title="From 1907 to" highlight="today." />
          </div>
          <div className="relative mt-14">
            <div className="absolute left-0 right-0 top-1/2 h-px bg-navy-200 dark:bg-white/10">
              <motion.div style={{ width: line }} className="h-full bg-linear-to-r from-gold-500 to-gold-300" />
            </div>
            <motion.div style={{ x }} className="relative flex gap-8 pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
              {journey.map((j, i) => <Card key={j.year + j.title} j={j} i={i} />)}
            </motion.div>
          </div>
        </div>
      </section>

      {/* mobile & tablet: vertical timeline */}
      <section className="section lg:hidden">
        <div className="container-x">
          <SectionHeading eyebrow="Our Journey" title="From 1907 to" highlight="today." />
          <div className="relative mt-12 space-y-6 border-l-2 border-gold-400/40 pl-6 sm:mx-auto sm:max-w-2xl">
            {journey.map((j, i) => (
              <Reveal key={j.year + j.title} delay={i * 0.05} className="relative">
                <span className="absolute -left-[33px] top-8 h-4 w-4 rounded-full border-4 border-white bg-gold-400 dark:border-ink" />
                <Card j={j} i={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

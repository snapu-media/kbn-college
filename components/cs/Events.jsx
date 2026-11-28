"use client";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Play } from "lucide-react";
import { Eyebrow, Lines, ease } from "./ui";
import { events, dept } from "./data";

const TYPE = {
  Workshop: "#22d3ee", Talk: "#a78bfa", Lecture: "#a78bfa", Hackathon: "#a3e635", FDP: "#fbbf24",
  Training: "#fbbf24", Forum: "#f472b6", Career: "#fbbf24", Conference: "#f472b6",
};
const ACCENT = ["#22d3ee", "#a3e635", "#a78bfa", "#f472b6"];
const fmt = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "2-digit", month: "short" });

function YearCard({ year, list, i, n, p }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "-20% 0px" });
  const scale = useTransform(p, [i / n, 1], [1, 1 - (n - 1 - i) * 0.05]);
  const dim = useTransform(p, [i / n, (i + 1) / n], [0, i === n - 1 ? 0 : 0.5]);
  const col = ACCENT[i % ACCENT.length];
  return (
    <div className="sticky flex justify-center" style={{ top: `calc(11svh + ${i * 22}px)` }}>
      <motion.article
        ref={ref}
        style={{ scale, transformOrigin: "50% 0%" }}
        className="relative w-full overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0d14] will-change-transform"
      >
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full opacity-25" style={{ background: `radial-gradient(circle, ${col}, transparent 65%)` }} />
        <div className="relative grid gap-6 p-6 sm:p-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)]">
          <div>
            <p className="cs-mono text-xs uppercase tracking-[0.25em] text-white/45">Academic year</p>
            <p className="mt-2 text-5xl font-semibold tracking-[-0.05em] text-white sm:text-7xl">{year.replace("-", "–")}</p>
            <p className="mt-3 text-sm" style={{ color: col }}>{list.length} events & sessions</p>
          </div>
          <ul className="divide-y divide-white/[0.07]">
            {list.map(([d, type, title], k) => (
              <motion.li
                key={d + title}
                initial={{ opacity: 0, x: 30 }} animate={seen ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, ease, delay: 0.15 + k * 0.05 }}
                className="group flex items-center gap-3 py-2.5 sm:gap-4"
              >
                <span className="cs-mono w-14 shrink-0 text-xs text-white/40">{fmt(d)}</span>
                <span className="cs-mono hidden w-24 shrink-0 text-[11px] font-semibold uppercase tracking-wider sm:block" style={{ color: TYPE[type] || "#94a3b8" }}>{type}</span>
                <span className="h-1.5 w-1.5 shrink-0 rounded-full sm:hidden" style={{ background: TYPE[type] || "#94a3b8" }} />
                <span className="text-sm text-white/80 transition-colors group-hover:text-white sm:text-[15px]">{title}</span>
              </motion.li>
            ))}
          </ul>
        </div>
        <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-[#05060a]" />
      </motion.article>
    </div>
  );
}

function Feature() {
  const ref = useRef(null);
  const [play, setPlay] = useState(false);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(p, [0, 1], [0.72, 1]);
  const radius = useTransform(p, [0, 1], [60, 28]);
  const textX = useTransform(p, [0, 1], ["-12%", "0%"]);
  return (
    <div ref={ref} className="mt-28 sm:mt-40">
      <motion.p style={{ x: textX }} className="whitespace-nowrap text-[17vw] font-bold leading-none tracking-[-0.06em] text-white/[0.06] sm:text-[12vw]">CodeSpark 2025</motion.p>
      <motion.div style={{ scale, borderRadius: radius }} className="relative -mt-[6vw] aspect-video w-full overflow-hidden border border-white/10 bg-black will-change-transform">
        {play ? (
          <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${dept.hackathonId}?autoplay=1`} title="CodeSpark 2025 national hackathon" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        ) : (
          <button onClick={() => setPlay(true)} data-cursor="Play" aria-label="Play CodeSpark 2025 video" className="group absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${dept.hackathonId}/maxresdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover opacity-60 transition duration-700 group-hover:scale-105 group-hover:opacity-80" />
            <span className="absolute inset-0 bg-gradient-to-t from-[#05060a] via-transparent to-transparent" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-[#a3e635] text-[#05060a] shadow-[0_0_0_12px_rgba(163,230,53,.15)] transition-transform group-hover:scale-110 sm:h-24 sm:w-24"><Play className="ml-1 h-8 w-8" /></span>
            </span>
            <span className="absolute bottom-5 left-5 right-5 text-left sm:bottom-8 sm:left-8">
              <span className="cs-mono block text-xs uppercase tracking-[0.25em] text-[#a3e635]">22 & 23 Aug 2025 · National level</span>
              <span className="mt-2 block text-2xl font-semibold tracking-tight text-white sm:text-4xl">24 hours. One problem statement. Zero sleep.</span>
            </span>
          </button>
        )}
      </motion.div>
      <p className="mt-6 text-center text-sm text-white/50">Plus the annual state-level technical meet <b className="text-white/80">TechnoBanquet</b> — “A Perennial Quest for Technology”.</p>
    </div>
  );
}

export default function Events() {
  const ref = useRef(null);
  const years = Object.keys(events);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section id="events" className="relative bg-[#05060a] px-5 py-24 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-5xl">
        <Eyebrow color="#f472b6">Events & activities</Eyebrow>
        <Lines lines={["Always something", "running."]} className="text-5xl font-semibold leading-[0.95] tracking-[-0.045em] text-white sm:text-7xl" />
        <p className="mt-6 max-w-md text-white/55">Workshops, guest lectures, FDPs and hackathons — year after year. Keep scrolling and they stack up.</p>

        <div ref={ref} className="relative mt-14 space-y-[12vh] pb-[6vh]">
          {years.map((y, i) => <YearCard key={y} year={y} list={events[y]} i={i} n={years.length} p={p} />)}
        </div>

        <Feature />
      </div>
    </section>
  );
}

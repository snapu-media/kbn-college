"use client";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Phone, Ticket, Sparkles } from "lucide-react";
import { fest, tracks, coordinators, totalEvents } from "./data";
import { Marquee, Counter, Reveal, Magnetic } from "../Effects";
import { BrandIcon } from "../Icon";

/* ================= crossed tape tickers ================= */
export function Tickers() {
  const names = tracks.flatMap((t) => t.events);
  const Item = ({ children }) => (
    <span className="mx-5 flex items-center gap-5 whitespace-nowrap font-anton text-2xl uppercase tracking-wide sm:text-4xl">
      {children} <Sparkles className="h-5 w-5 opacity-70" />
    </span>
  );
  return (
    <section className="relative h-48 overflow-hidden bg-[#07040d] sm:h-56">
      <div className="absolute left-[-5%] top-1/2 w-[110%] -translate-y-1/2 -rotate-[4deg] bg-[#ff2e88] py-3 text-white shadow-[0_0_60px_rgba(255,46,136,.4)]">
        <Marquee duration={60} pauseOnHover={false}>
          {names.map((n, i) => <Item key={i}>{n}</Item>)}
        </Marquee>
      </div>
      <div className="absolute left-[-5%] top-1/2 w-[110%] -translate-y-1/2 rotate-[3deg] bg-[#ffb020] py-3 text-[#07040d]">
        <Marquee duration={50} reverse pauseOnHover={false}>
          {tracks.map((t, i) => <Item key={i}>UDBHAV {t.code}</Item>)}
        </Marquee>
      </div>
    </section>
  );
}

/* ================= stats ================= */
export function FestStats() {
  const items = [
    { v: 2, s: "", l: "Days of fest" },
    { v: tracks.length, s: "", l: "Tracks" },
    { v: totalEvents, s: "", l: "Events" },
    { text: "National", l: "Level student fest" },
  ];
  return (
    <section className="relative bg-[#07040d] py-16 text-white sm:py-20">
      <div className="container-x grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:grid-cols-4">
        {items.map((it, i) => (
          <Reveal key={it.l} delay={i * 0.08} className="group relative overflow-hidden bg-[#0b0714] p-6 text-center sm:p-10">
            <span className="absolute inset-x-0 bottom-0 h-0 bg-linear-to-t from-[#ff2e88]/25 to-transparent transition-all duration-500 group-hover:h-full" />
            <p className="relative font-anton text-5xl text-white sm:text-7xl">
              {it.text ? <span className="text-4xl text-[#ffb020] sm:text-5xl lg:text-6xl">{it.text}</span> : <Counter value={it.v} suffix={it.s} duration={1.6} />}
            </p>
            <p className="relative mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-white/55 sm:text-xs">{it.l}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ================= stacking track cards ================= */
function TrackCard({ t, i, n, progress }) {
  const target = 1 - (n - i) * 0.035;
  const scale = useTransform(progress, [i / n, 1], [1, target]);
  const dim = useTransform(progress, [i / n, (i + 1) / n], [0, 0.35]);
  return (
    <div className="sticky flex h-[78vh] items-start justify-center" style={{ top: `calc(5.5rem + ${i * 14}px)` }}>
      <motion.article
        style={{ scale, background: `linear-gradient(135deg, ${t.from}, ${t.to})` }}
        className="relative flex h-[68vh] w-full max-w-5xl origin-top flex-col overflow-hidden rounded-[2rem] p-6 text-white shadow-[0_-20px_60px_rgba(0,0,0,.45)] sm:p-10"
      >
        <motion.span style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-black" />
        <span className="pointer-events-none absolute -right-10 -top-16 font-anton text-[16rem] leading-none text-white/10 sm:text-[22rem]">{t.glyph}</span>
        <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,transparent,black)]" />

        <div className="relative flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-white/85 sm:text-xs">
          <span>Scene {String(i + 1).padStart(2, "0")}</span>
          <span className="rounded-full bg-black/20 px-3 py-1 backdrop-blur">{t.dept}</span>
        </div>

        <div className="relative mt-auto">
          <p className="font-mono text-sm uppercase tracking-[0.3em] text-white/80">{t.title}</p>
          <h3 className="mt-1 font-anton text-6xl uppercase leading-[0.9] sm:text-8xl lg:text-9xl">{t.code}</h3>
          <div className="mt-6 flex flex-wrap gap-2">
            {t.events.map((e) => (
              <span key={e} className="rounded-full border border-white/30 bg-white/15 px-3.5 py-1.5 text-sm font-medium backdrop-blur-md">
                {e}
              </span>
            ))}
          </div>
          <a
            href={fest.register}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#07040d]"
          >
            Register for {t.code} <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
          </a>
        </div>
      </motion.article>
    </div>
  );
}

export function Tracks() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section id="tracks" className="relative bg-[#07040d] pt-20 text-white sm:pt-28">
      <div className="container-x mb-10 text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-[#ff2e88]">The line-up</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-3 font-anton text-5xl uppercase leading-none sm:text-7xl">
            {tracks.length} tracks. <span className="text-transparent [-webkit-text-stroke:1.5px_#ffb020]">One stage.</span>
          </h2>
        </Reveal>
      </div>
      <div ref={ref} className="container-x relative pb-[10vh]">
        {tracks.map((t, i) => (
          <TrackCard key={t.code} t={t} i={i} n={tracks.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}

/* ================= full event list with cursor-follow preview ================= */
export function Lineup() {
  const rows = tracks.flatMap((t) => t.events.map((e) => ({ e, t })));
  const [hover, setHover] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 25 });
  const sy = useSpring(y, { stiffness: 250, damping: 25 });
  const ref = useRef(null);

  const onMove = (ev) => {
    const r = ref.current.getBoundingClientRect();
    x.set(ev.clientX - r.left);
    y.set(ev.clientY - r.top);
  };

  return (
    <section id="lineup" className="relative bg-[#07040d] py-20 text-white sm:py-28">
      <div className="container-x">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <Reveal>
            <h2 className="font-anton text-5xl uppercase leading-none sm:text-7xl">
              All {totalEvents} <span className="text-[#ff2e88]">events</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
            Hover a title to preview
          </Reveal>
        </div>

        <div ref={ref} onMouseMove={onMove} onMouseLeave={() => setHover(null)} className="relative border-t border-white/10">
          {rows.map((r, i) => (
            <motion.a
              key={r.t.code + r.e}
              href={fest.register}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHover(r)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.04 }}
              className="group relative flex items-center gap-4 border-b border-white/10 py-4 sm:py-5"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-white/[0.04] transition-transform duration-300 group-hover:scale-y-100" />
              <span className="relative w-10 font-mono text-xs text-white/40">{String(i + 1).padStart(2, "0")}</span>
              <span className="relative flex-1 font-anton text-2xl uppercase tracking-wide text-white/85 transition-all duration-300 group-hover:translate-x-3 group-hover:text-white sm:text-4xl">
                {r.e}
              </span>
              <span className="relative hidden font-mono text-[11px] uppercase tracking-[0.2em] sm:block" style={{ color: r.t.from }}>
                {r.t.code}
              </span>
              <ArrowUpRight className="relative h-5 w-5 text-white/40 transition group-hover:rotate-45 group-hover:text-white" />
            </motion.a>
          ))}

          {/* floating preview that follows the cursor (desktop) */}
          <AnimatePresence>
            {hover && (
              <motion.div
                key="preview"
                className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block"
                style={{ x: sx, y: sy }}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.2 }}
              >
                <div
                  className="-translate-y-1/2 translate-x-8 rotate-[-4deg] rounded-2xl p-5 shadow-2xl"
                  style={{ width: 240, background: `linear-gradient(135deg, ${hover.t.from}, ${hover.t.to})` }}
                >
                  <div className="font-anton text-6xl leading-none text-white/30">{hover.t.glyph}</div>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.25em] text-white/80">{hover.t.title}</p>
                  <p className="mt-1 font-anton text-2xl uppercase leading-tight text-white">{hover.e}</p>
                  <p className="mt-2 text-xs text-white/80">{hover.t.dept}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ================= ticket-style register + contacts ================= */
export function RegisterTicket() {
  return (
    <section id="register" className="relative overflow-hidden bg-[#07040d] py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff2e88]/15 blur-[140px]" />
      <div className="container-x relative">
        <Reveal>
          <div className="mx-auto flex max-w-5xl flex-col overflow-hidden rounded-[2rem] bg-[#f6efe3] text-[#07040d] shadow-[0_40px_120px_rgba(255,46,136,.25)] md:flex-row">
            {/* main stub */}
            <div className="relative flex-1 p-7 sm:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#be185d]">Admit one · All access</p>
              <h2 className="mt-3 font-anton text-6xl uppercase leading-[0.85] sm:text-8xl">
                UDBHAV <span className="text-[#ff2e88]">{fest.year}</span>
              </h2>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-black/60">{fest.level} · {fest.scene}</p>

              <dl className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3">
                <div><dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/50">Date</dt><dd className="mt-1 font-semibold">{fest.dates}</dd></div>
                <div><dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/50">Venue</dt><dd className="mt-1 font-semibold">{fest.venue}</dd></div>
                <div><dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/50">Sponsor</dt><dd className="mt-1 font-semibold">{fest.sponsor}</dd></div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <Magnetic>
                  <a href={fest.register} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#07040d] px-6 py-3 font-semibold text-white">
                    <Ticket className="h-4 w-4 text-[#ffb020]" /> Register on Google Forms
                  </a>
                </Magnetic>
                {fest.phones.map((p) => (
                  <a key={p} href={`tel:+91${p}`} className="inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-3 font-semibold hover:border-[#ff2e88]">
                    <Phone className="h-4 w-4" /> {p}
                  </a>
                ))}
              </div>
            </div>

            {/* perforation */}
            <div className="relative flex items-center md:flex-col">
              <span className="absolute -left-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-[#07040d] md:left-1/2 md:top-[-16px] md:-translate-x-1/2 md:translate-y-0" />
              <span className="absolute -right-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-[#07040d] md:bottom-[-16px] md:left-1/2 md:right-auto md:top-auto md:-translate-x-1/2 md:translate-y-0" />
              <span className="mx-6 h-0 w-full border-t-2 border-dashed border-black/20 md:mx-0 md:my-6 md:h-full md:w-0 md:border-l-2 md:border-t-0" />
            </div>

            {/* QR stub */}
            <div className="flex flex-col items-center justify-center gap-3 p-7 sm:p-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={fest.qr} alt="Scan to register for UDBHAV 2027" className="h-40 w-40 rounded-xl bg-white object-contain p-2 shadow-md" loading="lazy" />
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-black/60">Scan to register</p>
            </div>
          </div>
        </Reveal>

        {/* coordinators */}
        <div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-3">
          {coordinators.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.08}>
              <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-[#ffb020]/60">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#ffb020]">Co-ordinator</p>
                <p className="mt-2 text-lg font-semibold">{c.name}</p>
                <p className="text-sm text-white/55">{c.role}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-10 flex justify-center gap-3">
          {[
            { n: "instagram", h: fest.instagram },
            { n: "youtube", h: fest.youtube },
          ].map((s) => (
            <a key={s.n} href={s.h} target="_blank" rel="noopener noreferrer" aria-label={s.n} className="grid h-12 w-12 place-items-center rounded-full border border-white/15 text-white transition hover:border-[#ff2e88] hover:bg-[#ff2e88]">
              <BrandIcon name={s.n} className="h-5 w-5" />
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

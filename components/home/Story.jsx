"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useVelocity, useInView } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { college, accreditations, stats, departments, journey, IMG } from "@/lib/data";
import { Kicker, Rise, SplitFlap, Counter, Img, ease } from "./fx";

/* ============ crossing tapes (skew with scroll speed) ============ */
export function Tapes() {
  const { scrollY } = useScroll();
  const skew = useSpring(useTransform(useVelocity(scrollY), [-2500, 0, 2500], [-8, 0, 8], { clamp: true }), { stiffness: 220, damping: 40 });
  const row = [...accreditations, ...accreditations];
  const Band = ({ rev, cls, rot }) => (
    <div className={`relative -mx-[5%] overflow-hidden py-4 ${cls}`} style={{ rotate: rot }}>
      <motion.div style={{ skewX: skew }} className={`flex w-max ${rev ? "animate-marquee-rev" : "animate-marquee"} [--duration:40s]`}>
        {row.map((a, i) => (
          <span key={i} className="flex items-center gap-6 whitespace-nowrap px-6 font-anton text-3xl uppercase sm:text-5xl">
            {a}<Star className="h-6 w-6 fill-current" />
          </span>
        ))}
      </motion.div>
    </div>
  );
  return (
    <div className="relative z-10 -my-10 overflow-hidden py-10">
      <Band cls="bg-[#2f7bff] text-white" rot="-3deg" />
      <div className="-mt-[4.5rem] sm:-mt-24"><Band rev cls="bg-[#eaf3ff] text-[#0a2a66] shadow-xl" rot="2.5deg" /></div>
    </div>
  );
}

/* ============ horizontal story strip ============ */
function Panel({ children, className = "", style }) {
  return <div className={`relative flex h-[76svh] max-h-[680px] shrink-0 flex-col overflow-hidden rounded-[32px] ${className}`} style={style}>{children}</div>;
}

export function StoryStrip() {
  const ref = useRef(null), track = useRef(null);
  const [dist, setDist] = useState(0), [vh, setVh] = useState(800);
  const { scrollYProgress: p, scrollY } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(p, [0, 1], [0, -dist]);
  const skew = useSpring(useTransform(useVelocity(scrollY), [-3000, 0, 3000], [4, 0, -4], { clamp: true }), { stiffness: 200, damping: 40 });
  const bar = useSpring(p, { stiffness: 120, damping: 26 });
  const drift = useTransform(p, [0, 1], ["0%", "-60%"]);
  const spin = useTransform(p, [0, 1], [0, 540]);

  useLayoutEffect(() => {
    const m = () => { setDist(Math.max(0, track.current.scrollWidth - innerWidth)); setVh(innerHeight); };
    m(); const ro = new ResizeObserver(m); ro.observe(track.current); addEventListener("resize", m);
    return () => { ro.disconnect(); removeEventListener("resize", m); };
  }, []);

  const [j1907, j1965, j2010, jA, j2025, j2027] = journey;
  const W = "w-[84vw] sm:w-[60vw] lg:w-[38vw]";

  return (
    <section id="story" ref={ref} className="relative bg-[#f5f9ff]" style={{ height: dist + vh }}>
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <motion.p style={{ x: drift }} aria-hidden className="pointer-events-none absolute top-[6%] whitespace-nowrap font-anton text-[22vw] uppercase leading-none text-[#0a2a66]/[0.04]">
          Legacy · Learning · Leadership · Legacy
        </motion.p>
        <motion.div ref={track} style={{ x }} className="relative flex items-center gap-4 pl-4 pr-[8vw] pt-10 sm:gap-6 sm:pl-10">
          {/* intro */}
          <div className={`flex shrink-0 flex-col justify-center pr-6 ${W}`}>
            <Kicker n="01">Our story</Kicker>
            <Rise lines={["From 1907", <span key="t">to <span className="font-editorial normal-case italic text-[#2f7bff]">tomorrow</span></span>]} className="mt-4 font-anton text-[15vw] uppercase leading-[0.88] text-[#0a2a66] sm:text-8xl" />
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[#0a2a66]/70">
              Run by the {college.society}, {college.name} opened on KT Road, Kothapeta in {college.established}. Autonomous since 2010 and affiliated to {college.affiliation}.
            </p>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.3em] text-[#2f7bff]">Keep scrolling →</p>
          </div>

          <motion.div style={{ skewX: skew }} className="flex shrink-0 gap-4 sm:gap-6">
            {/* 1907 */}
            <Panel className={`${W} bg-[#eaf3ff] p-7 text-[#0a2a66] sm:p-10`}>
              <motion.div style={{ rotate: spin }} className="absolute -right-10 -top-10 grid h-48 w-48 place-items-center rounded-full border-2 border-dashed border-[#2f7bff]/40 sm:h-60 sm:w-60">
                <span className="h-24 w-24 rounded-full bg-[#2f7bff]/15 sm:h-32 sm:w-32" />
              </motion.div>
              <span className="font-anton text-[30vw] leading-[0.8] sm:text-[11rem]">{j1907.year}</span>
              <div className="mt-auto">
                <p className="font-editorial text-4xl italic sm:text-5xl">{j1907.title}</p>
                <p className="mt-3 max-w-sm text-[#0a2a66]/70">{j1907.text}</p>
              </div>
            </Panel>
            {/* 1965 — photo */}
            <Panel className={`${W} text-white`} >
              <Img src={IMG + "kbn_college_entrance.webp"} alt="KBN College entrance" className="absolute inset-0 h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030b1f] via-[#030b1f]/30 to-transparent" />
              <div className="relative mt-auto p-7 sm:p-10">
                <span className="font-anton text-[30vw] leading-[0.8] sm:text-[11rem]">{j1965.year}</span>
                <p className="mt-4 font-editorial text-4xl italic text-[#8cc8ff] sm:text-5xl">{j1965.title}</p>
                <p className="mt-2 max-w-sm text-white/75">{j1965.text}</p>
              </div>
            </Panel>
            {/* 2010 */}
            <Panel className={`${W} bg-[#1747c9] p-7 text-white sm:p-10`}>
              {[1, 0.75, 0.5].map((s, k) => <span key={k} className="absolute -bottom-1/3 -right-1/3 aspect-square w-[120%] rounded-full border border-white/15" style={{ scale: s }} />)}
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/60">{j2010.year}</p>
              <p className="mt-3 font-anton text-[17vw] uppercase leading-[0.85] sm:text-8xl">Auto&shy;nomous</p>
              <div className="relative mt-auto">
                <p className="font-editorial text-3xl italic text-[#bfe0ff] sm:text-4xl">{j2010.title}</p>
                <p className="mt-2 max-w-sm text-white/75">{j2010.text}</p>
              </div>
            </Panel>
            {/* A++ */}
            <Panel className={`${W} items-center justify-center bg-[#8cc8ff] p-7 text-center text-[#030b1f] sm:p-10`}>
              <motion.div style={{ rotate: spin }} className="absolute inset-0 m-auto aspect-square w-[130%] opacity-30 [background:repeating-conic-gradient(from_0deg,#ffffff_0deg_6deg,transparent_6deg_18deg)]" />
              <span className="relative font-anton text-[38vw] leading-[0.8] sm:text-[14rem]">{jA.year}</span>
              <p className="relative mt-4 font-editorial text-4xl italic">{jA.title}</p>
              <p className="relative mt-2 max-w-xs text-[#030b1f]/70">{jA.text}</p>
            </Panel>
            {/* 2025 */}
            <Panel className={`${W} bg-[#061a44] p-7 text-white sm:p-10`}>
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#8cc8ff]">{j2025.year} · Placements</p>
              <p className="mt-2 font-anton text-[28vw] leading-[0.8] sm:text-[12rem]"><Counter to={511} suffix="+" /></p>
              <div className="mt-auto">
                <p className="font-editorial text-4xl italic text-[#8cc8ff]">{j2025.title}</p>
                <p className="mt-2 max-w-sm text-white/70">{j2025.text}</p>
              </div>
            </Panel>
            {/* 2027 */}
            <Panel className={`${W} bg-[linear-gradient(150deg,#2f7bff,#0a2a66)] p-7 text-white sm:p-10`}>
              <span className="absolute right-4 top-4 rotate-6 rounded-full border-2 border-white px-3 py-1 font-anton text-sm uppercase sm:right-6 sm:top-6 sm:px-4 sm:py-1.5 sm:text-lg">Coming soon</span>
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/60">{j2027.year} · Students&apos; fest</p>
              <p className="mt-10 font-anton text-[19vw] uppercase leading-[0.85] sm:mt-6 sm:text-8xl">Udbhav<br />2027</p>
              <div className="mt-auto flex items-end justify-between gap-4">
                <p className="max-w-[16rem] text-white/75">{j2027.text}</p>
                <a href="/event2" data-c="Fest" className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-[#0a2a66] transition-transform hover:rotate-45"><ArrowUpRight className="h-6 w-6" /></a>
              </div>
            </Panel>
          </motion.div>
        </motion.div>
        <div className="mx-4 mt-6 flex items-center gap-4 sm:mx-10">
          <span className="font-anton text-sm text-[#0a2a66]">1907</span>
          <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#0a2a66]/10"><motion.div style={{ scaleX: bar }} className="h-full origin-left rounded-full bg-[#2f7bff]" /></div>
          <span className="font-anton text-sm text-[#0a2a66]">2027</span>
        </div>
      </div>
    </section>
  );
}

/* ============ split-flap numbers board ============ */
function BoardRow({ s, i, on }) {
  const v = (s.value >= 1000 ? s.value.toLocaleString("en-IN") : String(s.value)) + s.suffix;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={on ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.12, duration: 0.6, ease }}
      className="flex items-center justify-between gap-4 border-b border-white/10 py-4 sm:py-5"
    >
      <span className="flex min-w-0 items-center gap-3">
        <span className="font-anton text-sm text-[#8cc8ff]">{String(i + 1).padStart(2, "0")}</span>
        <span className="font-anton text-base uppercase leading-tight tracking-wide text-white/85 sm:text-2xl">{s.label}</span>
      </span>
      <span className="shrink-0 text-[clamp(16px,4vw,40px)]"><SplitFlap text={v} start={on} stagger={70 + i * 10} /></span>
    </motion.div>
  );
}

export function Board() {
  const ref = useRef(null);
  const on = useInView(ref, { once: true, margin: "-20% 0px" });
  return (
    <section id="numbers" className="relative overflow-hidden bg-[#030b1f] px-4 py-24 text-white sm:px-10 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(47,123,255,.25),transparent_55%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <Kicker n="02" light>By the numbers</Kicker>
          <Rise lines={["The board", <span key="b">never <span className="font-editorial normal-case italic text-[#8cc8ff]">sleeps</span></span>]} className="mt-4 font-anton text-[16vw] uppercase leading-[0.88] sm:text-8xl" />
          <p className="mt-6 max-w-md text-white/60">Generations of students, dozens of programmes and a placement record that keeps climbing — live from Kothapeta.</p>
        </div>
        <div ref={ref} className="relative rounded-[28px] border border-white/10 bg-[#061a44] p-5 shadow-[0_40px_80px_-30px_rgba(47,123,255,.4)] sm:p-8">
          <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.3em] text-white/45">
            <span className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-[#4da3ff]" /> KBN · Live board</span>
            <span>Vijayawada</span>
          </div>
          {stats.map((s, i) => <BoardRow key={s.label} s={s} i={i} on={on} />)}
          {[0, 1, 2, 3].map((k) => <span key={k} className={`absolute h-2 w-2 rounded-full bg-white/20 ${k < 2 ? "top-3" : "bottom-3"} ${k % 2 ? "right-3" : "left-3"}`} />)}
        </div>
      </div>
    </section>
  );
}

/* ============ departments — giant sliding rows ============ */
export function DeptRows() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const { scrollY } = useScroll();
  const skew = useSpring(useTransform(useVelocity(scrollY), [-2500, 0, 2500], [10, 0, -10], { clamp: true }), { stiffness: 300, damping: 50 });
  const x1 = useTransform(p, [0, 1], ["0%", "-45%"]);
  const x2 = useTransform(p, [0, 1], ["-45%", "0%"]);
  const half = Math.ceil(departments.length / 2);
  const Row = ({ items, outline }) => (
    <div className="flex shrink-0 items-center">
      {[...items, ...items].map((d, i) => (
        <span key={i} className="flex items-center whitespace-nowrap">
          <span className={`px-6 font-anton text-[15vw] uppercase leading-none transition-colors duration-300 sm:text-[9vw] ${outline ? "text-transparent [-webkit-text-stroke:2px_#0a2a66] hover:text-[#2f7bff] hover:[-webkit-text-stroke-color:#2f7bff]" : "text-[#0a2a66] hover:text-[#2f7bff]"}`}>{d}</span>
          <span className="font-editorial text-[8vw] italic text-[#2f7bff] sm:text-[5vw]">✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <section ref={ref} className="relative overflow-hidden bg-[#eaf3ff] py-20 sm:py-28">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 px-4 sm:px-10">
        <Kicker n="03">{departments.length} departments</Kicker>
        <p className="max-w-sm text-sm text-[#0a2a66]/60">From Telugu to Computer Science — every department under one heritage roof.</p>
      </div>
      <motion.div style={{ x: x1, skewX: skew }} className="flex will-change-transform"><Row items={departments.slice(0, half)} /></motion.div>
      <motion.div style={{ x: x2, skewX: skew }} className="mt-2 flex will-change-transform"><Row items={departments.slice(half)} outline /></motion.div>
    </section>
  );
}

"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionValueEvent } from "framer-motion";
import { useLenis } from "lenis/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Magnet, Counter, ease } from "./ui";
import { dept, facultyUG, facultyPG } from "./data";

/* Circuit traces radiating from the chip; pulses run along them. */
const TRACES = [
  "M0 -120 V-220 H-160 V-420", "M60 -120 V-260 H260 V-420", "M-60 -120 V-180 H-420",
  "M120 -40 H300 V-140 H620", "M120 40 H360 V160 H620", "M60 120 V260 H220 V420",
  "M-60 120 V220 H-300 V420", "M-120 0 H-360 V120 H-620", "M-120 -60 H-240 V-300 H-620", "M0 120 V420",
];

function Chip({ rx, ry, scale, labelO, pinsO }) {
  const pins = Array.from({ length: 9 });
  return (
    <motion.div style={{ rotateX: rx, rotateY: ry, scale, transformStyle: "preserve-3d" }} className="relative h-[var(--s)] w-[var(--s)] will-change-transform">
      {/* pins */}
      <motion.div style={{ opacity: pinsO }} className="absolute inset-0">
        {["top", "bottom", "left", "right"].map((side) => (
          <div key={side} className={`absolute flex justify-around ${side === "top" ? "-top-3 left-[10%] right-[10%] h-3" : side === "bottom" ? "-bottom-3 left-[10%] right-[10%] h-3" : side === "left" ? "-left-3 top-[10%] bottom-[10%] w-3 flex-col" : "-right-3 top-[10%] bottom-[10%] w-3 flex-col"}`}>
            {pins.map((_, i) => <span key={i} className={`${side === "top" || side === "bottom" ? "h-full w-[3%]" : "h-[3%] w-full"} rounded-sm bg-gradient-to-b from-[#94a3b8] to-[#475569]`} />)}
          </div>
        ))}
      </motion.div>
      {/* body */}
      <div className="absolute inset-0 rounded-[18%] border border-white/15 bg-[linear-gradient(145deg,#1a1f2e,#0b0e16)] shadow-[0_40px_80px_-20px_rgba(34,211,238,.35)]" style={{ transform: "translateZ(0px)" }} />
      {/* die */}
      <div className="absolute inset-[17%] overflow-hidden rounded-[12%] bg-[conic-gradient(from_210deg_at_30%_30%,#0e7490,#1d4ed8,#5b21b6,#0e7490)]" style={{ transform: "translateZ(24px)" }}>
        <div className="absolute inset-0 [background:repeating-linear-gradient(90deg,rgba(255,255,255,.07)_0_1px,transparent_1px_10px),repeating-linear-gradient(0deg,rgba(255,255,255,.07)_0_1px,transparent_1px_10px)]" />
        <div className="cs-die-shine absolute -inset-1/2 bg-[linear-gradient(115deg,transparent_40%,rgba(255,255,255,.22)_50%,transparent_60%)]" />
      </div>
      <motion.div style={{ opacity: labelO, transform: "translateZ(48px)" }} className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="cs-mono text-[calc(var(--s)*0.13)] font-bold leading-none tracking-tight text-white">KBN</p>
          <p className="cs-mono mt-1 text-[calc(var(--s)*0.05)] tracking-[0.3em] text-white/70">CS · 1992</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero({ ready }) {
  const ref = useRef(null);
  const lenis = useLenis();
  const [wide, setWide] = useState(false);
  const [statsOn, setStatsOn] = useState(false);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useEffect(() => {
    const m = window.matchMedia("(min-width: 1024px)");
    const on = () => setWide(m.matches); on();
    m.addEventListener("change", on); return () => m.removeEventListener("change", on);
  }, []);

  // mouse tilt + spotlight
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18 }), sy = useSpring(my, { stiffness: 80, damping: 18 });
  const lx = useMotionValue(-1000), ly = useMotionValue(-1000);
  useEffect(() => {
    const mv = (e) => { mx.set(e.clientX / innerWidth - 0.5); my.set(e.clientY / innerHeight - 0.5); lx.set(e.clientX); ly.set(e.clientY); };
    window.addEventListener("pointermove", mv, { passive: true });
    return () => window.removeEventListener("pointermove", mv);
  }, [mx, my, lx, ly]);

  const fade = useTransform(p, [0, 0.4], [1, 0]);
  const tilt = useTransform(p, [0, 0.4], [1, 0]);
  const rx = useTransform([sy, tilt], ([v, t]) => (14 - v * 30) * t);
  const ry = useTransform([sx, tilt], ([v, t]) => (-18 + v * 40) * t);
  const scale = useTransform(p, [0.12, 0.72], [1, 16], { clamp: true });
  const scaleE = useSpring(scale, { stiffness: 140, damping: 30 });
  const chipX = useTransform(p, [0, 0.4], [wide ? "24vw" : "0vw", "0vw"]);
  const chipY = useTransform(p, [0, 0.4], [wide ? "0vh" : "31vh", "0vh"]);
  const textO = useTransform(p, [0, 0.16], [1, 0]);
  const textY = useTransform(p, [0, 0.2], [0, -120]);
  const statO = useTransform(p, [0.6, 0.74], [0, 1]);
  const statY = useTransform(p, [0.6, 0.78], [60, 0]);
  const traceO = useTransform(p, [0, 0.25], [1, 0]);
  useMotionValueEvent(p, "change", (v) => { if (v > 0.62 && !statsOn) setStatsOn(true); });

  const spot = useTransform([lx, ly], ([x, y]) => `radial-gradient(520px circle at ${x}px ${y}px, rgba(34,211,238,.13), transparent 60%)`);

  const go = (id) => { const el = document.getElementById(id); if (el) lenis ? lenis.scrollTo(el, { duration: 1.6 }) : el.scrollIntoView({ behavior: "smooth" }); };
  const lines = ["Write the code", "that writes", "the future."];

  return (
    <section id="top" ref={ref} className="relative h-[300vh] bg-[#05060a]">
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* grid + spotlight */}
        <div className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.045)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />
        <motion.div className="absolute inset-0" style={{ background: spot }} />

        {/* chip + traces, centred then offset */}
        <motion.div style={{ x: chipX, y: chipY }} className="absolute left-1/2 top-1/2 [--s:140px] [--k:0.5] sm:[--s:220px] sm:[--k:0.79] lg:[--s:280px] lg:[--k:1]">
          <div className="-translate-x-1/2 -translate-y-1/2 [perspective:1100px]">
            <motion.svg style={{ opacity: traceO }} viewBox="-640 -440 1280 880" className="pointer-events-none absolute left-1/2 top-1/2 h-[880px] w-[1280px] -translate-x-1/2 -translate-y-1/2 scale-[var(--k)]" fill="none">
              {TRACES.map((d, i) => (
                <g key={i}>
                  <motion.path d={d} stroke="rgba(255,255,255,.12)" strokeWidth="2" initial={{ pathLength: 0 }} animate={ready ? { pathLength: 1 } : {}} transition={{ duration: 1.4, delay: 0.3 + i * 0.05, ease }} />
                  <path d={d} stroke={i % 3 === 0 ? "#22d3ee" : i % 3 === 1 ? "#a78bfa" : "#a3e635"} strokeWidth="2.5" strokeLinecap="round" pathLength="100" strokeDasharray="6 94" className="cs-pulse" style={{ animationDelay: `${i * 0.37}s`, opacity: ready ? 1 : 0 }} />
                </g>
              ))}
            </motion.svg>
            <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={ready ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 1.1, ease, delay: 0.15 }}>
              <Chip rx={rx} ry={ry} scale={scaleE} labelO={fade} pinsO={fade} />
            </motion.div>
          </div>
        </motion.div>

        {/* headline */}
        <motion.div style={{ opacity: textO, y: textY }} className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-start px-5 pt-28 sm:px-8 sm:pt-32 lg:justify-center lg:pt-0">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }} className="cs-mono text-xs uppercase tracking-[0.25em] text-[#22d3ee] sm:text-sm">
            Dept. of Computer Science & Applications
          </motion.p>
          <h1 className="mt-5 text-[12.5vw] font-semibold leading-[0.92] tracking-[-0.045em] text-white sm:text-7xl lg:text-[6.2rem]">
            {lines.map((l, i) => (
              <span key={i} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${i === 2 ? "bg-gradient-to-r from-[#22d3ee] via-[#a78bfa] to-[#a3e635] bg-clip-text text-transparent" : ""}`}
                  initial={{ y: "110%" }} animate={ready ? { y: 0 } : {}} transition={{ duration: 1.1, ease, delay: 0.25 + i * 0.1 }}
                >{l}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.7, duration: 0.8 }} className="mt-6 max-w-md text-base text-white/60 sm:text-lg">
            KBN College (Autonomous), Vijayawada — training software professionals since 1992 through B.Sc, BCA, MCA and M.Sc Data Science.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.85, duration: 0.8 }} className="mt-8 flex flex-wrap gap-3">
            <Magnet><button onClick={() => go("programmes")} className="flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#05060a]">Explore programmes <ArrowDown className="h-4 w-4" /></button></Magnet>
            <Magnet><a href={dept.admissions} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white">Apply now <ArrowUpRight className="h-4 w-4" /></a></Magnet>
          </motion.div>
        </motion.div>

        {/* scroll hint */}
        <motion.div style={{ opacity: textO }} className="cs-mono absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/40 sm:flex">
          scroll to zoom in
          <span className="relative h-8 w-5 rounded-full border border-white/30"><span className="cs-wheel absolute left-1/2 top-1.5 h-1.5 w-0.5 -translate-x-1/2 rounded bg-white/70" /></span>
        </motion.div>

        {/* inside the chip */}
        <motion.div style={{ opacity: statO, y: statY }} className="pointer-events-none absolute inset-0 z-20 grid place-items-center px-5">
          <div className="max-w-4xl text-center">
            <p className="cs-mono text-xs uppercase tracking-[0.3em] text-white/70">You are now inside the department</p>
            <p className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              {new Date().getFullYear() - dept.est} years of turning curious students into <span className="text-[#a3e635]">software professionals.</span>
            </p>
            <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/20 bg-white/20 sm:grid-cols-4">
              {[
                [<Counter key="a" to={dept.est} start={statsOn} duration={2} />, "Established"],
                [<Counter key="b" to={4} start={statsOn} />, "Programmes"],
                ["1:1", "Student : PC"],
                [<Counter key="c" to={facultyUG.length + facultyPG.length} start={statsOn} />, "Faculty"],
              ].map(([v, l], i) => (
                <div key={i} className="bg-[#0b1020]/70 px-4 py-6">
                  <p className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">{v}</p>
                  <p className="cs-mono mt-2 text-[11px] uppercase tracking-[0.2em] text-white/60">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

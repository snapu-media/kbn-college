"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useVelocity } from "framer-motion";
import { Atom, Laptop, Server, BarChart3, ArrowUpRight, ArrowRight } from "lucide-react";
import { Eyebrow, Lines } from "./ui";
import { programmes, dept, addons } from "./data";

const ICON = { "bsc-mpcs": Atom, bca: Laptop, mca: Server, "msc-ds": BarChart3 };

function Card({ prog, i, n, p, skew }) {
  const c = (i + 1) / (n + 1);
  const rotY = useTransform(p, [c - 0.3, c, c + 0.3], [-14, 0, 14]);
  const sc = useTransform(p, [c - 0.3, c, c + 0.3], [0.9, 1, 0.9]);
  const numX = useTransform(p, [c - 0.35, c + 0.35], ["30%", "-30%"]);
  const Icon = ICON[prog.code] || Laptop;
  const link = prog.level === "PG" ? dept.pgPage : dept.ugPage;
  return (
    <motion.a
      href={link} target="_blank" rel="noopener noreferrer"
      data-cursor="View"
      style={{ rotateY: rotY, scale: sc, skewX: skew, "--c": prog.color }}
      className="group relative flex h-[68svh] max-h-[620px] w-[82vw] shrink-0 flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0d14] p-6 will-change-transform sm:w-[58vw] sm:p-9 lg:w-[40vw]"
    >
      <div className="pointer-events-none absolute -right-1/4 -top-1/4 h-3/4 w-3/4 rounded-full opacity-30 transition-opacity duration-500 group-hover:opacity-60" style={{ background: `radial-gradient(circle, ${prog.color}, transparent 65%)` }} />
      <motion.span style={{ x: numX, WebkitTextStroke: `1.5px ${prog.color}55` }} className="pointer-events-none absolute -bottom-[0.18em] right-0 select-none text-[13rem] font-bold leading-none text-transparent sm:text-[17rem]">
        0{i + 1}
      </motion.span>

      <div className="relative flex items-start justify-between">
        <span className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.04]" style={{ color: prog.color }}>
          <Icon className="h-7 w-7" />
        </span>
        <span className="cs-mono rounded-full border px-3 py-1 text-xs font-semibold" style={{ borderColor: prog.color + "66", color: prog.color }}>
          {prog.level === "UG" ? "Undergraduate" : "Postgraduate"}
        </span>
      </div>

      <div className="relative">
        <p className="cs-mono text-xs uppercase tracking-[0.25em] text-white/45">Since {prog.since}</p>
        <h3 className="mt-3 text-[2.6rem] font-semibold leading-[0.95] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">{prog.name}</h3>
        <p className="mt-4 max-w-sm text-base text-white/60">{prog.note}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: prog.color }}>
          Department page <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </motion.a>
  );
}

export default function Programmes() {
  const ref = useRef(null), track = useRef(null);
  const [dist, setDist] = useState(0);
  const [vh, setVh] = useState(800);
  const { scrollYProgress: p, scrollY } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(p, [0, 1], [0, -dist]);
  const vel = useVelocity(scrollY);
  const skew = useSpring(useTransform(vel, [-3000, 0, 3000], [5, 0, -5], { clamp: true }), { stiffness: 200, damping: 40 });
  const bar = useSpring(p, { stiffness: 120, damping: 25 });

  useLayoutEffect(() => {
    const measure = () => { setDist(Math.max(0, track.current.scrollWidth - window.innerWidth)); setVh(window.innerHeight); };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, []);

  return (
    <section id="programmes" ref={ref} className="relative bg-[#05060a]" style={{ height: dist + vh }}>
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex items-center gap-5 pl-5 pr-[10vw] [perspective:1400px] sm:gap-8 sm:pl-10">
          {/* intro panel */}
          <div className="w-[82vw] shrink-0 sm:w-[46vw] lg:w-[34vw]">
            <Eyebrow>Programmes · 04</Eyebrow>
            <Lines lines={["Four ways", "into tech."]} className="text-6xl font-semibold leading-[0.92] tracking-[-0.045em] text-white sm:text-7xl lg:text-8xl" />
            <p className="mt-6 max-w-sm text-white/55">Two undergraduate and two postgraduate programmes — keep scrolling to move through them.</p>
            <ArrowRight className="mt-8 h-8 w-8 text-[#22d3ee]" />
          </div>

          {programmes.map((prog, i) => <Card key={prog.code} prog={prog} i={i} n={programmes.length} p={p} skew={skew} />)}

          {/* outro panel */}
          <div className="flex h-[68svh] max-h-[620px] w-[82vw] shrink-0 flex-col justify-center rounded-[28px] border border-dashed border-white/15 p-8 sm:w-[46vw] lg:w-[30vw]">
            <p className="cs-mono text-xs uppercase tracking-[0.25em] text-[#a3e635]">+ plus</p>
            <p className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Certificate & add-on courses</p>
            <p className="mt-4 text-white/55">DTP, Tally and {addons.length}+ recent add-ons like {addons.slice(0, 3).map((a) => a.course).join(", ")}.</p>
          </div>
        </motion.div>

        <div className="mx-5 mt-8 flex items-center gap-4 sm:mx-10">
          <div className="h-px flex-1 bg-white/10"><motion.div style={{ scaleX: bar }} className="h-full origin-left bg-gradient-to-r from-[#22d3ee] via-[#a78bfa] to-[#a3e635]" /></div>
          <span className="cs-mono text-xs text-white/40">scroll →</span>
        </div>
      </div>
    </section>
  );
}

"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, useInView } from "framer-motion";
import { Eyebrow, Lines, ease } from "./ui";
import { history } from "./data";

const COLORS = ["#22d3ee", "#a3e635", "#a78bfa", "#3b82f6", "#f472b6", "#fbbf24"];

function Item({ h, i }) {
  const ref = useRef(null);
  const on = useInView(ref, { margin: "-45% 0px -45% 0px" });
  const seen = useInView(ref, { once: true, margin: "-20% 0px" });
  const left = i % 2 === 0;
  const col = COLORS[i % COLORS.length];

  const card = (
    <motion.div
      initial={{ opacity: 0, x: left ? -70 : 70, rotateY: left ? 25 : -25 }}
      animate={seen ? { opacity: 1, x: 0, rotateY: 0 } : {}}
      transition={{ duration: 1, ease }}
      className={`relative rounded-3xl border bg-[#0b0d14] p-6 transition-colors duration-500 sm:p-8 ${on ? "border-white/25" : "border-white/10"}`}
      style={{ transformPerspective: 1000 }}
    >
      <span className="cs-mono inline-block rounded-full px-3 py-1 text-[11px] font-semibold" style={{ background: col + "1f", color: col }}>{h.tag}</span>
      <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{h.msg}</h3>
      <p className="mt-3 text-white/55">{h.detail}</p>
    </motion.div>
  );
  const year = (
    <div className={`relative select-none text-7xl font-bold leading-none tracking-[-0.05em] sm:text-8xl lg:text-9xl ${left ? "md:text-left" : "md:text-right"}`}>
      <span className="text-transparent" style={{ WebkitTextStroke: "1.5px rgba(255,255,255,.18)" }}>{h.year}</span>
      <motion.span
        aria-hidden className="absolute inset-0 bg-clip-text text-transparent"
        style={{ backgroundImage: `linear-gradient(90deg, ${col}, #fff)` }}
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={seen ? { clipPath: "inset(0 0% 0 0)" } : {}}
        transition={{ duration: 1.2, ease, delay: 0.2 }}
      >{h.year}</motion.span>
    </div>
  );

  return (
    <div ref={ref} className="relative grid grid-cols-[44px_minmax(0,1fr)] items-center gap-x-4 gap-y-4 py-10 md:grid-cols-[minmax(0,1fr)_96px_minmax(0,1fr)] md:py-16">
      {/* node */}
      <div className="row-span-2 flex justify-center self-stretch md:col-start-2 md:row-span-1 md:row-start-1 md:items-center">
        <motion.span
          animate={{ scale: on ? 1.25 : 1, backgroundColor: on ? col : "#0b0d14", boxShadow: on ? `0 0 0 8px ${col}22, 0 0 30px ${col}` : "0 0 0 0 transparent" }}
          transition={{ duration: 0.4 }}
          className="relative z-10 mt-2 h-4 w-4 rounded-full border-2 md:mt-0"
          style={{ borderColor: col }}
        />
      </div>
      <div className={`md:row-start-1 ${left ? "md:col-start-1" : "md:col-start-3"}`}>{year}</div>
      <div className={`col-start-2 md:row-start-1 ${left ? "md:col-start-3" : "md:col-start-1"}`}>{card}</div>
    </div>
  );
}

export default function Journey() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const line = useSpring(p, { stiffness: 90, damping: 25 });
  const top = useTransform(line, (v) => `${v * 100}%`);

  return (
    <section id="journey" className="relative bg-[#05060a] px-5 py-24 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <Eyebrow color="#a3e635">Journey · 1992 → today</Eyebrow>
          <Lines lines={["Three decades,", "one long build."]} className="text-5xl font-semibold leading-[0.95] tracking-[-0.045em] text-white sm:text-7xl" />
        </div>

        <div ref={ref} className="relative mt-16">
          {/* the trace */}
          <div className="absolute bottom-0 left-[22px] top-0 w-px -translate-x-1/2 bg-white/10 md:left-1/2" />
          <motion.div style={{ scaleY: line }} className="absolute bottom-0 left-[22px] top-0 w-[2px] origin-top -translate-x-1/2 bg-gradient-to-b from-[#22d3ee] via-[#a78bfa] to-[#a3e635] md:left-1/2" />
          <motion.div style={{ top }} className="absolute left-[22px] z-20 -translate-x-1/2 -translate-y-1/2 md:left-1/2">
            <span className="block h-3 w-3 rounded-full bg-white shadow-[0_0_0_6px_rgba(34,211,238,.25),0_0_24px_6px_rgba(34,211,238,.8)]" />
          </motion.div>
          {history.map((h, i) => <Item key={h.year} h={h} i={i} />)}
        </div>
      </div>
    </section>
  );
}

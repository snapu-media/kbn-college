"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLenis } from "lenis/react";
import { ArrowDown, Play } from "lucide-react";
import Particles from "./Particles";
import { Magnet, Scramble, SplitFlap, ease } from "./fx";
import { college } from "@/lib/data";

const rise = (on, d = 0) => ({ initial: { opacity: 0, y: 30 }, animate: on ? { opacity: 1, y: 0 } : {}, transition: { duration: 0.9, ease, delay: d } });

export default function Hero({ ready }) {
  const ref = useRef(null), titleRef = useRef(null);
  const lenis = useLenis();
  const [formed, setFormed] = useState(false);
  useEffect(() => { if (!ready) return; const t = setTimeout(() => setFormed(true), 3600); return () => clearTimeout(t); }, [ready]);

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(p, [0, 1], [0, 160]);
  const fade = useTransform(p, [0, 0.7], [1, 0]);
  const glowY = useTransform(p, [0, 1], ["0%", "30%"]);

  const go = (id) => { const el = document.getElementById(id); if (el) lenis ? lenis.scrollTo(el, { duration: 1.6 }) : el.scrollIntoView({ behavior: "smooth" }); };

  return (
    <section id="top" ref={ref} className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-[#030b1f] px-4 pb-28 pt-28 text-white">
      {/* ambient */}
      <motion.div aria-hidden style={{ y: glowY }} className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-10%] top-[0%] h-[60vmax] w-[60vmax] animate-blob rounded-full will-change-transform [background:radial-gradient(circle,rgba(47,123,255,.32),transparent_62%)]" />
        <div className="absolute right-[-12%] top-[-8%] h-[52vmax] w-[52vmax] animate-blob rounded-full will-change-transform [animation-delay:-6s] [background:radial-gradient(circle,rgba(23,71,201,.4),transparent_62%)]" />
        <div className="absolute bottom-[-25%] left-[25%] h-[56vmax] w-[56vmax] animate-blob rounded-full will-change-transform [animation-delay:-12s] [background:radial-gradient(circle,rgba(140,200,255,.16),transparent_62%)]" />
      </motion.div>
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(140,200,255,.22)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#030b1f_92%)]" />

      {ready && <Particles text="KBN" placeholderRef={titleRef} onFormed={() => setFormed(true)} className="z-[1]" />}

      <div className="relative z-10 flex w-full max-w-7xl flex-col items-center text-center">
        <motion.div {...rise(ready, 0.2)} className="flex flex-wrap items-center justify-center gap-2">
          {["NAAC A++", "UGC Autonomous", college.affiliation].map((c, i) => (
            <span key={c} className={`rounded-full border px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] sm:text-[11px] ${i ? "border-white/15 bg-white/5 text-white/70" : "border-[#8cc8ff]/50 bg-[#2f7bff]/20 text-[#bfe0ff]"}`}>{c}</span>
          ))}
        </motion.div>

        <h1 ref={titleRef} aria-label="KBN College" className="mt-2 select-none font-anton text-[40vw] uppercase leading-[0.9] text-transparent sm:text-[30vw] lg:text-[19rem]">KBN</h1>

        <motion.p {...rise(formed, 0)} className="mt-3 whitespace-nowrap font-anton text-[11px] uppercase tracking-[0.2em] text-[#8cc8ff] sm:text-lg sm:tracking-[0.35em]">
          <Scramble text="Kakaraparti Bhavanarayana College" start={formed} duration={1100} />
        </motion.p>
        <motion.p {...rise(formed, 0.15)} className="mt-4 max-w-3xl font-editorial text-3xl leading-tight text-white sm:text-5xl">
          Where a legacy of learning <em className="text-[#8cc8ff]">lights the future.</em>
        </motion.p>
        <motion.div {...rise(formed, 0.3)} className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Magnet>
            <button onClick={() => go("programs")} data-c="Explore" className="group relative overflow-hidden rounded-full bg-[#2f7bff] px-8 py-4 font-anton text-lg uppercase tracking-wide text-white">
              <span className="relative z-10 flex items-center gap-2">Explore programmes <ArrowDown className="h-5 w-5 transition-transform group-hover:translate-y-1" /></span>
              <span className="absolute inset-0 translate-y-full rounded-full bg-white transition-transform duration-500 group-hover:translate-y-0" />
              <span className="absolute inset-0 z-10 flex translate-y-full items-center justify-center gap-2 text-[#0a2a66] transition-transform duration-500 group-hover:translate-y-0">Explore programmes <ArrowDown className="h-5 w-5" /></span>
            </button>
          </Magnet>
          <Magnet>
            <button onClick={() => go("tour")} className="flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 font-anton text-lg uppercase tracking-wide text-white transition-colors hover:bg-white/10">
              <Play className="h-4 w-4 fill-current" /> Campus tour
            </button>
          </Magnet>
        </motion.div>
      </div>

      {/* bottom HUD */}
      <motion.div style={{ opacity: fade, y: contentY }} className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 px-4 pb-16 pr-16 sm:px-10 sm:pb-20 sm:pr-24">
        <motion.div {...rise(formed, 0.4)} className="text-left text-[clamp(13px,2.6vw,22px)]">
          <SplitFlap text="EST 1965" start={formed} />
        </motion.div>
        <motion.a {...rise(formed, 0.5)} href="#story" onClick={(e) => { e.preventDefault(); go("story"); }} className="hidden flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/50 sm:flex">
          Scroll
          <span className="relative h-10 w-[1px] overflow-hidden bg-white/20"><span className="absolute inset-x-0 top-0 h-1/2 animate-[hm-drip_1.6s_ease-in-out_infinite] bg-[#8cc8ff]" /></span>
        </motion.a>
        <motion.div {...rise(formed, 0.45)} className="text-right text-[clamp(13px,2.6vw,22px)]">
          <SplitFlap text="VIJAYAWADA" start={formed} />
        </motion.div>
      </motion.div>
    </section>
  );
}

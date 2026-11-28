"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* Blue colour-stack intro
   stack  six bands, ice → navy, slide in from alternating sides with tickers
   word   bands sweep apart revealing "Since 1965" + an A++ stamp
   lift   the navy backdrop rises away as staggered blinds → hero          */
const BANDS = [
  ["#eaf3ff", "#cfe4ff", "LEGACY", "#0a2a66"],
  ["#a9d3ff", "#6fb4ff", "LEARNING", "#0a2a66"],
  ["#2f7bff", "#1f63ea", "AUTONOMY", "#ffffff"],
  ["#1747c9", "#1037a8", "EXCELLENCE", "#ffffff"],
  ["#0a2a66", "#082056", "LEADERSHIP", "#8cc8ff"],
  ["#061a44", "#030b1f", "VIJAYAWADA", "#8cc8ff"],
];
const IN_STEP = 0.11, IN_DUR = 0.5;
const STACK_MS = (BANDS.length * IN_STEP + IN_DUR) * 1000 + 200;
const WORD_MS = 1050;

export default function Intro({ onReveal, onDone }) {
  const [phase, setPhase] = useState("stack");
  const [blinds, setBlinds] = useState(6);
  const cb = useRef({ onReveal, onDone });
  cb.current = { onReveal, onDone };
  const n = BANDS.length;

  useEffect(() => {
    setBlinds(innerWidth < 640 ? 4 : innerWidth < 1024 ? 5 : 7);
    const a = setTimeout(() => setPhase((p) => (p === "stack" ? "word" : p)), STACK_MS);
    const b = setTimeout(() => setPhase("lift"), STACK_MS + WORD_MS);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  useEffect(() => {
    if (phase !== "lift") return;
    cb.current.onReveal?.();
    const id = setTimeout(() => cb.current.onDone?.(), blinds * 70 + 950);
    return () => clearTimeout(id);
  }, [phase, blinds]);

  const lifting = phase === "lift";
  const showWord = phase !== "stack";

  return (
    <div className="fixed inset-0 z-[200] overflow-hidden" onClick={() => setPhase("lift")} role="dialog" aria-label="KBN College intro. Tap to skip.">
      <div className="absolute inset-0 flex">
        {Array.from({ length: blinds }).map((_, b) => (
          <motion.div
            key={b} className="-mx-px h-full flex-1 bg-[#030b1f]" initial={false}
            animate={lifting ? { y: "-102%" } : { y: "0%" }}
            transition={{ duration: 0.85, delay: lifting ? 0.1 + Math.abs(b - (blinds - 1) / 2) * 0.07 : 0, ease: [0.76, 0, 0.24, 1] }}
          />
        ))}
      </div>

      <AnimatePresence>
        {showWord && (
          <motion.div
            key="w" className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center"
            initial={{ opacity: 0, scale: 1.25 }}
            animate={lifting ? { opacity: 0, y: -80 } : { opacity: 1, scale: 1 }}
            transition={lifting ? { duration: 0.4, ease: [0.76, 0, 0.24, 1] } : { type: "spring", stiffness: 160, damping: 18 }}
          >
            <p className="font-editorial text-2xl italic text-[#8cc8ff] sm:text-4xl">Kakaraparti Bhavanarayana College</p>
            <h1 className="mt-2 font-anton uppercase leading-[0.85] text-white" style={{ fontSize: "min(24vw, 20rem)" }}>Since 1965</h1>
            <div className="mt-6 flex gap-1.5">
              {BANDS.map((b, k) => (
                <motion.span key={k} className="h-2 w-7 rounded-full sm:w-10" style={{ background: b[0] }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.15 + k * 0.05, duration: 0.3 }} />
              ))}
            </div>
            <motion.span
              initial={{ scale: 2.4, rotate: -24, opacity: 0 }} animate={{ scale: 1, rotate: -8, opacity: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 14, delay: 0.25 }}
              className="absolute right-[6%] top-[18%] rounded-full border-2 border-[#8cc8ff] px-4 py-2 font-anton text-lg uppercase tracking-wide text-[#8cc8ff] sm:right-[12%] sm:top-[20%] sm:text-2xl"
            >NAAC A++</motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0 flex flex-col">
        {BANDS.map(([from, to, word, ink], i) => {
          const left = i % 2 === 0;
          return (
            <motion.div
              key={word} className="relative flex flex-1 items-center overflow-hidden"
              style={{ background: `linear-gradient(90deg, ${from}, ${to})` }}
              initial={{ x: left ? "-101%" : "101%" }}
              animate={showWord ? { x: left ? "101%" : "-101%" } : { x: "0%" }}
              transition={showWord ? { duration: 0.6, delay: Math.abs(i - (n - 1) / 2) * 0.05, ease: [0.76, 0, 0.24, 1] } : { duration: IN_DUR, delay: i * IN_STEP, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={`flex w-max whitespace-nowrap ${left ? "animate-marquee" : "animate-marquee-rev"}`} style={{ "--duration": "7s" }}>
                {[0, 1].map((h) => (
                  <span key={h} className="flex">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <span key={k} className="flex items-center font-anton uppercase leading-none" style={{ fontSize: "min(10.5vh, 15vw)", color: ink }}>
                        <span className="px-[0.25em]">{word}</span><span className="font-editorial text-[0.55em] italic opacity-70">✦</span>
                      </span>
                    ))}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
      <motion.p className="pointer-events-none absolute bottom-3 right-4 z-10 rounded-full bg-[#030b1f]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/70" animate={{ opacity: lifting ? 0 : 1 }}>Tap to skip</motion.p>
    </div>
  );
}

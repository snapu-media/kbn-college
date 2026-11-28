"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { tracks } from "../event/data";

/*
  "Colour stack" intro
   stack  each track becomes a full-width colour band that slides in from
          alternating sides and stacks top → bottom; its name scrolls inside
          the band (alternating directions) like a ticker tape
   word   the bands sweep apart from the middle outwards, uncovering UDBHAV
          which settles in with a spring, plus a date stamp
   lift   the ink screen rises away as staggered blinds → hero
  Transform/opacity only. Tap to skip.
*/
const IN_STEP = 0.12;
const IN_DUR = 0.5;
const STACK_MS = (tracks.length * IN_STEP + IN_DUR) * 1000 + 250;
const WORD_MS = 1000;

export default function Intro2({ onReveal, onDone }) {
  const [phase, setPhase] = useState("stack");
  const [blinds, setBlinds] = useState(6);
  const finished = useRef(false);
  const n = tracks.length;

  useEffect(() => {
    setBlinds(window.innerWidth < 640 ? 4 : window.innerWidth < 1024 ? 5 : 7);
    const a = setTimeout(() => setPhase((p) => (p === "stack" ? "word" : p)), STACK_MS);
    const b = setTimeout(() => setPhase("lift"), STACK_MS + WORD_MS);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);

  useEffect(() => {
    if (phase !== "lift") return;
    onReveal?.();
    const id = setTimeout(() => {
      if (!finished.current) { finished.current = true; onDone?.(); }
    }, blinds * 70 + 950);
    return () => clearTimeout(id);
  }, [phase, blinds, onReveal, onDone]);

  const lifting = phase === "lift";
  const showWord = phase !== "stack";

  return (
    <div className="fixed inset-0 z-[150] cursor-pointer overflow-hidden" onClick={() => setPhase("lift")} role="dialog" aria-label="UDBHAV 2027 intro. Tap to skip.">
      {/* blinds (the ink backdrop) */}
      <div className="absolute inset-0 flex">
        {Array.from({ length: blinds }).map((_, b) => (
          <motion.div
            key={b}
            className="-mx-px h-full flex-1 bg-[#111]"
            initial={false}
            animate={lifting ? { y: "-102%" } : { y: "0%" }}
            transition={{ duration: 0.85, delay: lifting ? 0.1 + Math.abs(b - (blinds - 1) / 2) * 0.07 : 0, ease: [0.76, 0, 0.24, 1] }}
          />
        ))}
      </div>

      {/* the word underneath the bands */}
      <AnimatePresence>
        {showWord && (
          <motion.div
            key="word"
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center"
            initial={{ opacity: 0, scale: 1.25 }}
            animate={lifting ? { opacity: 0, y: -80 } : { opacity: 1, scale: 1 }}
            transition={lifting ? { duration: 0.4, ease: [0.76, 0, 0.24, 1] } : { type: "spring", stiffness: 160, damping: 18 }}
          >
            <h1 className="font-anton uppercase leading-[0.85] text-[#f2ede4]" style={{ fontSize: "min(27vw, 23rem)" }}>
              Udbhav
            </h1>
            <p className="mt-3 font-editorial text-2xl italic text-[#f2ede4]/70 sm:text-4xl">Scene 01 · Emergence</p>
            <div className="mt-6 flex gap-1.5">
              {tracks.map((t, k) => (
                <motion.span
                  key={t.code}
                  className="h-2 w-6 rounded-full sm:w-9"
                  style={{ background: t.from }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.15 + k * 0.04, duration: 0.3 }}
                />
              ))}
            </div>
            <motion.span
              initial={{ scale: 2.4, rotate: -24, opacity: 0 }}
              animate={{ scale: 1, rotate: -8, opacity: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 14, delay: 0.25 }}
              className="absolute right-[6%] top-[18%] rounded-full border-2 border-[#ff4d1c] px-4 py-2 font-anton text-lg uppercase tracking-wide text-[#ff4d1c] sm:right-[10%] sm:top-[20%] sm:text-2xl"
            >
              07·08 Jan 2027
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* colour bands */}
      <div className="pointer-events-none absolute inset-0 flex flex-col">
        {tracks.map((t, i) => {
          const fromLeft = i % 2 === 0;
          const outDelay = Math.abs(i - (n - 1) / 2) * 0.05;
          return (
            <motion.div
              key={t.code}
              className="relative flex flex-1 items-center overflow-hidden"
              style={{ background: `linear-gradient(90deg, ${t.from}, ${t.to})` }}
              initial={{ x: fromLeft ? "-101%" : "101%" }}
              animate={showWord ? { x: fromLeft ? "101%" : "-101%" } : { x: "0%" }}
              transition={
                showWord
                  ? { duration: 0.6, delay: outDelay, ease: [0.76, 0, 0.24, 1] }
                  : { duration: IN_DUR, delay: i * IN_STEP, ease: [0.22, 1, 0.36, 1] }
              }
            >
              {/* label chip */}
              <span className="absolute left-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-[#111] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#f2ede4] sm:left-6 sm:block">
                {String(i + 1).padStart(2, "0")} · {t.dept}
              </span>
              {/* ticker */}
              <div
                className={`flex w-max whitespace-nowrap ${fromLeft ? "animate-marquee" : "animate-marquee-rev"}`}
                style={{ "--duration": "7s" }}
              >
                {Array.from({ length: 2 }).map((_, h) => (
                  <span key={h} className="flex">
                    {Array.from({ length: 5 }).map((__, k) => (
                      <span key={k} className="flex items-center font-anton uppercase leading-none text-[#111]" style={{ fontSize: "min(9.2vh, 15vw)" }}>
                        <span className="px-[0.25em]">{t.code}</span>
                        <span className="font-editorial text-[0.6em] italic opacity-70">{t.glyph}</span>
                      </span>
                    ))}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.p
        className="pointer-events-none absolute bottom-3 right-4 z-10 rounded-full bg-[#111]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#f2ede4]/70"
        animate={{ opacity: lifting ? 0 : 1 }}
      >
        Tap to skip
      </motion.p>
    </div>
  );
}

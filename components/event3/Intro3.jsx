"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { burst } from "./confetti";

/*
  "Ticket tear" intro
   0.0s  a festival ticket drops in and lands with a wobble
   1.3s  the stub tears off along the perforation and tumbles away,
         confetti pops from the tear
   1.8s  the ticket zooms toward you while the night curtain splits
         top/bottom to reveal the page
  Transform/opacity only (+ ~40 confetti pieces). Tap to skip.
*/
export default function Intro3({ onReveal, onDone }) {
  const [phase, setPhase] = useState("drop"); // drop → tear → open
  const tearRef = useRef(null);
  const finished = useRef(false);

  useEffect(() => {
    const a = setTimeout(() => setPhase((p) => (p === "drop" ? "tear" : p)), 1250);
    const b = setTimeout(() => setPhase("open"), 1850);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);

  useEffect(() => {
    if (phase === "tear" && tearRef.current) {
      const r = tearRef.current.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, { count: 42, power: 0.9 });
    }
    if (phase === "open") {
      onReveal?.();
      const id = setTimeout(() => {
        if (!finished.current) { finished.current = true; onDone?.(); }
      }, 900);
      return () => clearTimeout(id);
    }
  }, [phase, onReveal, onDone]);

  const torn = phase !== "drop";
  const open = phase === "open";

  return (
    <div className="fixed inset-0 z-[150] cursor-pointer overflow-hidden" onClick={() => setPhase("open")} role="dialog" aria-label="UDBHAV 2027 intro. Tap to skip.">
      {/* curtain halves */}
      {[0, 1].map((h) => (
        <motion.div
          key={h}
          className={`absolute inset-x-0 h-1/2 bg-[#12002b] ${h === 0 ? "top-0" : "bottom-0"}`}
          animate={open ? { y: h === 0 ? "-100%" : "100%" } : { y: "0%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: open ? 0.1 : 0 }}
        >
          
        </motion.div>
      ))}

      {/* ticket */}
      <div className="absolute inset-0 flex items-center justify-center px-4">
        <motion.div
          initial={{ y: "-120vh", rotate: -14 }}
          animate={open ? { scale: 1.6, opacity: 0, rotate: 0, y: 0 } : { y: 0, rotate: -4 }}
          transition={open ? { duration: 0.6, ease: [0.76, 0, 0.24, 1] } : { type: "spring", stiffness: 120, damping: 11, mass: 0.9 }}
          className="relative flex w-[min(88vw,640px)] rounded-[26px] shadow-[0_30px_50px_-20px_rgba(0,0,0,.6)]"
        >
          {/* main */}
          <div className="relative flex-1 overflow-hidden rounded-l-[26px] bg-[linear-gradient(120deg,#c6ff00,#2de2e6)] p-5 text-[#12002b] sm:p-8">
            <div className="absolute inset-0 opacity-20 [background:repeating-linear-gradient(135deg,#12002b_0_2px,transparent_2px_14px)]" />
            <p className="relative text-[10px] font-bold uppercase tracking-[0.3em] sm:text-xs">KBN College presents · Admit one</p>
            <p className="relative mt-2 text-5xl font-extrabold leading-[0.85] tracking-[-0.04em] sm:text-7xl">UDBHAV</p>
            <p className="relative mt-1 text-2xl font-extrabold text-[#ff3d9a] sm:text-3xl">2027</p>
            <div className="relative mt-4 flex flex-wrap gap-2 text-[10px] font-bold uppercase tracking-[0.15em] sm:text-xs">
              <span className="rounded-full bg-[#12002b] px-3 py-1 text-[#c6ff00]">7 & 8 Jan</span>
              <span className="rounded-full border-2 border-[#12002b] px-3 py-0.5">KBN College</span>
            </div>
          </div>
          {/* perforation */}
          <div ref={tearRef} className="relative w-0 border-l-[3px] border-dashed border-[#12002b]/40">
            <span className="absolute -left-[13px] -top-3 h-6 w-6 rounded-full bg-[#12002b]" />
            <span className="absolute -bottom-3 -left-[13px] h-6 w-6 rounded-full bg-[#12002b]" />
          </div>
          {/* stub */}
          <motion.div
            className="relative flex w-20 origin-top-left items-center justify-center rounded-r-[26px] bg-[#ff3d9a] sm:w-28"
            animate={torn ? { rotate: 38, y: "120vh", x: 60 } : { rotate: 0, y: 0, x: 0 }}
            transition={torn ? { duration: 1.1, ease: [0.55, 0, 0.9, 0.5] } : { duration: 0 }}
          >
            <span className="whitespace-nowrap text-sm font-extrabold uppercase tracking-[0.25em] text-[#12002b] [writing-mode:vertical-rl] sm:text-base">No. 0001 · Udbhav</span>
          </motion.div>
        </motion.div>
      </div>

      <motion.p
        className="pointer-events-none absolute bottom-6 left-0 right-0 text-center text-[10px] font-bold uppercase tracking-[0.3em] text-white/40"
        animate={{ opacity: open ? 0 : 1 }}
      >
        Tap to skip
      </motion.p>
    </div>
  );
}

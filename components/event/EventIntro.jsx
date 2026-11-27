"use client";
import { useEffect } from "react";
import { motion, useMotionValue, animate, useMotionTemplate } from "framer-motion";

/*
  The intro backdrop. The particle word itself lives in the hero canvas (z above this layer),
  so when this backdrop opens, the title is already in its final place — no jump, no cut.
   - opening === false : dark stage + caption
   - opening === true  : an iris opens from the centre, revealing the hero around the particles
*/
const WORDS = ["KBN", "College", "presents"];

export default function EventIntro({ opening, onSkip, onDone }) {
  const r = useMotionValue(0);
  const mask = useMotionTemplate`radial-gradient(circle at 50% 45%, transparent ${r}%, black calc(${r}% + 0.5%))`;

  useEffect(() => {
    if (!opening) return;
    const c = animate(r, 150, { duration: 1.1, ease: [0.65, 0, 0.35, 1], onComplete: () => onDone?.() });
    return () => c.stop();
  }, [opening, r, onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[120] cursor-pointer bg-[#06030b]"
      style={{ WebkitMaskImage: mask, maskImage: mask }}
      onClick={onSkip}
      role="dialog"
      aria-label="UDBHAV 2027 intro. Tap to skip."
    >
      {/* soft static aurora — no animated blur, only opacity */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.2, delay: 0.6 }}
        style={{
          background:
            "radial-gradient(40% 35% at 50% 45%, rgba(255,61,139,.16), transparent 70%), radial-gradient(30% 30% at 30% 60%, rgba(139,92,246,.14), transparent 70%), radial-gradient(30% 30% at 70% 35%, rgba(255,190,61,.10), transparent 70%)",
        }}
      />

      <p className="absolute inset-x-0 top-[14%] flex justify-center gap-[0.6em] text-[10px] font-medium uppercase tracking-[0.55em] text-white/70 sm:text-xs">
        {WORDS.map((w, i) => (
          <motion.span
            key={w}
            initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, delay: 0.25 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
          </motion.span>
        ))}
      </p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.7, 0.3, 0.7] }}
        transition={{ duration: 3, delay: 1, repeat: Infinity, repeatType: "mirror" }}
        className="absolute inset-x-0 bottom-6 text-center text-[9px] uppercase tracking-[0.5em] text-white/60 sm:text-[10px]"
      >
        Tap to skip
      </motion.p>
    </motion.div>
  );
}

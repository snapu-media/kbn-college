"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/* "hello, future." types out, the caret swells into a block that fills the
   screen in cyan, then the panel lifts away to reveal the page.  ~2.4s     */
const TEXT = "hello, future.";

export default function Intro({ onReveal, onDone }) {
  const [n, setN] = useState(0);
  const [stage, setStage] = useState("type"); // type → fill → lift
  const cb = useRef({ onReveal, onDone });
  cb.current = { onReveal, onDone };

  useEffect(() => {
    let i = 0;
    const t0 = setTimeout(function tick() {
      i++; setN(i);
      if (i < TEXT.length) setTimeout(tick, i === 5 ? 160 : 55);
      else setTimeout(() => setStage("fill"), 380);
    }, 300);
    return () => clearTimeout(t0);
  }, []);

  useEffect(() => {
    if (stage === "fill") { const t = setTimeout(() => { setStage("lift"); cb.current.onReveal?.(); }, 620); return () => clearTimeout(t); }
    if (stage === "lift") { const t = setTimeout(() => cb.current.onDone?.(), 900); return () => clearTimeout(t); }
  }, [stage]);

  const skip = () => { if (stage !== "lift") { setStage("lift"); cb.current.onReveal?.(); } };

  return (
    <motion.div
      onClick={skip}
      className="fixed inset-0 z-[150] overflow-hidden bg-[#05060a]"
      initial={false}
      animate={stage === "lift" ? { clipPath: "inset(0 0 100% 0)" } : { clipPath: "inset(0 0 0% 0)" }}
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="absolute inset-0 grid place-items-center px-6">
        <p className="cs-mono flex items-center text-[9vw] font-medium tracking-tight text-white sm:text-6xl md:text-7xl">
          <span className="text-[#22d3ee]">&gt;&nbsp;</span>
          {TEXT.slice(0, n)}
          <motion.span
            className="ml-1 inline-block h-[0.9em] w-[0.5em] origin-center bg-[#22d3ee]"
            animate={stage === "type" ? { opacity: [1, 1, 0, 0] } : { scale: 80, opacity: 1 }}
            transition={stage === "type" ? { duration: 0.9, repeat: Infinity, times: [0, 0.5, 0.5, 1] } : { duration: 0.6, ease: [0.7, 0, 0.3, 1] }}
          />
        </p>
      </div>
      <motion.p
        className="cs-mono absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[11vw] font-bold tracking-tight text-[#05060a] sm:text-8xl"
        initial={{ opacity: 0, y: 20 }}
        animate={stage !== "type" ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.35, duration: 0.4 }}
      >
        KBN/CS
      </motion.p>
      <p className="cs-mono absolute bottom-6 left-0 right-0 text-center text-[11px] uppercase tracking-[0.3em] text-white/30">tap to skip</p>
    </motion.div>
  );
}

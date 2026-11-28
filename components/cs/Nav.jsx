"use client";
import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useSpring } from "framer-motion";
import { useLenis } from "lenis/react";
import { ArrowUpRight } from "lucide-react";
import { Magnet, ease } from "./ui";
import { dept } from "./data";

export const LINKS = [
  ["programmes", "Programmes"], ["journey", "Journey"], ["labs", "Labs"], ["events", "Events"], ["faculty", "Faculty"],
];

export default function Nav({ ready }) {
  const lenis = useLenis();
  const { scrollY, scrollYProgress } = useScroll();
  const prog = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [hidden, setHidden] = useState(false);
  const [hover, setHover] = useState(null);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > prev && v > 300 && !open);
  });

  const go = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    lenis ? lenis.scrollTo(el, { duration: 1.6 }) : el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={ready ? { y: hidden ? -100 : 0, opacity: 1 } : {}}
        transition={{ duration: 0.6, ease }}
        className="fixed inset-x-0 top-3 z-[90] px-3 sm:top-5"
      >
        <nav className="relative mx-auto flex max-w-5xl items-center justify-between gap-2 overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d14]/80 py-2 pl-4 pr-2 backdrop-blur-md">
          <button onClick={() => go("top")} className="cs-mono text-sm font-bold tracking-tight text-white">
            KBN<span className="text-[#22d3ee]">/</span>CS
          </button>
          <ul className="hidden items-center md:flex" onMouseLeave={() => setHover(null)}>
            {LINKS.map(([id, l]) => (
              <li key={id} className="relative">
                <button onMouseEnter={() => setHover(id)} onClick={() => go(id)} className="relative z-10 px-4 py-2 text-sm text-white/70 transition-colors hover:text-white">
                  {l}
                </button>
                {hover === id && <motion.span layoutId="cs-nav-pill" className="absolute inset-0 rounded-xl bg-white/[0.08]" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <Magnet strength={0.25}>
              <a href={dept.admissions} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 rounded-xl bg-[#22d3ee] px-4 py-2 text-sm font-semibold text-[#05060a]">
                Apply <ArrowUpRight className="h-4 w-4" />
              </a>
            </Magnet>
            <button onClick={() => setOpen((o) => !o)} aria-label="Menu" className="grid h-9 w-9 place-items-center rounded-xl bg-white/[0.06] md:hidden">
              <span className="relative block h-3 w-4">
                <motion.span animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }} className="absolute left-0 top-0 h-0.5 w-4 rounded bg-white" />
                <motion.span animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }} className="absolute bottom-0 left-0 h-0.5 w-4 rounded bg-white" />
              </span>
            </button>
          </div>
          <motion.span style={{ scaleX: prog }} className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-[#22d3ee] via-[#a78bfa] to-[#a3e635]" />
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[85] flex flex-col justify-center bg-[#0b0d14] px-8 md:hidden"
          >
            {LINKS.map(([id, l], i) => (
              <div key={id} className="overflow-hidden">
                <motion.button
                  initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease }}
                  onClick={() => go(id)}
                  className="flex w-full items-baseline gap-4 py-2 text-left text-5xl font-semibold tracking-tight text-white"
                >
                  <span className="cs-mono text-sm text-[#22d3ee]">0{i + 1}</span>{l}
                </motion.button>
              </div>
            ))}
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="cs-mono mt-10 text-sm text-white/50">{dept.phone}</motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

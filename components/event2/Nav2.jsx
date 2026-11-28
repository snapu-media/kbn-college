"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { useLenis } from "lenis/react";
import { fest } from "../event/data";

const links = [
  { label: "Story", href: "#story" },
  { label: "Tracks", href: "#ring" },
  { label: "Events", href: "#events" },
  { label: "Crew", href: "#crew" },
  { label: "Register", href: "#register" },
];

export default function Nav2({ ready }) {
  const [open, setOpen] = useState(false);
  const [pct, setPct] = useState(0);
  const { scrollYProgress } = useScroll();
  const lenis = useLenis();
  useMotionValueEvent(scrollYProgress, "change", (v) => setPct(Math.round(v * 100)));

  useEffect(() => {
    if (!ready) return;
    if (open) lenis?.stop(); else lenis?.start();
  }, [open, lenis, ready]);

  return (
    <>
      {/* blend-difference bar: readable over cream and ink alike */}
      <motion.header
        initial={{ opacity: 0, y: -30 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[90] flex items-center justify-between px-4 py-4 text-white mix-blend-difference sm:px-8 sm:py-6"
      >
        <a href="#top" className="pointer-events-auto font-anton text-2xl uppercase tracking-wide sm:text-3xl" data-c="Top">
          Udbhav<span className="font-editorial text-xl normal-case italic sm:text-2xl">/27</span>
        </a>
        <nav className="pointer-events-auto hidden items-center gap-7 md:flex">
          {links.slice(0, 4).map((l) => (
            <a key={l.label} href={l.href} className="group relative text-xs font-semibold uppercase tracking-[0.25em]">
              <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">{l.label}</span>
              <span className="absolute left-0 top-full inline-block transition-transform duration-300 group-hover:-translate-y-full font-editorial text-sm normal-case italic tracking-normal">
                {l.label}
              </span>
            </a>
          ))}
        </nav>
        <div className="pointer-events-auto flex items-center gap-3">
          <a href={fest.register} target="_blank" rel="noopener noreferrer" className="hidden rounded-full border border-white px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] transition hover:bg-white hover:text-black sm:inline-block">
            Register ↗
          </a>
          <button onClick={() => setOpen(true)} className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em]" data-c="Menu">
            Menu
            <span className="flex flex-col gap-1">
              <span className="h-px w-6 bg-white" />
              <span className="h-px w-4 self-end bg-white" />
            </span>
          </button>
        </div>
      </motion.header>

      {/* scroll percentage, bottom-left */}
      <div className="pointer-events-none fixed bottom-5 left-4 z-[90] hidden font-mono text-xs tabular-nums text-white mix-blend-difference sm:left-8 sm:block">
        {String(pct).padStart(3, "0")}%
        <span className="ml-3 inline-block h-px w-16 bg-white/30 align-middle">
          <span className="block h-px bg-white" style={{ width: `${pct}%` }} />
        </span>
      </div>

      {/* full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[160] flex flex-col bg-[#ff4d1c] text-[#111]"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(100% 0 0 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            data-lenis-prevent
          >
            <div className="flex items-center justify-between px-4 py-4 sm:px-8 sm:py-6">
              <span className="font-anton text-2xl uppercase sm:text-3xl">Udbhav/27</span>
              <button onClick={() => setOpen(false)} className="text-xs font-bold uppercase tracking-[0.25em]" data-c="Close">
                Close ✕
              </button>
            </div>
            <ul className="flex flex-1 flex-col justify-center px-4 sm:px-8">
              {links.map((l, i) => (
                <li key={l.label} className="overflow-hidden border-b border-[#111]/20">
                  <motion.a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex items-baseline justify-between py-2 font-anton text-[13vw] uppercase leading-none sm:text-[9vw] lg:text-8xl"
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-4">{l.label}</span>
                    <span className="font-editorial text-xl normal-case italic sm:text-3xl">0{i + 1}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs font-semibold uppercase tracking-[0.2em] sm:px-8">
              <span>{fest.dates}</span>
              <a href="/" className="underline underline-offset-4">← KBN College</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

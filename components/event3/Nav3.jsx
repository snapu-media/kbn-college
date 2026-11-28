"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Ticket, X } from "lucide-react";
import { fest } from "../event/data";

const LINKS = [
  { href: "#vibe", label: "Vibe", c: "#c6ff00" },
  { href: "#wheel", label: "Tracks", c: "#ff3d9a" },
  { href: "#lineup", label: "Lineup", c: "#2de2e6" },
  { href: "#hosts", label: "Hosts", c: "#ff8a00" },
];

export default function Nav3({ ready }) {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 200 && y > last.current);
      last.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: ready && !hidden ? 0 : -100 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-[90] flex justify-center px-3 pt-3"
      >
        <div className="flex w-full max-w-5xl items-center justify-between gap-3 rounded-full border border-white/10 bg-[#1e0645]/85 py-2 pl-4 pr-2 text-white shadow-[0_15px_40px_-15px_rgba(0,0,0,.6)]">
          <a href="#top" className="text-xl font-extrabold tracking-[-0.04em]" aria-label="UDBHAV 2027 home">
            udbhav<span className="text-[#c6ff00]">.</span><span className="text-[#ff3d9a]">27</span>
          </a>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Sections">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="group relative rounded-full px-4 py-2 text-sm font-bold">
                <span className="absolute inset-0 scale-50 rounded-full opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100" style={{ background: l.c }} />
                <span className="relative transition-colors group-hover:text-[#12002b]">{l.label}</span>
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href={fest.register} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-[#c6ff00] px-4 py-2 text-sm font-extrabold text-[#12002b] transition hover:rotate-[-3deg] hover:scale-105">
              <Ticket className="h-4 w-4" /> <span className="hidden sm:inline">Get pass</span><span className="sm:hidden">Pass</span>
            </a>
            <button onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 md:hidden" aria-label="Open menu">
              <span className="flex flex-col gap-1">
                <span className="h-0.5 w-5 rounded bg-white" /><span className="h-0.5 w-3 self-end rounded bg-[#ff3d9a]" />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[95] flex flex-col overflow-hidden bg-[#12002b] px-6 pb-8 pt-6 text-white md:hidden"
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xl font-extrabold tracking-[-0.04em]">udbhav<span className="text-[#c6ff00]">.</span><span className="text-[#ff3d9a]">27</span></span>
              <button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full bg-white/10" aria-label="Close menu"><X className="h-5 w-5" /></button>
            </div>
            <div className="mt-12 flex flex-1 flex-col gap-2">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 40, rotate: i % 2 ? 4 : -4 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.2 + i * 0.07 }}
                  className="self-start rounded-full px-5 py-1 text-6xl font-extrabold tracking-[-0.05em] text-[#12002b]"
                  style={{ background: l.c }}
                >
                  {l.label}
                </motion.a>
              ))}
            </div>
            <a href={fest.register} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-[#c6ff00] py-4 text-lg font-extrabold text-[#12002b]">
              <Ticket className="h-5 w-5" /> Grab your pass
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

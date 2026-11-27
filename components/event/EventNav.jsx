"use client";
import { useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { ArrowLeft, Ticket, Menu, X } from "lucide-react";
import { fest } from "./data";

const links = [
  { label: "Tracks", href: "#tracks" },
  { label: "Events", href: "#lineup" },
  { label: "Register", href: "#register" },
];

export default function EventNav({ ready }) {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 30));

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : { y: -90, opacity: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-3 z-[60] px-3 sm:px-4"
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border px-2 py-2 transition-all duration-500 sm:px-3 ${
          solid ? "border-white/10 bg-[#0b0714]/70 shadow-[0_10px_40px_rgba(0,0,0,.5)] backdrop-blur-xl" : "border-transparent"
        }`}
      >
        <div className="flex items-center gap-2">
          <a href="/" aria-label="Back to KBN College" className="hidden h-10 w-10 sm:grid place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-[#ffb020] hover:text-[#ffb020]">
            <ArrowLeft className="h-4 w-4" />
          </a>
          <a href="#top" className="flex items-center gap-2 pr-2">
            <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-white p-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={fest.kbnLogo} alt="KBN College" className="h-full w-full object-contain" />
            </span>
            <span className="font-anton text-lg uppercase tracking-wide text-white sm:text-xl">
              Udbhav<span className="text-[#ff2e88]">’27</span>
            </span>
          </a>
        </div>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="group relative rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-white/75 transition hover:text-white">
                {l.label}
                <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-[#ff2e88] transition-transform group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={fest.register} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#ff2e88] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,46,136,.5)] transition hover:bg-[#ff4d9b]">
            <Ticket className="h-4 w-4" /> <span className="hidden sm:inline">Get your pass</span><span className="sm:hidden">Register</span>
          </a>
          <button onClick={() => setOpen(!open)} aria-label="Menu" className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white md:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-[#0b0714]/90 p-2 backdrop-blur-xl md:hidden"
          >
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-5 py-4 font-anton text-2xl uppercase text-white hover:bg-white/5">
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

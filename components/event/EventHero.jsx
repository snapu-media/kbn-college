"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Ticket, ChevronDown, MousePointer2 } from "lucide-react";
import { fest, tracks, totalEvents } from "./data";
import { Countdown } from "./fx";
import { Magnetic } from "../Effects";
import ParticleTitle from "./ParticleTitle";

const ease = [0.22, 1, 0.36, 1];
const rise = (on, d = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: on ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
  transition: { duration: 0.9, delay: d, ease },
});

/*
  props
   phase   : "intro" | "opening" | "done"
   formed  : particles have settled into the word
   skip    : user tapped to skip the intro
*/
export default function EventHero({ phase, formed, skip, playIntro, onFormed }) {
  const titleRef = useRef(null);
  const ready = phase !== "intro";
  const onTop = phase !== "done"; // particles + date line sit above the intro backdrop until it has opened

  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#07040d] px-4 pb-16 pt-28 text-white">
      {/* ---------- ambient background (static gradients, transform-only drift) ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* soft glows: radial gradients instead of CSS blur (much cheaper to paint) */}
        <div className="absolute left-[2%] top-[8%] h-[60vmax] w-[60vmax] animate-blob rounded-full will-change-transform [background:radial-gradient(circle,rgba(255,61,139,.22),transparent_62%)]" />
        <div className="absolute right-[-6%] top-[-4%] h-[52vmax] w-[52vmax] animate-blob rounded-full will-change-transform [animation-delay:-6s] [background:radial-gradient(circle,rgba(139,92,246,.24),transparent_62%)]" />
        <div className="absolute bottom-[-22%] left-[28%] h-[54vmax] w-[54vmax] animate-blob rounded-full will-change-transform [animation-delay:-12s] [background:radial-gradient(circle,rgba(255,190,61,.13),transparent_62%)]" />
        <div className="absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(255,255,255,.14)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,#07040d_90%)]" />
      </div>

      {/* ---------- particle title canvas ---------- */}
      <ParticleTitle
        text={fest.name}
        placeholderRef={titleRef}
        playIntro={playIntro}
        skip={skip}
        onFormed={onFormed}
        className={onTop ? "z-[125]" : "z-[1]"}
      />

      {/* ---------- content (no transformed wrappers around the title, so z-index layering works) ---------- */}
      <div className={`relative ${onTop ? "" : "z-10"} flex w-full max-w-7xl flex-col items-center text-center`}>
        <motion.div {...rise(ready, 0.25)} className="flex flex-wrap items-center justify-center gap-2">
          <span className="rounded-full border border-[#ff3d8b]/40 bg-[#ff3d8b]/10 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#ff9cc4] sm:text-[11px]">
            {fest.scene}
          </span>
          <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70 sm:text-[11px]">
            {fest.level}
          </span>
        </motion.div>

        {/* title: real text for SEO/screen readers, painted by the canvas */}
        <div className="relative mt-4 sm:mt-6">
          <h1
            ref={titleRef}
            className="select-none font-anton text-[21vw] uppercase leading-[0.9] tracking-[0.01em] text-transparent sm:text-[17vw] lg:text-[14.5rem]"
          >
            {fest.name}
          </h1>
          <motion.span
            initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
            animate={ready ? { opacity: 1, scale: 1, rotate: 8 } : {}}
            transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.5 }}
            className="absolute -right-1 top-[6%] rounded-lg bg-[#ffbe3d] px-2 py-0.5 font-anton text-base text-[#07040d] shadow-[0_8px_30px_rgba(255,190,61,.45)] sm:-right-4 sm:text-2xl lg:text-3xl"
          >
            {fest.year}
          </motion.span>
        </div>

        {/* date line — draws in as soon as the word forms (above the intro backdrop) */}
        <div className={`relative ${onTop ? "z-[126]" : ""} mt-3 flex w-full max-w-3xl items-center gap-3 sm:gap-5`}>
          <motion.span
            className="h-px flex-1 origin-right bg-linear-to-l from-white/60 to-transparent"
            initial={{ scaleX: 0 }}
            animate={formed ? { scaleX: 1 } : {}}
            transition={{ duration: 0.9, ease }}
          />
          <span className="overflow-hidden">
            <motion.span
              className="block whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.32em] text-white/85 sm:text-sm"
              initial={{ y: "110%" }}
              animate={formed ? { y: "0%" } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease }}
            >
              07 — 08 Jan 2027 <span className="text-[#ff3d8b]">✦</span> Vijayawada
            </motion.span>
          </span>
          <motion.span
            className="h-px flex-1 origin-left bg-linear-to-r from-white/60 to-transparent"
            initial={{ scaleX: 0 }}
            animate={formed ? { scaleX: 1 } : {}}
            transition={{ duration: 0.9, ease }}
          />
        </div>

        <motion.p {...rise(ready, 0.35)} className="mt-7 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
          <span className="font-semibold text-white">UDBHAV means {fest.meaning}.</span> Two days, {tracks.length} tracks and {totalEvents} events —
          code, commerce, science, robotics, quizzing and the stage — at KBN College&apos;s national level student fest.
        </motion.p>

        <motion.div {...rise(ready, 0.45)} className="mt-8">
          <Countdown to={fest.start} />
        </motion.div>

        <motion.div {...rise(ready, 0.55)} className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Magnetic>
            <a
              href={fest.register}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-[#ff3d8b] to-[#d946ef] px-7 py-3.5 font-semibold text-white shadow-[0_10px_40px_-8px_rgba(255,61,139,.7)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,.45),transparent)] transition-transform duration-700 group-hover:translate-x-full" />
              <Ticket className="relative h-4 w-4" />
              <span className="relative">Register now</span>
              <ArrowUpRight className="relative h-4 w-4 transition group-hover:rotate-45" />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#tracks"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 font-semibold text-white backdrop-blur-md transition hover:border-[#ffbe3d] hover:text-[#ffbe3d]"
            >
              Explore events
            </a>
          </Magnetic>
        </motion.div>

        <motion.p
          {...rise(ready, 0.9)}
          className="mt-8 hidden items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-white/40 md:flex"
        >
          <MousePointer2 className="h-3.5 w-3.5" /> Move through the letters
        </motion.p>
      </div>

      <motion.a
        href="#tracks"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1, y: [0, 8, 0] } : { opacity: 0 }}
        transition={{ opacity: { delay: 1.2 }, y: { duration: 1.8, repeat: Infinity } }}
        className="absolute bottom-5 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white/70"
        aria-label="Scroll to events"
      >
        <ChevronDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}

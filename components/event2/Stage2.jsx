"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { fest, tracks, totalEvents } from "../event/data";

/* =====================================================================
   PICK YOUR STAGE
   Desktop (lg+): 8 vertical track "doors" side by side. Hover / click one
   and it swings wide open (the others fold into slim spines) to reveal
   its numbered events, each a link to register.
   Mobile / tablet: a stacked colour accordion with the same content.
   ===================================================================== */
const ease = [0.22, 1, 0.36, 1];

function HeadingLine({ children, delay = 0 }) {
  return (
    <span className="block overflow-hidden pb-[0.04em]">
      <motion.span
        className="block origin-bottom-left"
        variants={{ hide: { y: "110%", rotate: 4 }, show: { y: "0%", rotate: 0 } }}
        transition={{ duration: 0.9, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function EventRow({ e, k, code, light = true }) {
  return (
    <motion.a
      href={fest.register}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, ease, delay: 0.18 + k * 0.06 }}
      className={`group/row flex items-center gap-4 border-t py-3 transition-[padding] duration-300 hover:pl-2 ${light ? "border-white/25" : "border-[#111]/15"}`}
      data-c="Register"
      aria-label={`Register for ${e} (${code})`}
    >
      <span className="w-7 shrink-0 font-anton text-sm opacity-60">{String(k + 1).padStart(2, "0")}</span>
      <span className="flex-1 font-anton text-xl uppercase leading-tight sm:text-2xl xl:text-[1.7rem]">{e}</span>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-current/40 transition duration-300 group-hover/row:rotate-45 group-hover/row:bg-white group-hover/row:text-[#111]">
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </motion.a>
  );
}

function Door({ t, i, active, onOpen }) {
  return (
    <motion.div
      variants={{ hide: { y: 140, opacity: 0 }, show: { y: 0, opacity: 1 } }}
      transition={{ duration: 0.8, ease }}
      onMouseEnter={onOpen}
      onClick={onOpen}
      className="relative h-full min-w-0 cursor-pointer overflow-hidden rounded-[26px] text-white transition-[flex-grow] duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
      style={{ flexGrow: active ? 8 : 1, flexBasis: 0, background: `linear-gradient(160deg, ${t.from}, ${t.to})` }}
      data-c={active ? "Pick" : "Open"}
    >
      {/* texture */}
      <div className="pointer-events-none absolute inset-0 opacity-25 [background:repeating-linear-gradient(115deg,transparent_0_22px,rgba(255,255,255,.3)_22px_23px)]" />
      <span className="pointer-events-none absolute -bottom-10 -right-6 font-anton text-[16rem] leading-none text-white/15">{t.glyph}</span>

      {/* closed spine */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-between py-6"
        animate={{ opacity: active ? 0 : 1 }}
        transition={{ duration: 0.25 }}
      >
        <span className="font-anton text-lg">{String(i + 1).padStart(2, "0")}</span>
        <span className="whitespace-nowrap font-anton text-3xl uppercase tracking-wide [writing-mode:vertical-rl] rotate-180 xl:text-4xl">{t.code}</span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-white/20 text-xs font-bold">{t.events.length}</span>
      </motion.div>

      {/* open content (fixed width so text never reflows while the door swings) */}
      <AnimatePresence>
        {active && (
          <motion.div
            key="open"
            className="absolute inset-y-0 left-0 flex w-[min(560px,100%)] min-w-[400px] flex-col p-7 xl:p-9"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          >
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.25em] text-white/85">
              <span>Track {String(i + 1).padStart(2, "0")} / {String(tracks.length).padStart(2, "0")}</span>
              <span className="rounded-full bg-white/20 px-3 py-1">{t.events.length} {t.events.length === 1 ? "event" : "events"}</span>
            </div>
            <motion.p
              className="mt-6 font-anton text-6xl uppercase leading-[0.88] xl:text-7xl"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease, delay: 0.1 }}
            >
              {t.code}
            </motion.p>
            <motion.p
              className="mt-2 font-editorial text-xl italic text-white/90"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease, delay: 0.15 }}
            >
              {t.dept}
            </motion.p>
            <motion.div
              className="flex flex-1 items-center"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.2 }}
            >
              <span className="font-anton text-[8rem] leading-none text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,.55)] xl:text-[10rem]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="ml-4 max-w-[12rem] font-editorial text-lg italic leading-snug text-white/85">{t.title}</span>
            </motion.div>
            <div>
              {t.events.map((e, k) => (
                <EventRow key={e} e={e} k={k} code={t.code} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function Fold({ t, i, open, onToggle }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: i % 2 ? 60 : -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease }}
      className="relative overflow-hidden rounded-[22px] text-white"
      style={{ background: `linear-gradient(150deg, ${t.from}, ${t.to})` }}
    >
      <span className="pointer-events-none absolute -right-3 -top-6 font-anton text-[8rem] leading-none text-white/15">{t.glyph}</span>
      <button onClick={onToggle} className="relative flex w-full items-center gap-3 px-4 py-4 text-left sm:px-6 sm:py-5" aria-expanded={open}>
        <span className="font-anton text-sm opacity-70">{String(i + 1).padStart(2, "0")}</span>
        <span className="min-w-0 flex-1">
          <span className="block font-anton text-3xl uppercase leading-none sm:text-4xl">{t.code}</span>
          <span className="mt-1 block truncate text-[11px] font-semibold uppercase tracking-[0.15em] text-white/80">{t.dept}</span>
        </span>
        <span className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-bold">{t.events.length}</span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#111]">
          <Plus className="h-4 w-4" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.45, ease }}
            className="relative overflow-hidden"
          >
            <div className="px-4 pb-3 sm:px-6">
              {t.events.map((e, k) => (
                <EventRow key={e} e={e} k={k} code={t.code} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function EventStage() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(0);

  return (
    <section id="events" className="relative bg-[#f2ede4] px-4 py-20 text-[#111] sm:px-8 sm:py-28">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#111]/50">( 03 ) — The events</p>
          <motion.h2
            initial="hide"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="mt-3 font-anton text-[16vw] uppercase leading-[0.86] sm:text-[11vw] lg:text-[7.5vw]"
          >
            <HeadingLine>Pick your</HeadingLine>
            <HeadingLine delay={0.1}><span className="font-editorial normal-case italic text-[#ff4d1c]">stage.</span></HeadingLine>
          </motion.h2>
        </div>
        <div className="flex items-end gap-6">
          <div className="text-right">
            <p className="font-anton text-6xl leading-none sm:text-7xl">{totalEvents}</p>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#111]/50">events</p>
          </div>
          <div className="text-right">
            <p className="font-anton text-6xl leading-none sm:text-7xl">{String(tracks.length).padStart(2, "0")}</p>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#111]/50">tracks</p>
          </div>
          <p className="hidden max-w-[11rem] pb-1 text-sm text-[#111]/60 lg:block">Hover a track to open it. Click an event to register.</p>
        </div>
      </div>
      <p className="mt-4 text-sm text-[#111]/60 lg:hidden">Tap a track to see its events, then tap an event to register.</p>

      {/* desktop doors */}
      <motion.div
        className="mt-12 hidden h-[78vh] max-h-[760px] min-h-[560px] gap-2 lg:flex"
        initial="hide"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        transition={{ staggerChildren: 0.06 }}
      >
        {tracks.map((t, i) => (
          <Door key={t.code} t={t} i={i} active={active === i} onOpen={() => setActive(i)} />
        ))}
      </motion.div>

      {/* mobile / tablet accordion */}
      <div className="mt-8 flex flex-col gap-2 lg:hidden">
        {tracks.map((t, i) => (
          <Fold key={t.code} t={t} i={i} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
        ))}
      </div>
    </section>
  );
}

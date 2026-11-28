"use client";
import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Move } from "lucide-react";
import Icon from "@/components/Icon";
import { clubs, cells, awards, notices, quickLinks } from "@/lib/data";
import { Kicker, Rise, SplitFlap, useFine, ease } from "./fx";

/* ================= LIFE — club lanyard passes ================= */
const BANDS = ["#0a2a66", "#2f7bff", "#1747c9", "#061a44"];

function Pass({ c, i, fine }) {
  const x = useMotionValue(0);
  const swing = useTransform(x, [-220, 220], [22, -22]);
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 18 });
  const sry = useSpring(ry, { stiffness: 200, damping: 18 });
  const band = BANDS[i % BANDS.length];
  const onMove = (e) => {
    if (!fine) return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 22);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 16);
  };
  return (
    <motion.div
      variants={{ hide: { y: "-115%", rotate: i % 2 ? 14 : -14 }, show: { y: "0%", rotate: 0 } }}
      transition={{ type: "spring", stiffness: 90, damping: 8, mass: 1.1, delay: (i % 5) * 0.12 }}
      className="relative flex origin-top justify-center"
    >
      <motion.div
        drag={fine ? "x" : false} dragSnapToOrigin dragElastic={0.35}
        dragTransition={{ bounceStiffness: 180, bounceDamping: 6 }}
        style={{ x, rotate: swing }}
        className="relative flex origin-top cursor-grab touch-pan-y flex-col items-center active:cursor-grabbing"
        data-c="Drag"
      >
        <div className="flex h-20 w-8 justify-center overflow-hidden bg-[#0a2a66] sm:h-32" style={{ height: fine ? 80 + (i % 3) * 36 : undefined }}>
          <span className="whitespace-nowrap py-2 font-anton text-[10px] uppercase tracking-[0.3em] text-[#8cc8ff] [writing-mode:vertical-rl]">KBN ✦ Campus life ✦ KBN ✦ Campus life</span>
        </div>
        <div className="-mt-1 h-5 w-11 rounded-b-xl rounded-t-sm border-4 border-[#bfd2ea] bg-[#e4eefb]" />
        <div className="[perspective:900px]" onPointerMove={onMove} onPointerLeave={() => { rx.set(0); ry.set(0); }}>
          <motion.div style={{ rotateX: srx, rotateY: sry }} className="relative -mt-1 w-[220px] overflow-hidden rounded-[20px] bg-white text-[#0a2a66] shadow-[0_30px_60px_-20px_rgba(3,11,31,.55)] sm:w-[240px]">
            <div className="mx-auto mt-3 h-2 w-12 rounded-full bg-[#0a2a66]/15" />
            <div className="mt-3 flex items-center justify-between px-4 py-2 text-[9px] font-bold uppercase tracking-[0.25em] text-white" style={{ background: band }}>
              <span>Member</span><span>Club · {String(i + 1).padStart(2, "0")}</span>
            </div>
            <div className="p-4">
              <div className="grid h-16 w-16 place-items-center rounded-2xl text-white" style={{ background: band }}>
                <Icon name={c.icon} className="h-7 w-7" />
              </div>
              <p className="mt-4 font-anton text-[1.6rem] uppercase leading-[0.95]">{c.name}</p>
              <div className="mt-4 flex items-end justify-between border-t border-dashed border-[#0a2a66]/25 pt-3">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#0a2a66]/50">Since</p>
                  <p className="text-xs font-bold">KBN · 1965</p>
                </div>
                <div className="h-8 w-20 [background:repeating-linear-gradient(90deg,#0a2a66_0_2px,transparent_2px_4px,#0a2a66_4px_5px,transparent_5px_8px)]" />
              </div>
            </div>
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_35%,rgba(255,255,255,.5)_48%,transparent_60%)]" />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Life() {
  const fine = useFine();
  return (
    <section id="life" className="relative overflow-hidden bg-[#8cc8ff] text-[#0a2a66]">
      <div className="absolute inset-x-0 top-0 h-3 bg-[#0a2a66]" />
      <div className="mx-auto max-w-7xl px-4 pt-20 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker n="08">Life at KBN</Kicker>
            <Rise lines={["Clubs that", <span key="s">run the <span className="font-editorial normal-case italic">show</span></span>]} className="mt-3 font-anton text-[14vw] uppercase leading-[0.86] sm:text-8xl" />
          </div>
          <p className="flex items-center gap-2 text-sm text-[#0a2a66]/75"><Move className="h-4 w-4" />{fine ? "Grab a pass and fling it." : "Swipe through the passes."}</p>
        </div>
      </div>
      <motion.div initial="hide" whileInView="show" viewport={{ once: true, amount: 0.1 }}
        className="mt-6 flex snap-x snap-mandatory items-start gap-5 overflow-x-auto px-6 pb-14 [scrollbar-width:none] sm:px-10 [&::-webkit-scrollbar]:hidden">
        {clubs.map((c, i) => (
          <div key={c.name} className="shrink-0 snap-center"><Pass c={c} i={i} fine={fine} /></div>
        ))}
      </motion.div>

      <div className="-rotate-2 scale-105 overflow-hidden bg-[#0a2a66] py-4 text-white">
        <div className="flex w-max animate-marquee" style={{ "--duration": "45s" }}>
          {[...cells, ...cells].map((c, i) => (
            <span key={i} className="mx-5 flex items-center gap-5 whitespace-nowrap font-anton text-2xl uppercase sm:text-4xl">
              {c} <span className="text-[#8cc8ff]">✦</span>
            </span>
          ))}
        </div>
      </div>
      <div className="h-14" />
    </section>
  );
}

/* ================= AWARDS — flip cards ================= */
function Flip({ a, i }) {
  const [on, setOn] = useState(false);
  return (
    <motion.div initial={{ opacity: 0, y: 80, rotate: i % 2 ? 4 : -4 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.9, ease, delay: i * 0.08 }}
      className="h-[300px] [perspective:1100px]" onMouseEnter={() => setOn(true)} onMouseLeave={() => setOn(false)} onClick={() => setOn((v) => !v)} data-c="Flip">
      <motion.div animate={{ rotateY: on ? 180 : 0 }} transition={{ type: "spring", stiffness: 120, damping: 16 }} className="relative h-full w-full [transform-style:preserve-3d]">
        <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[26px] bg-[#0a2a66] p-6 text-white [backface-visibility:hidden]">
          <div className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(47,123,255,.6),transparent_70%)]" />
          <div className="flex items-center justify-between">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#2f7bff]"><Icon name={a.icon} className="h-5 w-5" /></span>
            <span className="rounded-full border border-white/25 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em]">{a.meta}</span>
          </div>
          <div>
            <p className="font-anton text-4xl uppercase leading-[0.92]">{a.title}</p>
            <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#8cc8ff]">Tap / hover to flip ↻</p>
          </div>
        </div>
        <div className="absolute inset-0 flex flex-col justify-between rounded-[26px] bg-white p-6 text-[#0a2a66] [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <span className="font-anton text-6xl text-[#2f7bff]">0{i + 1}</span>
          <p className="font-editorial text-2xl italic leading-snug">{a.text}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Awards() {
  return (
    <section id="achievements" className="relative bg-[#f5f9ff] px-4 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Kicker n="09">Honours</Kicker>
        <Rise lines={["Hall of", <span key="f" className="font-editorial normal-case italic text-[#2f7bff]">fame</span>]} className="mt-3 font-anton text-[17vw] uppercase leading-[0.86] text-[#0a2a66] sm:text-8xl lg:text-9xl" />
        <div className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-4">
          {awards.map((a, i) => <Flip key={a.title} a={a} i={i} />)}
        </div>
      </div>
    </section>
  );
}

/* ================= NOTICES — departure board ================= */
function Row({ n, i }) {
  const [go, setGo] = useState(false);
  return (
    <motion.a href={n.href} target="_blank" rel="noopener noreferrer" onViewportEnter={() => setGo(true)} viewport={{ once: true, amount: 0.6 }}
      initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease, delay: i * 0.06 }}
      className="group grid grid-cols-[minmax(0,auto)_minmax(0,1fr)_auto] items-center gap-3 border-b border-white/10 py-4 transition-colors hover:bg-white/[0.04] sm:grid-cols-[110px_minmax(0,1fr)_150px_auto] sm:gap-6 sm:px-3" data-c="Open">
      <SplitFlap text={n.date.toUpperCase().padEnd(4, " ")} start={go} className="text-sm sm:text-lg" />
      <span className="truncate text-sm font-semibold text-white sm:text-lg">{n.title}</span>
      <span className="hidden text-[11px] font-bold uppercase tracking-[0.25em] text-[#8cc8ff] sm:block">{n.tag}</span>
      <ArrowUpRight className="h-5 w-5 text-white/50 transition group-hover:rotate-45 group-hover:text-[#8cc8ff]" />
    </motion.a>
  );
}

export function Notices() {
  return (
    <section id="news" className="relative overflow-hidden bg-[#030b1f] px-4 py-24 text-white sm:px-10 sm:py-32">
      <div className="pointer-events-none absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(47,123,255,.22),transparent_70%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <Kicker n="10" light>Notice board</Kicker>
          <Rise lines={["Now", <span key="b">on the <span className="font-editorial normal-case italic text-[#8cc8ff]">board</span></span>]} className="mt-3 font-anton text-[15vw] uppercase leading-[0.86] sm:text-8xl" />
          <div className="mt-10 rounded-[24px] border border-white/10 bg-white/[0.03] p-3 sm:p-5">
            <div className="hidden grid-cols-[110px_minmax(0,1fr)_150px_auto] gap-6 border-b border-white/10 px-3 pb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 sm:grid">
              <span>When</span><span>Notice</span><span>Type</span><span />
            </div>
            {notices.map((n, i) => <Row key={n.title} n={n} i={i} />)}
          </div>
        </div>
        <div className="min-w-0 lg:pt-24">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/45">Quick links</p>
          <div className="mt-4 space-y-3">
            {quickLinks.map((q, i) => (
              <motion.a key={q.label} href={q.href} target="_blank" rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease, delay: i * 0.07 }}
                className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 p-4" data-c="Go">
                <span className="absolute inset-0 origin-left scale-x-0 bg-[#2f7bff] transition-transform duration-500 group-hover:scale-x-100" />
                <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-white/10"><Icon name={q.icon} className="h-5 w-5" /></span>
                <span className="relative flex-1 font-anton text-xl uppercase tracking-wide">{q.label}</span>
                <ArrowUpRight className="relative h-5 w-5 transition group-hover:rotate-45" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

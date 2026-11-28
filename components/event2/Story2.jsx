"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { fest, tracks, totalEvents } from "../event/data";

/* =====================================================================
   STORY — pinned horizontal film strip of 5 panels. Vertical scroll
   drives the strip sideways and holds on each panel. Every panel has a
   big drifting headline + a detailed "object" (dictionary entry, tear-off
   calendar, venue map, track board, admit-one ticket) that swings in.
   ===================================================================== */

const MAPS = "https://www.google.com/maps/search/?api=1&query=KBN+College+Vijayawada";

/* ---------- panel objects ---------- */
function Dictionary() {
  return (
    <div className="relative w-full max-w-[420px] rounded-[26px] border-2 border-[#111] bg-white p-5 shadow-[10px_10px_0_#111] sm:p-7">
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-editorial text-4xl italic sm:text-5xl">udbhav</p>
        <p className="text-2xl text-[#111]/70 sm:text-3xl">उद्भव</p>
      </div>
      <p className="mt-1 text-sm text-[#111]/60">/ ʊd · bʱəʋ / &nbsp;·&nbsp; <i>noun</i> &nbsp;·&nbsp; Sanskrit</p>
      <ol className="mt-4 space-y-2.5 border-t border-[#111]/15 pt-4 text-sm leading-snug sm:text-[15px]">
        <li className="flex gap-3"><b className="font-anton text-[#ff4d1c]">1</b><span><b>Emergence</b> — the moment something comes into being.</span></li>
        <li className="flex gap-3"><b className="font-anton text-[#ff4d1c]">2</b><span>Origin; the birth of a new idea, talent or form.</span></li>
        <li className="flex gap-3"><b className="font-anton text-[#ff4d1c]">3</b><span><i>(KBN)</i> A national level student fest. <span className="whitespace-nowrap">7–8 Jan 2027.</span></span></li>
      </ol>
      <p className="mt-4 text-xs text-[#111]/50">See also: <u>spark</u>, <u>debut</u>, <u>scene 01</u>.</p>
      <span className="absolute -right-3 -top-4 rotate-12 rounded-full bg-[#ff4d1c] px-3 py-1.5 font-anton text-sm uppercase tracking-wide sm:-right-5 sm:text-base">Scene 01</span>
    </div>
  );
}

function CalPage({ day, dow, tag, rot, className = "" }) {
  return (
    <div className={`relative w-[150px] overflow-hidden rounded-2xl bg-[#f2ede4] text-[#111] shadow-[0_24px_40px_-16px_rgba(0,0,0,.45)] sm:w-[190px] ${className}`} style={{ rotate: `${rot}deg` }}>
      <div className="flex items-center justify-between bg-[#111] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#f2ede4]">
        <span>Jan 2027</span><span className="text-[#ff4d1c]">{tag}</span>
      </div>
      <div className="absolute left-0 right-0 top-[30px] flex justify-around">
        {[0, 1, 2].map((k) => <span key={k} className="h-3 w-3 -translate-y-1/2 rounded-full bg-[#ff4d1c] ring-2 ring-[#f2ede4]" />)}
      </div>
      <p className="pt-3 text-center font-anton text-[88px] leading-none sm:text-[110px]">{day}</p>
      <p className="pb-4 text-center font-editorial text-xl italic sm:text-2xl">{dow}</p>
      <div className="border-t border-dashed border-[#111]/30 px-3 py-2 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-[#111]/60">UDBHAV · KBN</div>
    </div>
  );
}
function Calendar() {
  return (
    <div className="relative flex h-[260px] w-full max-w-[420px] items-center justify-center sm:h-[330px]">
      <CalPage day="07" dow="Thursday" tag="Day 01" rot={-8} className="absolute left-[4%] top-2" />
      <CalPage day="08" dow="Friday" tag="Day 02" rot={7} className="absolute right-[4%] top-10" />
      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rotate-[-3deg] whitespace-nowrap rounded-full bg-[#111] px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#f2ede4]">
        Save both dates ✺
      </span>
    </div>
  );
}

function VenueMap() {
  return (
    <div className="relative w-full max-w-[440px] overflow-hidden rounded-[26px] border border-white/15 bg-[#1a1a1a]">
      <div className="relative h-[170px] overflow-hidden sm:h-[220px]">
        {/* stylised streets */}
        <div className="absolute inset-0 opacity-60 [background:linear-gradient(90deg,rgba(255,255,255,.07)_1px,transparent_1px)_0_0/36px_36px,linear-gradient(0deg,rgba(255,255,255,.07)_1px,transparent_1px)_0_0/36px_36px]" />
        <div className="absolute left-[-10%] top-[55%] h-5 w-[130%] -rotate-[14deg] bg-[#2a2a2a]" />
        <div className="absolute left-[38%] top-[-10%] h-[130%] w-4 rotate-[8deg] bg-[#2a2a2a]" />
        <div className="absolute left-[-10%] top-[20%] h-3 w-[130%] rotate-[6deg] bg-[#242424]" />
        <div className="absolute right-[10%] top-[10%] h-16 w-24 rounded-xl bg-[#0f9d58]/25" />
        {/* pin */}
        <div className="absolute left-[41%] top-[44%]">
          <span className="absolute -left-6 -top-6 h-12 w-12 animate-ping rounded-full bg-[#ff4d1c]/40" />
          <span className="relative grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#ff4d1c] text-[#111] shadow-lg">
            <MapPin className="h-5 w-5" />
          </span>
        </div>
        <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em]">Vijayawada · AP</span>
      </div>
      <div className="flex items-end justify-between gap-4 p-5">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f2ede4]/50">Venue</p>
          <p className="mt-1 font-anton text-xl uppercase leading-tight sm:text-2xl">Kakaraparti Bhavanarayana College</p>
          <p className="font-editorial text-base italic text-[#f2ede4]/70">Autonomous · Vijayawada, Andhra Pradesh</p>
        </div>
        <a href={MAPS} target="_blank" rel="noopener noreferrer" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#f2ede4] text-[#111] transition hover:rotate-45 hover:bg-[#ff4d1c]" aria-label="Get directions" data-c="Map">
          <ArrowUpRight className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}

function TrackBoard() {
  return (
    <div className="w-full max-w-[440px]">
      <div className="grid grid-cols-4 gap-2">
        {tracks.map((t, i) => (
          <motion.div
            key={t.code}
            initial={{ opacity: 0, scale: 0.4, rotate: i % 2 ? 12 : -12 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: "spring", stiffness: 300, damping: 18, delay: i * 0.05 }}
            className="relative flex aspect-square flex-col justify-between overflow-hidden rounded-2xl p-2 text-white sm:p-3"
            style={{ background: `linear-gradient(150deg, ${t.from}, ${t.to})` }}
          >
            <span className="text-[9px] font-bold sm:text-[10px]">{String(t.events.length).padStart(2, "0")}</span>
            <span className="truncate font-anton text-[10px] uppercase leading-none tracking-tight sm:text-sm">{t.code}</span>
          </motion.div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 divide-x divide-white/25 rounded-2xl border border-white/25 text-center">
        {[["02", "Days"], ["08", "Tracks"], [String(totalEvents), "Events"]].map(([v, l]) => (
          <div key={l} className="py-3">
            <p className="font-anton text-3xl leading-none sm:text-4xl">{v}</p>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.25em] text-white/70">{l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Ticket() {
  return (
    <div className="flex w-full max-w-[460px] -rotate-3 text-[#111] drop-shadow-[0_24px_30px_rgba(0,0,0,.25)] transition-transform duration-500 hover:rotate-0" data-c="Admit">
      <div className="relative flex w-16 shrink-0 items-center justify-center rounded-l-[22px] bg-[#ff4d1c] sm:w-20">
        <span className="whitespace-nowrap font-anton text-lg uppercase tracking-[0.2em] [writing-mode:vertical-rl] rotate-180 sm:text-xl">Admit one</span>
      </div>
      <div className="relative flex-1 rounded-r-[22px] border-l-2 border-dashed border-[#111]/40 bg-white p-4 sm:p-5">
        <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-[#f2ede4]" />
        <span className="absolute -bottom-3 -left-3 h-6 w-6 rounded-full bg-[#f2ede4]" />
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#111]/50">{fest.level}</p>
            <p className="mt-1 font-anton text-3xl uppercase leading-none sm:text-4xl">Udbhav <span className="font-editorial normal-case italic text-[#ff4d1c]">2027</span></p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={fest.qr} alt="Registration QR code" loading="lazy" className="h-16 w-16 shrink-0 rounded-lg border border-[#111]/10 bg-white object-contain p-1 sm:h-20 sm:w-20" />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#111]/15 pt-3 text-[11px] sm:text-xs">
          <div><p className="font-bold uppercase tracking-[0.15em] text-[#111]/45">Date</p><p className="font-semibold">7 & 8 Jan</p></div>
          <div><p className="font-bold uppercase tracking-[0.15em] text-[#111]/45">Venue</p><p className="font-semibold">KBN College</p></div>
          <div><p className="font-bold uppercase tracking-[0.15em] text-[#111]/45">Pass</p><p className="font-semibold">All tracks</p></div>
        </div>
        <div className="mt-3 h-7 w-full [background:repeating-linear-gradient(90deg,#111_0_2px,transparent_2px_4px,#111_4px_5px,transparent_5px_9px)]" />
      </div>
    </div>
  );
}

/* ---------- panels ---------- */
const PANELS = [
  {
    bg: "#f2ede4", fg: "#111", label: "The word",
    big: <span className="font-editorial lowercase italic">ud·bhav</span>,
    small: "Every big idea starts as a spark. UDBHAV is where it gets its first stage.",
    obj: <Dictionary />,
  },
  {
    bg: "#ff4d1c", fg: "#111", label: "The dates",
    big: <span className="font-anton">07<span className="font-editorial italic">&amp;</span>08</span>,
    small: "January 2027. Two full days, back to back, on one campus.",
    obj: <Calendar />,
  },
  {
    bg: "#111", fg: "#f2ede4", label: "The stage",
    big: <span className="font-anton">KBN<span className="font-editorial italic text-[#ff4d1c]">✺</span></span>,
    small: "The whole campus turns into a stage — labs, halls, the quad and the ramp.",
    obj: <VenueMap />,
  },
  {
    bg: "#2b59ff", fg: "#f2ede4", label: "The line-up",
    big: <span className="font-anton">{String(totalEvents)}<span className="font-editorial text-[0.42em] lowercase italic"> events</span></span>,
    small: "Code, business, molecules, machines, robots, debates, songs, dances and the ramp.",
    obj: <TrackBoard />,
  },
  {
    bg: "#f2ede4", fg: "#111", label: "The invite",
    big: <span className="font-anton">You<span className="font-editorial italic text-[#ff4d1c]">?</span></span>,
    small: "Open to students from every college. Scene 01 starts with you.",
    obj: <Ticket />,
    cta: true,
  },
];

function Panel({ p, i, n, progress }) {
  const c = i / (n - 1);
  const w = 1 / (n - 1);
  const bigX = useTransform(progress, [c - w, c, c + w], ["40%", "0%", "-40%"]);
  const objX = useTransform(progress, [c - w, c, c + w], ["70%", "0%", "-25%"]);
  const objRot = useTransform(progress, [c - w, c, c + w], [14, 0, -8]);
  const smallO = useTransform(progress, [c - w * 0.6, c - w * 0.1], [0, 1]);
  const smallY = useTransform(progress, [c - w * 0.6, c - w * 0.1], [40, 0]);

  return (
    <div className="relative flex h-full w-screen shrink-0 flex-col overflow-hidden px-5 pb-12 pt-20 sm:px-10 sm:pb-14 sm:pt-24" style={{ background: p.bg, color: p.fg }}>
      <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.3em] opacity-60 sm:text-[11px]">
        <span>( 01 ) — The story</span>
        <span>{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")} · {p.label}</span>
      </div>

      <div className="grid flex-1 content-center items-center gap-5 sm:gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
        <div className="min-w-0">
          <motion.div style={{ x: bigX }} className="whitespace-nowrap text-[23vw] uppercase leading-[0.85] will-change-transform sm:text-[17vw] lg:text-[12.5vw]">
            {p.big}
          </motion.div>
          <motion.div style={{ opacity: smallO, y: smallY }} className="mt-3 flex flex-col gap-4 sm:mt-5">
            <p className="max-w-md text-base leading-snug sm:text-xl">{p.small}</p>
            {p.cta && (
              <div className="flex flex-wrap gap-2">
                <a href={fest.register} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#ff4d1c] px-5 py-3 text-xs font-bold uppercase tracking-[0.15em] text-[#111] sm:text-sm" data-c="Go">
                  Register <ArrowUpRight className="h-4 w-4" />
                </a>
                <a href="#events" className="inline-flex items-center gap-2 rounded-full bg-[#111] px-5 py-3 text-xs font-bold uppercase tracking-[0.15em] text-[#f2ede4] sm:text-sm" data-c="Go">
                  See events <ArrowDown className="h-4 w-4" />
                </a>
              </div>
            )}
          </motion.div>
        </div>
        <motion.div style={{ x: objX, rotate: objRot }} className="flex justify-center will-change-transform lg:justify-end">
          {p.obj}
        </motion.div>
      </div>

      {/* faint frame number */}
      <span className="pointer-events-none absolute -bottom-6 right-4 font-anton text-[22vw] leading-none opacity-[0.06] sm:text-[14vw]">{String(i + 1).padStart(2, "0")}</span>
    </div>
  );
}

export function StoryStrip() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.0005 });
  const n = PANELS.length;
  const H = 0.07;
  const inp = [], out = [];
  for (let i = 0; i < n; i++) {
    const c = i / (n - 1);
    inp.push(Math.max(0, c - H), Math.min(1, c + H));
    out.push(`${-i * 100}vw`, `${-i * 100}vw`);
  }
  const x = useTransform(p, inp, out);

  return (
    <section id="story" ref={ref} className="relative" style={{ height: `${n * 110}vh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden" data-c="Scroll">
        <motion.div style={{ x }} className="flex h-full will-change-transform">
          {PANELS.map((panel, i) => (
            <Panel key={i} p={panel} i={i} n={n} progress={p} />
          ))}
        </motion.div>
        <div className="pointer-events-none absolute inset-x-5 bottom-5 flex gap-1.5 sm:inset-x-10">
          {PANELS.map((_, i) => (
            <Dot key={i} i={i} n={n} progress={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Dot({ i, n, progress }) {
  const c = i / (n - 1);
  const w = 1 / (n - 1);
  const s = useTransform(progress, [c - w, c - 0.07, c], [0, 0, 1]);
  return (
    <span className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#888]/25">
      <motion.span style={{ scaleX: i === 0 ? 1 : s }} className="block h-full origin-left bg-[#888]" />
    </span>
  );
}

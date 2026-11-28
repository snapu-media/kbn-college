"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue, useMotionValueEvent } from "framer-motion";
import { Phone, Move } from "lucide-react";
import { fest, tracks, coordinators } from "../event/data";

const ease = [0.22, 1, 0.36, 1];

/* =====================================================================
   TRACK TUNNEL — the 8 track cards hang in 3D depth. Scrolling flies the
   camera forward: each card swings in from the side, settles front and
   centre, then rushes past the camera and fades.
   ===================================================================== */
function TunnelCard({ tr, i, t, spread }) {
  const side = i % 2 ? 1 : -1;
  const GAP = 900;
  const z = useTransform(t, (v) => (v - i) * GAP);
  const x = useTransform(t, (v) => {
    const d = v - i;
    const k = d < 0 ? Math.min(-d, 2.5) : Math.min(d * 2.6, 3);
    return `calc(-50% + ${side * k * spread}vw)`;
  });
  const rotY = useTransform(t, (v) => {
    const d = v - i;
    return side * -Math.min(Math.abs(d), 1) * 38;
  });
  const rotZ = useTransform(t, (v) => side * Math.min(Math.max(i - v, 0), 1) * 6);
  const opacity = useTransform(t, (v) => {
    const d = v - i;
    if (d > 0.3) return Math.max(0, 1 - (d - 0.3) / 0.3);
    if (d < -3.2) return Math.max(0, 1 - (-d - 3.2) / 0.6);
    return 1;
  });
  const visibility = useTransform(opacity, (o) => (o < 0.01 ? "hidden" : "visible"));
  return (
    <motion.div
      className="absolute left-1/2 top-1/2 w-[min(68vw,280px)] will-change-transform sm:w-[300px] lg:w-[340px]"
      style={{ x, y: "-50%", z, rotateY: rotY, rotateZ: rotZ, opacity, visibility }}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-[28px] p-5 text-white ring-1 ring-white/20 sm:p-7" style={{ background: `linear-gradient(155deg, ${tr.from}, ${tr.to})` }}>
        <div className="absolute inset-0 opacity-20 [background:repeating-linear-gradient(115deg,transparent_0_18px,rgba(255,255,255,.35)_18px_19px)]" />
        <span className="pointer-events-none absolute -bottom-10 -right-4 font-anton text-[13rem] leading-none text-white/15">{tr.glyph}</span>
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.25em] text-white/85">
            <span>Track {String(i + 1).padStart(2, "0")}</span>
            <span>{tr.events.length} {tr.events.length === 1 ? "event" : "events"}</span>
          </div>
          <div>
            <p className="font-anton text-5xl uppercase leading-[0.9] sm:text-6xl">{tr.code}</p>
            <p className="mt-2 text-xs uppercase tracking-[0.15em] text-white/85">{tr.dept}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function TrackTunnel() {
  const ref = useRef(null);
  const n = tracks.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const raw = useTransform(scrollYProgress, [0.04, 0.96], [-0.6, n - 1]);
  const t = useSpring(raw, { stiffness: 110, damping: 26, restDelta: 0.001 });
  const [active, setActive] = useState(0);
  const [spread, setSpread] = useState(26);
  useEffect(() => {
    const f = () => setSpread(window.innerWidth < 640 ? 34 : window.innerWidth < 1024 ? 28 : 24);
    f(); window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  useMotionValueEvent(t, "change", (v) => {
    const a = Math.min(n - 1, Math.max(0, Math.round(v)));
    setActive((p) => (p === a ? p : a));
  });
  const tr = tracks[active];
  const ringScale = useTransform(t, (v) => 1 + ((v % 1) + 1) % 1 * 0.6);
  const ringOpacity = useTransform(t, (v) => 0.5 - (((v % 1) + 1) % 1) * 0.5);

  return (
    <section id="ring" ref={ref} className="relative bg-[#0c0c0c] text-[#f2ede4]" style={{ height: `${n * 85 + 80}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden" data-c="Fly">
        {/* tunnel backdrop: concentric frames that pulse toward you on each step */}
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          {[1, 0.72, 0.5, 0.34].map((s, k) => (
            <div key={k} className="absolute aspect-[4/3] w-[110vw] rounded-[40px] border border-white/[0.06]" style={{ transform: `scale(${s})` }} />
          ))}
          <motion.div style={{ scale: ringScale, opacity: ringOpacity }} className="absolute aspect-[4/3] w-[60vw] will-change-transform">
            <div className="h-full w-full rounded-[40px] border-2" style={{ borderColor: tr.from }} />
          </motion.div>
          <div className="absolute h-[70vmin] w-[70vmin] rounded-full transition-[background] duration-700" style={{ background: `radial-gradient(circle, ${tr.from}40, transparent 65%)` }} />
        </div>

        {/* 3D stage */}
        <div className="absolute inset-0 [perspective:1000px] [perspective-origin:50%_45%]">
          <div className="absolute inset-0 [transform-style:preserve-3d]">
            {tracks.map((x, i) => (
              <TunnelCard key={x.code} tr={x} i={i} t={t} spread={spread} />
            ))}
          </div>
        </div>

        {/* HUD */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between px-5 pt-24 sm:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#f2ede4]/50">( 02 ) — The tracks</p>
          <p className="font-anton text-3xl tabular-nums sm:text-5xl">
            {String(active + 1).padStart(2, "0")}<span className="text-[#f2ede4]/25">/{String(n).padStart(2, "0")}</span>
          </p>
        </div>
        <div className="absolute inset-x-0 bottom-0 px-5 pb-8 sm:px-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={tr.code}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease }}
              className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between"
            >
              <p className="font-editorial text-2xl italic sm:text-4xl" style={{ color: tr.from }}>{tr.title}</p>
              <div className="flex flex-wrap gap-2 lg:max-w-[55%] lg:justify-end">
                {tr.events.map((e) => (
                  <span key={e} className="rounded-full border border-[#f2ede4]/20 bg-white/5 px-3 py-1.5 text-xs font-semibold sm:text-sm">{e}</span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-5 flex gap-1.5">
            {tracks.map((x, k) => (
              <span key={x.code} className="h-1 flex-1 rounded-full transition-colors duration-500" style={{ background: k <= active ? x.from : "rgba(242,237,228,.12)" }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   CREW — hanging all-access passes on lanyards. They drop in and swing,
   you can grab and fling them (they spring back), and they tilt in 3D
   toward the cursor.
   ===================================================================== */
const initials = (name) =>
  name.replace(/^(Sri|Dr|Smt)\.?\s*/i, "").split(/[\s.]+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 3);

const BANDS = ["#111111", "#2b59ff", "#0f9d58"];

function Pass({ c, i }) {
  const x = useMotionValue(0);
  const swing = useTransform(x, [-220, 220], [22, -22]);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 18 });
  const sry = useSpring(ry, { stiffness: 200, damping: 18 });
  const band = BANDS[i % BANDS.length];
  const [fine, setFine] = useState(false);
  useEffect(() => setFine(window.matchMedia("(pointer: fine)").matches), []);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 22);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 16);
  };
  const reset = () => { rx.set(0); ry.set(0); };

  return (
    <motion.div
      variants={{ hide: { y: "-110%", rotate: i % 2 ? 14 : -14 }, show: { y: "0%", rotate: 0 } }}
      transition={{ type: "spring", stiffness: 90, damping: 7, mass: 1.1, delay: i * 0.15 }}
      className="relative flex origin-top justify-center"
    >
      <motion.div
        drag={fine ? "x" : false}
        dragSnapToOrigin
        dragElastic={0.35}
        dragTransition={{ bounceStiffness: 180, bounceDamping: 6 }}
        style={{ x, rotate: swing }}
        className="relative flex origin-top cursor-grab touch-pan-y flex-col items-center active:cursor-grabbing"
        data-c="Drag"
      >
        {/* lanyard */}
        <div className="flex h-24 w-9 justify-center overflow-hidden bg-[#111] sm:h-44">
          <span className="whitespace-nowrap py-2 font-anton text-[11px] uppercase tracking-[0.3em] text-[#ff4d1c] [writing-mode:vertical-rl]">
            Udbhav 27 ✺ Crew ✺ Udbhav 27 ✺ Crew
          </span>
        </div>
        {/* clip */}
        <div className="-mt-1 h-6 w-12 rounded-b-xl rounded-t-sm border-4 border-[#c9c4ba] bg-[#e7e2d8] shadow-inner" />
        {/* card */}
        <div className="[perspective:900px]" onPointerMove={onMove} onPointerLeave={reset}>
          <motion.div
            style={{ rotateX: srx, rotateY: sry }}
            className="relative -mt-1 w-[260px] overflow-hidden rounded-[22px] bg-[#f2ede4] text-[#111] shadow-[0_30px_60px_-20px_rgba(0,0,0,.55)] sm:w-[280px]"
          >
            <div className="mx-auto mt-3 h-2.5 w-14 rounded-full bg-[#111]/15" />
            <div className="mt-3 flex items-center justify-between px-5 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-white" style={{ background: band }}>
              <span>All access</span><span>Crew · {String(i + 1).padStart(2, "0")}</span>
            </div>
            <div className="px-5 pb-5 pt-5">
              <div className="flex items-center gap-4">
                <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl font-anton text-3xl text-white" style={{ background: band }}>
                  {initials(c.name)}
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#111]/50">Fest co-ordinator</p>
                  <p className="font-editorial text-lg italic leading-tight">{c.role}</p>
                </div>
              </div>
              <p className="mt-5 font-anton text-[1.75rem] uppercase leading-[0.95]">{c.name}</p>
              <div className="mt-5 flex items-end justify-between border-t border-dashed border-[#111]/25 pt-4">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#111]/50">Valid</p>
                  <p className="text-xs font-bold">07–08 · 01 · 2027</p>
                </div>
                <div className="h-9 w-24 [background:repeating-linear-gradient(90deg,#111_0_2px,transparent_2px_4px,#111_4px_5px,transparent_5px_8px)]" />
              </div>
            </div>
            {/* gloss */}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_35%,rgba(255,255,255,.45)_48%,transparent_60%)]" />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function CrewPasses() {
  return (
    <section id="crew" className="relative overflow-hidden bg-[#ff4d1c] text-[#111]">
      {/* rail the passes hang from */}
      <div className="absolute inset-x-0 top-0 h-3 bg-[#111]" />
      <div className="relative grid gap-10 px-4 pb-10 pt-0 lg:grid-cols-[1fr_auto] lg:gap-6 lg:px-8">
        <div className="order-2 flex flex-col justify-end pb-4 lg:order-1 lg:pt-24">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#111]/60">( 04 ) — The crew</p>
          <h2 className="mt-3 font-anton text-[15vw] uppercase leading-[0.85] sm:text-[10vw] lg:text-[6.5vw]">
            Running<br />the <span className="font-editorial normal-case italic">show</span>
          </h2>
          <p className="mt-4 flex items-center gap-2 text-sm text-[#111]/70">
            <Move className="h-4 w-4" /> <span className="hidden sm:inline">Grab a pass and fling it.</span><span className="sm:hidden">Swipe through the passes.</span>
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-[0.25em]">Questions? Call</span>
            {fest.phones.map((p) => (
              <a key={p} href={`tel:+91${p}`} className="inline-flex items-center gap-2 rounded-full bg-[#111] px-5 py-3 text-sm font-semibold text-[#f2ede4] transition hover:-translate-y-0.5" data-c="Call">
                <Phone className="h-4 w-4" /> {p}
              </a>
            ))}
          </div>
        </div>
        <motion.div
          initial="hide"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="order-1 -mx-4 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto px-6 pb-6 [scrollbar-width:none] sm:mx-0 sm:justify-center sm:overflow-visible sm:px-0 lg:order-2"
        >
          {coordinators.map((c, i) => (
            <div key={c.name} className={`shrink-0 snap-center ${i === 1 ? "sm:mt-10" : i === 2 ? "sm:mt-4" : ""}`}>
              <Pass c={c} i={i} />
            </div>
          ))}
        </motion.div>
      </div>

      {/* sponsor tape */}
      <div className="-rotate-2 scale-105 overflow-hidden bg-[#111] py-4 text-[#f2ede4]">
        <div className="flex w-max animate-marquee" style={{ "--duration": "30s" }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="mx-6 flex items-center gap-6 whitespace-nowrap font-anton text-3xl uppercase sm:text-5xl">
              Supported by <span className="font-editorial normal-case italic text-[#ff4d1c]">{fest.sponsor}</span> ✺
            </span>
          ))}
        </div>
      </div>
      <div className="h-16" />
    </section>
  );
}

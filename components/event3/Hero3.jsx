"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import { Code2, Mic, Trophy, Music, Bot, Sparkles, Camera, Ticket } from "lucide-react";
import { fest, tracks } from "../event/data";
import { burst } from "./confetti";

const LETTERS = [
  ["U", "#c6ff00"], ["D", "#ff3d9a"], ["B", "#2de2e6"], ["H", "#ff8a00"], ["A", "#9b5cff"], ["V", "#ffe14d"],
];
const SHADOW = "0 0.04em 0 #12002b, 0 0.08em 0 #ff3d9a, 0 0.12em 0 #7b2cff";

const STICKERS = [
  { label: "Hackathon", icon: Code2, bg: "#2de2e6", pos: "left-[3%] top-[22%]", depth: 30, rot: -10, mobile: true },
  { label: "Ramp walk", icon: Sparkles, bg: "#ff3d9a", pos: "right-[4%] top-[20%]", depth: 45, rot: 8, mobile: true },
  { label: "Quiz", icon: Trophy, bg: "#ffe14d", pos: "left-[10%] bottom-[30%]", depth: 55, rot: 6 },
  { label: "Robotics", icon: Bot, bg: "#c6ff00", pos: "right-[12%] bottom-[33%]", depth: 25, rot: -8 },
  { label: "Debate", icon: Mic, bg: "#ff8a00", pos: "left-[40%] top-[14%]", depth: 20, rot: 4 },
  { label: "Dance", icon: Music, bg: "#9b5cff", pos: "right-[34%] bottom-[24%]", depth: 38, rot: -5 },
  { label: "Photography", icon: Camera, bg: "#fff6e5", pos: "left-[24%] bottom-[22%]", depth: 50, rot: 10 },
];

function useCountdown() {
  const [now, setNow] = useState(null);
  useEffect(() => { setNow(Date.now()); const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  const d = now ? Math.max(0, new Date(fest.start).getTime() - now) : 0;
  return now ? [["Days", Math.floor(d / 864e5)], ["Hrs", Math.floor(d / 36e5) % 24], ["Min", Math.floor(d / 6e4) % 60], ["Sec", Math.floor(d / 1e3) % 60]] : null;
}

function Sticker({ s, mx, my, ready, i }) {
  const x = useTransform(mx, (v) => v * s.depth);
  const y = useTransform(my, (v) => v * s.depth);
  const Icon = s.icon;
  return (
    <motion.div style={{ x, y }} className={`absolute ${s.pos} ${s.mobile ? "" : "hidden md:block"} z-10`}>
      <motion.div
        initial={{ scale: 0, rotate: s.rot * 3 }}
        animate={ready ? { scale: 1, rotate: s.rot } : {}}
        transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.9 + i * 0.07 }}
        whileHover={{ scale: 1.15, rotate: 0 }}
        drag
        dragSnapToOrigin
        dragElastic={0.6}
        className="flex cursor-grab items-center gap-2 rounded-full border-[3px] border-[#12002b] px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide text-[#12002b] shadow-[4px_4px_0_#12002b] active:cursor-grabbing sm:px-4 sm:py-2 sm:text-sm"
        style={{ background: s.bg }}
        data-hover
      >
        <Icon className="h-4 w-4" /> {s.label}
      </motion.div>
    </motion.div>
  );
}

export default function Hero3({ ready }) {
  const ref = useRef(null);
  const mxRaw = useMotionValue(0), myRaw = useMotionValue(0);
  const mx = useSpring(mxRaw, { stiffness: 60, damping: 15 });
  const my = useSpring(myRaw, { stiffness: 60, damping: 15 });
  const cd = useCountdown();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    mxRaw.set((e.clientX - r.left) / r.width - 0.5);
    myRaw.set((e.clientY - r.top) / r.height - 0.5);
  };

  const words = tracks.flatMap((t) => t.events).slice(0, 14);

  return (
    <section id="top" ref={ref} onPointerMove={onMove} className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#12002b] pt-24 text-white">
      <style>{`
        @keyframes e3-spin { to { transform: translate(-50%,-50%) rotate(360deg) } }
        @keyframes e3-bob { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-0.06em) } }
        @keyframes e3-tape { from { transform: translateX(0) } to { transform: translateX(-50%) } }
      `}</style>
      {/* glows + sunburst (static gradients, one rotating layer) */}
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_15%_25%,#7b2cff55,transparent_40%),radial-gradient(circle_at_85%_70%,#ff3d9a40,transparent_45%),radial-gradient(circle_at_50%_110%,#2de2e630,transparent_50%)]" />
      <div
        className="pointer-events-none absolute left-1/2 top-[45%] h-[110vmax] w-[110vmax] rounded-full opacity-[0.07] [background:repeating-conic-gradient(#ffffff_0deg_6deg,transparent_6deg_18deg)]"
        style={{ animation: "e3-spin 80s linear infinite", transform: "translate(-50%,-50%)" }}
      />

      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_50%_45%,transparent_20%,#12002b_70%)]" />
      {/* top tags */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-2 px-4">
        {["KBN College presents", fest.level].map((t, i) => (
          <motion.span
            key={t}
            initial={{ opacity: 0, y: -20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 + i * 0.1 }}
            className={`rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] ${i ? "border border-white/25" : "bg-white text-[#12002b]"}`}
          >
            {t}
          </motion.span>
        ))}
      </div>

      {/* title */}
      <div className="relative flex flex-1 items-center justify-center px-2">
        {STICKERS.map((s, i) => <Sticker key={s.label} s={s} i={i} mx={mx} my={my} ready={ready} />)}
        <motion.div style={{ scale: titleScale, y: titleY }} className="relative text-center">
          <h1 className="flex justify-center text-[24vw] font-extrabold leading-[0.85] tracking-[-0.06em] sm:text-[19vw] lg:text-[15rem]" aria-label="UDBHAV">
            {LETTERS.map(([l, c], i) => (
              <motion.span
                key={i}
                className="inline-block cursor-default"
                initial={{ scale: 0, rotate: (i % 2 ? 1 : -1) * 40, y: 60 }}
                animate={ready ? { scale: 1, rotate: 0, y: 0 } : {}}
                transition={{ type: "spring", stiffness: 260, damping: 12, delay: 0.3 + i * 0.08 }}
                whileHover={{ scaleY: 0.8, scaleX: 1.15, transition: { type: "spring", stiffness: 600, damping: 10 } }}
                data-hover
              >
                <span className="inline-block" style={{ color: c, textShadow: SHADOW, animation: `e3-bob 2.6s ease-in-out ${i * 0.18}s infinite` }}>{l}</span>
              </motion.span>
            ))}
          </h1>
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={ready ? { opacity: 1, scale: 1 } : {}}
            transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.95 }}
            className="mt-4 flex flex-wrap items-center justify-center gap-3 sm:mt-6"
          >
            <span className="rounded-full border-[3px] border-[#c6ff00] px-5 py-1 text-3xl font-extrabold text-[#c6ff00] sm:text-5xl">2027</span>
            <span className="text-lg font-bold italic text-white/80 sm:text-2xl">Scene 01 · Emergence</span>
          </motion.div>
        </motion.div>
      </div>

      {/* info bar */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 1.15, duration: 0.6 }}
        className="relative z-20 mx-auto flex w-full max-w-5xl flex-col items-center gap-4 px-4 pb-6 sm:flex-row sm:justify-between"
      >
        <div className="flex gap-2">
          {(cd || [["Days", "--"], ["Hrs", "--"], ["Min", "--"], ["Sec", "--"]]).map(([l, v]) => (
            <div key={l} className="w-[60px] rounded-2xl bg-white/10 py-2 text-center ring-1 ring-white/15 sm:w-[70px]">
              <p className="text-2xl font-extrabold tabular-nums sm:text-3xl">{typeof v === "number" ? String(v).padStart(2, "0") : v}</p>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/60">{l}</p>
            </div>
          ))}
        </div>
        <div className="text-center text-sm font-bold sm:text-right">
          <p className="text-[#c6ff00]">{fest.dates}</p>
          <p className="text-white/70">{fest.venue}</p>
        </div>
        <a
          href={fest.register}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, { count: 40 }); }}
          className="inline-flex items-center gap-2 rounded-full bg-[#c6ff00] px-7 py-4 text-lg font-extrabold text-[#12002b] shadow-[5px_5px_0_#ff3d9a] transition hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#ff3d9a] active:translate-y-0.5 active:shadow-[2px_2px_0_#ff3d9a]"
          data-noconfetti
        >
          <Ticket className="h-5 w-5" /> Grab your pass
        </a>
      </motion.div>

      {/* crossing tapes */}
      <div className="relative z-10 h-28 sm:h-32" aria-hidden>
        {[{ bg: "#ff3d9a", rot: "-rotate-3", dir: "normal", c: "#12002b" }, { bg: "#c6ff00", rot: "rotate-2", dir: "reverse", c: "#12002b" }].map((t, k) => (
          <div key={k} className={`absolute inset-x-[-5%] top-1/2 -translate-y-1/2 overflow-hidden py-2.5 ${t.rot}`} style={{ background: t.bg }}>
            <div className="flex w-max whitespace-nowrap text-xl font-extrabold uppercase tracking-tight sm:text-2xl" style={{ color: t.c, animation: `e3-tape 30s linear infinite ${t.dir}` }}>
              {[0, 1].map((h) => (
                <span key={h} className="flex">
                  {words.map((w) => <span key={w + h} className="px-4">{w} ✦</span>)}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

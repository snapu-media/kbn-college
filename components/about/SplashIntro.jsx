"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Laptop, Cpu, Briefcase, Calculator, FlaskConical, Dna, Languages, ChartNoAxesCombined } from "lucide-react";
import { college } from "@/lib/data";
import { Mandala, Starfield, EmblemDisc, diamondBg } from "./Ornaments";

/* The eight cards that cycle through the centre (KBN streams) */
const STREAMS = [
  { name: "Computer Science", icon: Laptop, from: "#3a8fd9", to: "#1f5fae" },
  { name: "Commerce", icon: Calculator, from: "#c0504d", to: "#7d1f2a" },
  { name: "Artificial Intelligence", icon: Cpu, from: "#9b5de5", to: "#6a2fc0" },
  { name: "Data Science", icon: ChartNoAxesCombined, from: "#2bb3a3", to: "#157a74" },
  { name: "Management", icon: Briefcase, from: "#f08a3c", to: "#c2531a" },
  { name: "Chemistry", icon: FlaskConical, from: "#e0405e", to: "#a01d3d" },
  { name: "Biotechnology", icon: Dna, from: "#e655a8", to: "#b02b7c" },
  { name: "Languages", icon: Languages, from: "#47c46d", to: "#1d8a45" },
];
// where each card parks once the next card arrives (degrees around the centre)
const ORBIT = [-28, 205, 160, 228, 330, 140, 20, 252];

/* Timeline (seconds) — mirrors the reference splash */
const T = {
  shrink: 1.5,          // emblem leaves the mandala and drops to the bottom
  cards: 1.9,           // first card
  perCard: 0.42,        // gap between cards
  scatter: 5.4,         // cards turn edge-on and vanish
  merge: 6.0,           // ring expands, halves fly in
  word: 7.5,            // wordmark
  out: 9.2,             // hand over to the hero
};

function StreamCard({ s, compact = false }) {
  const I = s.icon;
  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-[10%/7%] p-[8%] text-white shadow-[0_20px_50px_rgba(0,0,0,.6)]"
      style={{ background: `linear-gradient(160deg, ${s.from}, ${s.to})` }}
    >
      <span className="pointer-events-none absolute inset-[5%] rounded-[8%/6%] border border-white/25" />
      <span className="pointer-events-none absolute -left-1/2 top-0 h-full w-1/2 -skew-x-12 bg-white/15 blur-md" />
      <span className="mt-[18%] grid aspect-square w-[52%] place-items-center rounded-full bg-white shadow-inner">
        <I className="h-1/2 w-1/2" style={{ color: s.to }} strokeWidth={1.6} />
      </span>
      {!compact && (
        <span className="mb-[6%] text-center text-[9px] font-bold uppercase leading-tight tracking-[0.18em] sm:text-[10px]">{s.name}</span>
      )}
    </div>
  );
}

export default function SplashIntro({ onDone }) {
  const [t, setT] = useState(0); // "beat" counter driving every element
  const [vp, setVp] = useState({ w: 1280, h: 800 });
  const timers = useRef([]);
  const doneRef = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    timers.current.forEach(clearTimeout);
    onDone?.();
  };

  useEffect(() => {
    const r = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    r();
    window.addEventListener("resize", r);
    // build the schedule
    const beats = [
      [T.shrink, 1],
      ...STREAMS.map((_, i) => [T.cards + i * T.perCard, 10 + i]), // 10..17 = card i in centre
      [T.cards + STREAMS.length * T.perCard, 18],                  // centre empty, all orbiting
      [T.scatter, 20],
      [T.merge, 30],
      [T.merge + 0.9, 31], // halves locked together
      [T.word, 40],
    ];
    beats.forEach(([sec, v]) => timers.current.push(setTimeout(() => setT(v), sec * 1000)));
    timers.current.push(setTimeout(finish, T.out * 1000));
    return () => { window.removeEventListener("resize", r); timers.current.forEach(clearTimeout); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* responsive geometry */
  const mobile = vp.w < 640;
  const cardW = mobile ? 112 : vp.w < 1024 ? 140 : 160;
  const cardH = cardW * 1.38;
  const rx = Math.min(vp.w * 0.36, 330);
  const ry = Math.min(vp.h * 0.2, 175);
  const centerY = -vp.h * 0.06;
  const emblemSize = mobile ? 150 : 210;
  const ringR = mobile ? 120 : 175;

  const active = t >= 10 && t <= 17 ? t - 10 : -1;
  const cardsPhase = t >= 10 && t < 30;
  const scattering = t >= 20;

  const cardAnim = (i) => {
    const placed = t >= 10 + i;          // has this card appeared yet?
    if (!placed) return { x: 0, y: centerY + 60, scale: 0.4, opacity: 0, rotateY: -40, rotateZ: 0 };
    if (scattering) {
      const a = (ORBIT[i] * Math.PI) / 180;
      return { x: Math.cos(a) * rx * 1.25, y: centerY + Math.sin(a) * ry * 1.25, scale: 0.3, opacity: 0, rotateY: 90, rotateZ: 0, transition: { duration: 0.7, ease: "easeIn" } };
    }
    if (i === active) return { x: 0, y: centerY, scale: 1, opacity: 1, rotateY: -14, rotateZ: -4 };
    const a = (ORBIT[i] * Math.PI) / 180;
    return { x: Math.cos(a) * rx, y: centerY + Math.sin(a) * ry, scale: 0.3, opacity: 1, rotateY: 18, rotateZ: (i % 2 ? 1 : -1) * 10 };
  };

  const dustMode = t < 1 ? "converge" : t >= 30 && t < 40 ? "burst" : "idle";

  return (
    <motion.div
      key="splash"
      className="fixed inset-0 z-[120] cursor-pointer overflow-hidden bg-[#050505] text-white"
      onClick={finish}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.9, ease: "easeInOut" } }}
      role="dialog"
      aria-label="KBN College intro animation. Tap anywhere to skip."
    >
      {/* vignette + diamond pattern (fades in with the wordmark) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#141414_0%,#050505_70%)]" />
      <motion.div
        className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]"
        style={diamondBg}
        initial={{ opacity: 0 }}
        animate={{ opacity: t >= 31 ? 1 : 0 }}
        transition={{ duration: 1.2 }}
      />
      <Starfield mode={dustMode} ringRadius={ringR} />

      {/* top / bottom captions */}
      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="absolute inset-x-0 top-4 text-center text-[9px] font-semibold uppercase tracking-[0.45em] text-white/70 sm:text-[10px]"
      >
        {college.society} presents
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.35, 0.9, 0.35] }}
        transition={{ duration: 2.4, repeat: Infinity }}
        className="absolute inset-x-0 bottom-4 text-center text-[9px] font-semibold uppercase tracking-[0.45em] text-white/80 sm:text-[10px]"
      >
        Tap anywhere to enter
      </motion.p>

      {/* ===== stage (everything is positioned from the screen centre) ===== */}
      <div className="absolute left-1/2 top-1/2 h-0 w-0 [perspective:1200px]">
        {/* 1 — mandala ring around the emblem */}
        <motion.div
          className="absolute"
          style={{ width: ringR * 2.15, height: ringR * 2.15, left: -ringR * 1.075, top: centerY - ringR * 1.075 }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: t < 1 ? 1 : t < 20 ? 0.18 : 0, scale: 1, rotate: 360 }}
          transition={{ opacity: { duration: 0.8 }, scale: { duration: 1 }, rotate: { duration: 60, repeat: Infinity, ease: "linear" } }}
        >
          <Mandala className="h-full w-full" />
        </motion.div>

        {/* 2 — emblem: centre → shrinks to the bottom while cards play */}
        <motion.div
          className="absolute"
          style={{ left: -emblemSize / 2, top: centerY - emblemSize / 2 }}
          initial={{ scale: 0.6, opacity: 0 }}
          animate={
            t < 1
              ? { scale: 1, opacity: 1, y: 0 }
              : t < 20
              ? { scale: 0.34, opacity: 1, y: vp.h * 0.36 }
              : { scale: 0.2, opacity: 0, y: vp.h * 0.4 }
          }
          transition={{ duration: t < 1 ? 0.9 : 0.7, ease: [0.65, 0, 0.35, 1] }}
        >
          <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}>
            <EmblemDisc src={college.logo} size={emblemSize} />
          </motion.div>
        </motion.div>

        {/* 3 — cycling stream cards */}
        {cardsPhase &&
          STREAMS.map((s, i) => (
            <motion.div
              key={s.name}
              className="absolute [transform-style:preserve-3d]"
              style={{ width: cardW, height: cardH, left: -cardW / 2, top: -cardH / 2, zIndex: i === active ? 20 : 10 }}
              initial={{ opacity: 0 }}
              animate={cardAnim(i)}
              transition={{ type: "spring", stiffness: 140, damping: 20, mass: 0.8 }}
            >
              <StreamCard s={s} />
            </motion.div>
          ))}

        {/* 3b — gold name label under the active card */}
        <div className="absolute left-1/2 w-[90vw] -translate-x-1/2 text-center" style={{ top: centerY + cardH / 2 + 22 }}>
          <AnimatePresence mode="wait">
            {active >= 0 && (
              <motion.p
                key={STREAMS[active].name}
                initial={{ opacity: 0, y: 10, letterSpacing: "0.6em" }}
                animate={{ opacity: 1, y: 0, letterSpacing: "0.32em" }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="font-display text-lg font-semibold uppercase text-[#e9c77b] sm:text-2xl"
                style={{ textShadow: "0 0 24px rgba(233,199,123,.35)" }}
              >
                {STREAMS[active].name}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* 4 — expanding light ring */}
        {t >= 30 && (
          <>
            <motion.div
              className="absolute rounded-full"
              style={{ width: ringR * 2.6, height: ringR * 2.6, left: -ringR * 1.3, top: centerY - ringR * 1.3, background: "radial-gradient(circle, rgba(233,199,123,.35), rgba(233,199,123,.08) 55%, transparent 70%)" }}
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: [0.2, 1, 1.15], opacity: [0, 1, 0.15] }}
              transition={{ duration: 1.4, times: [0, 0.55, 1] }}
            />
            <motion.div
              className="absolute rounded-full border-[3px] border-[#cdb27c]/70"
              style={{ width: ringR * 2.4, height: ringR * 2.4, left: -ringR * 1.2, top: centerY - ringR * 1.2 }}
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: [0.3, 1, 2.6], opacity: [0, 1, 0] }}
              transition={{ duration: 1.8, times: [0, 0.4, 1], ease: "easeOut" }}
            />
          </>
        )}

        {/* 5 — the two halves fly in and lock together */}
        {t >= 30 && t < 31 && (
          <>
            {[0, 1].map((side) => (
              <motion.div
                key={side}
                className="absolute"
                style={{
                  left: -emblemSize / 2,
                  top: centerY - emblemSize / 2,
                  clipPath: side === 0 ? "inset(0 50% 0 0)" : "inset(0 0 0 50%)",
                  transformStyle: "preserve-3d",
                }}
                initial={{
                  x: side === 0 ? -vp.w * 0.32 : vp.w * 0.32,
                  y: side === 0 ? -vp.h * 0.22 : vp.h * 0.26,
                  rotate: side === 0 ? -220 : 220,
                  rotateY: side === 0 ? 160 : -160,
                  scale: 0.45,
                  opacity: 0,
                }}
                animate={{ x: 0, y: 0, rotate: 0, rotateY: 0, scale: 1, opacity: 1 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                <EmblemDisc src={college.logo} size={emblemSize} />
              </motion.div>
            ))}
          </>
        )}

        {/* 5b — assembled emblem: shares layoutId with the hero, so it glides into place */}
        {t >= 31 && (
          <motion.div
            layoutId="kbn-emblem"
            className="absolute"
            style={{ left: -emblemSize / 2, top: centerY - emblemSize / 2, borderRadius: 9999 }}
            initial={{ scale: 1.08 }}
            animate={{ scale: 1, y: t >= 40 ? -30 : 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.span
              className="absolute -inset-3 rounded-full"
              initial={{ boxShadow: "0 0 0px 0px rgba(233,199,123,0.0)" }}
              animate={{ boxShadow: ["0 0 120px 40px rgba(233,199,123,.55)", "0 0 40px 6px rgba(233,199,123,.18)"] }}
              transition={{ duration: 1.1 }}
            />
            <EmblemDisc src={college.logo} size={emblemSize} />
          </motion.div>
        )}

        {/* 6 — wordmark */}
        {t >= 40 && (
          <div className="absolute left-1/2 w-[92vw] -translate-x-1/2 text-center" style={{ top: centerY + emblemSize / 2 - 4 }}>
            <div className="relative inline-block">
              <motion.h2
                initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-5xl font-semibold uppercase leading-none tracking-[0.04em] text-white sm:text-7xl"
              >
                <span className="text-[1.25em]">K</span>BN
              </motion.h2>
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 }}
                className="absolute -right-12 top-0 text-xs font-bold tracking-wider text-[#e9c77b] sm:-right-14 sm:text-sm"
              >
                ·1965
              </motion.span>
            </div>
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.6em" }}
              animate={{ opacity: 1, letterSpacing: "0.22em" }}
              transition={{ delay: 0.3, duration: 0.9 }}
              className="mt-2 text-[10px] font-medium uppercase text-white/80 sm:text-xs"
            >
              Kakaraparti Bhavanarayana College
            </motion.p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

"use client";
import { useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, animate } from "framer-motion";
import { ArrowUpRight, Check, RotateCw } from "lucide-react";
import { fest, tracks } from "../event/data";
import { burst } from "./confetti";

const N = tracks.length;
const STEP = 360 / N;
const R = 180;
const rad = (d) => ((d - 90) * Math.PI) / 180;
const pt = (d, r = R) => `${(Math.cos(rad(d)) * r).toFixed(2)},${(Math.sin(rad(d)) * r).toFixed(2)}`;

export default function Wheel3() {
  const rot = useMotionValue(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const panel = useRef(null);

  const spinTo = (target, turns = 5) => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);
    const cur = rot.get();
    const mid = target * STEP + STEP / 2;
    const jitter = (Math.random() - 0.5) * STEP * 0.5;
    const want = (((-mid + jitter - cur) % 360) + 360) % 360;
    const final = cur + turns * 360 + want;
    animate(rot, final, {
      duration: 1.2 + turns * 0.45,
      ease: [0.12, 0.75, 0.15, 1],
      onComplete: () => {
        setSpinning(false);
        setResult(target);
        requestAnimationFrame(() => {
          const r = panel.current?.getBoundingClientRect();
          if (r) burst(r.left + r.width / 2, r.top + 60, { count: 34, colors: [tracks[target].from, tracks[target].to, "#c6ff00", "#fff"] });
        });
      },
    });
  };
  const spinRandom = () => spinTo(Math.floor(Math.random() * N));
  const t = result !== null ? tracks[result] : null;

  return (
    <section id="wheel" className="relative overflow-hidden bg-[#1e0645] px-4 py-20 text-white sm:px-6 sm:py-28">
      <style>{`@keyframes e3-bulb { 50% { opacity: .25 } }`}</style>
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_30%_50%,#9b5cff40,transparent_45%)]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#c6ff00]">8 tracks · feeling lucky?</p>
          <motion.h2
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 160, damping: 14 }}
            className="mt-3 text-5xl font-extrabold leading-[0.9] tracking-[-0.05em] sm:text-7xl lg:text-8xl"
          >
            Spin the <span className="inline-block rotate-2 rounded-2xl bg-[#c6ff00] px-3 text-[#12002b]">wheel</span>
          </motion.h2>
          <p className="mx-auto mt-4 max-w-md text-white/70">Let the wheel pick your track — or tap one below to jump straight to it.</p>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
          {/* wheel */}
          <motion.div
            initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
            whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ type: "spring", stiffness: 70, damping: 14 }}
            className="relative mx-auto aspect-square w-[min(86vw,460px)]"
          >
            {/* pointer */}
            <div className="absolute left-1/2 top-[-6px] z-20 -translate-x-1/2">
              <div className="h-0 w-0 border-x-[18px] border-t-[30px] border-x-transparent border-t-[#c6ff00] drop-shadow-[0_3px_0_#12002b]" />
            </div>
            <svg viewBox="-215 -215 430 430" className="absolute inset-0 h-full w-full">
              <circle r="207" fill="#12002b" />
              <circle r="196" fill="#ff3d9a" />
              {Array.from({ length: 16 }).map((_, k) => (
                <circle
                  key={k}
                  cx={Math.cos((k / 16) * Math.PI * 2) * 196}
                  cy={Math.sin((k / 16) * Math.PI * 2) * 196}
                  r="6"
                  fill="#ffe14d"
                  style={{ animation: `e3-bulb 0.9s steps(1) ${k % 2 ? "0.45s" : "0s"} infinite` }}
                />
              ))}
            </svg>
            <motion.div style={{ rotate: rot }} className="absolute inset-[7%] will-change-transform">
              <svg viewBox="-190 -190 380 380" className="h-full w-full">
                {tracks.map((tr, i) => {
                  const a0 = i * STEP, a1 = (i + 1) * STEP;
                  return (
                    <g key={tr.code}>
                      <path d={`M0,0 L${pt(a0)} A${R},${R} 0 0 1 ${pt(a1)} Z`} fill={i % 2 ? tr.to : tr.from} stroke="#12002b" strokeWidth="3" />
                      <g transform={`rotate(${a0 + STEP / 2})`}>
                        <text y={-112} textAnchor="middle" fontSize="15" fontWeight="800" fill="#12002b" style={{ letterSpacing: "-0.02em" }}>{tr.code.toUpperCase()}</text>
                        <text y={-150} textAnchor="middle" fontSize="20" fontWeight="800" fill="#12002b" opacity="0.55">{tr.glyph}</text>
                      </g>
                    </g>
                  );
                })}
                <circle r="182" fill="none" stroke="#12002b" strokeWidth="6" />
              </svg>
            </motion.div>
            {/* hub */}
            <button
              onClick={spinRandom}
              disabled={spinning}
              className="absolute left-1/2 top-1/2 z-10 grid h-[26%] w-[26%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[5px] border-[#12002b] bg-[#c6ff00] text-lg font-extrabold uppercase text-[#12002b] shadow-[0_6px_0_#12002b] transition active:translate-y-[calc(-50%+4px)] active:shadow-[0_2px_0_#12002b] disabled:opacity-90 sm:text-2xl"
              data-noconfetti
            >
              {spinning ? <RotateCw className="h-7 w-7 animate-spin" /> : "Spin"}
            </button>
          </motion.div>

          {/* result */}
          <div ref={panel} className="min-h-[360px]">
            <AnimatePresence mode="wait">
              {t ? (
                <motion.div
                  key={t.code}
                  initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="relative overflow-hidden rounded-[30px] p-6 text-[#12002b] sm:p-8"
                  style={{ background: `linear-gradient(140deg, ${t.from}, ${t.to})` }}
                >
                  <span className="pointer-events-none absolute -bottom-8 -right-2 text-[11rem] font-extrabold leading-none text-white/20">{t.glyph}</span>
                  <p className="relative text-xs font-extrabold uppercase tracking-[0.25em]">You landed on</p>
                  <p className="relative mt-2 text-5xl font-extrabold leading-none tracking-[-0.05em] text-white sm:text-6xl">{t.code}</p>
                  <p className="relative mt-2 font-bold">{t.dept}</p>
                  <ul className="relative mt-6 space-y-2">
                    {t.events.map((e, k) => (
                      <motion.li
                        key={e}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 + k * 0.07 }}
                        className="flex items-center gap-3 rounded-2xl bg-white/85 px-4 py-3 font-extrabold"
                      >
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#12002b] text-[#c6ff00]"><Check className="h-3.5 w-3.5" /></span>
                        {e}
                      </motion.li>
                    ))}
                  </ul>
                  <div className="relative mt-6 flex flex-wrap gap-2">
                    <a href={fest.register} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#12002b] px-5 py-3 font-extrabold text-[#c6ff00]">
                      Register <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <button onClick={spinRandom} className="inline-flex items-center gap-2 rounded-full border-[3px] border-[#12002b] px-5 py-2.5 font-extrabold" data-noconfetti>
                      <RotateCw className="h-4 w-4" /> Spin again
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full min-h-[360px] flex-col items-center justify-center rounded-[30px] border-[3px] border-dashed border-white/20 p-8 text-center"
                >
                  <p className="text-6xl">{spinning ? "🎡" : "🎯"}</p>
                  <p className="mt-4 text-2xl font-extrabold tracking-tight">{spinning ? "Spinning…" : "Your track is waiting"}</p>
                  <p className="mt-2 text-white/60">{spinning ? "Fingers crossed!" : "Hit SPIN in the middle of the wheel."}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* direct picks */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {tracks.map((tr, i) => (
            <button
              key={tr.code}
              onClick={() => spinTo(i, 2)}
              disabled={spinning}
              className={`rounded-full border-2 px-4 py-2 text-sm font-extrabold transition hover:-translate-y-0.5 ${result === i ? "border-transparent text-[#12002b]" : "border-white/20 text-white hover:border-white/60"}`}
              style={result === i ? { background: tr.from } : {}}
              data-noconfetti
            >
              {tr.code}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

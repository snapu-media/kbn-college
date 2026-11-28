"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { fest } from "../event/data";
import { Scramble, SplitFlap, Grain } from "../event/fx";

/*
  "LIGHTS UP" intro — a cinematic title sequence:
   0.0s  darkness → stage spotlights flicker on
   0.4s  "KBN COLLEGE PRESENTS" decodes (text scramble)
   1.3s  U-D-B-H-A-V rise out of slits with an RGB-split glitch
   2.4s  letters fill with light (outline → neon gradient sweep)
   2.7s  split-flap board rattles to the dates
   3.9s  lens-flare streak across the title
   4.6s  title zooms through the camera while horizontal blinds open onto the page
*/
const T = { presents: 0.4, letters: 1.3, fill: 2.4, flap: 2.7, flare: 3.9, exit: 4.6, done: 6.0 };
const LETTERS = fest.name.split("");
const BLINDS = 8;

export default function LightsIntro({ onDone, onReveal }) {
  const [s, setS] = useState(0); // stage index
  const timers = useRef([]);
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    timers.current.forEach(clearTimeout);
    onDone?.();
  };
  const skip = () => {
    if (s >= 6) return;
    timers.current.forEach(clearTimeout);
    setS(6);
    timers.current = [setTimeout(finish, 1400)];
  };

  useEffect(() => {
    const at = (sec, v) => timers.current.push(setTimeout(() => setS(v), sec * 1000));
    at(T.presents, 1); at(T.letters, 2); at(T.fill, 3); at(T.flap, 4); at(T.flare, 5); at(T.exit, 6);
    timers.current.push(setTimeout(finish, T.done * 1000));
    return () => timers.current.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const exiting = s >= 6;
  useEffect(() => { if (exiting) onReveal?.(); }, [exiting, onReveal]);

  return (
    <div
      className="fixed inset-0 z-[120] cursor-pointer overflow-hidden"
      onClick={skip}
      role="dialog"
      aria-label="UDBHAV 2027 intro. Tap to skip."
    >
      {/* ---- horizontal blinds: the "screen" that opens onto the page ---- */}
      <div className="absolute inset-0 flex flex-col">
        {Array.from({ length: BLINDS }).map((_, i) => (
          <motion.div
            key={i}
            className="relative flex-1 bg-[#07040d]"
            initial={{ x: 0 }}
            animate={exiting ? { x: i % 2 ? "105%" : "-105%" } : { x: 0 }}
            transition={{ duration: 0.85, delay: exiting ? 0.25 + Math.abs(i - BLINDS / 2) * 0.05 : 0, ease: [0.76, 0, 0.24, 1] }}
          >
            {exiting && <span className={`absolute inset-y-0 ${i % 2 ? "left-0" : "right-0"} w-1 bg-[#ff2e88] shadow-[0_0_20px_#ff2e88]`} />}
          </motion.div>
        ))}
      </div>

      {/* ---- the stage (fades / zooms away on exit) ---- */}
      <motion.div
        className="absolute inset-0"
        animate={exiting ? { opacity: 0, scale: 6, filter: "blur(8px)" } : { opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.9, ease: [0.7, 0, 0.84, 0] }}
      >
        {/* spotlights */}
        {[-1, 1].map((side) => (
          <motion.div
            key={side}
            className="pointer-events-none absolute -top-[30vh] left-1/2 h-[130vh] w-[70vw] origin-top -translate-x-1/2"
            style={{
              background: `conic-gradient(from ${180 + side * 8}deg at 50% 0%, transparent 0deg, rgba(255,${side > 0 ? "46,136" : "176,32"},.35) 9deg, transparent 18deg)`,
              filter: "blur(6px)",
            }}
            initial={{ opacity: 0, rotate: side * 22 }}
            animate={{ opacity: [0, 1, 0.15, 1, 0.6, 1], rotate: [side * 22, side * 12, side * 16, side * 6] }}
            transition={{ opacity: { duration: 1.1, times: [0, 0.15, 0.25, 0.35, 0.45, 1] }, rotate: { duration: 4.5, ease: "easeInOut" } }}
          />
        ))}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#07040d_80%)]" />
        <Grain />

        <div className="relative flex h-full flex-col items-center justify-center px-4 text-center">
          {/* presents */}
          <p className="h-5 font-mono text-[10px] uppercase tracking-[0.5em] text-white/70 sm:text-xs">
            {s >= 1 && <Scramble text="KBN College presents" duration={800} />}
          </p>
          <p className="mt-2 h-5 font-mono text-[10px] uppercase tracking-[0.4em] text-[#ffb020] sm:text-xs">
            {s >= 1 && <Scramble text={`${fest.scene}`} duration={1100} />}
          </p>

          {/* the title */}
          <h1 className="relative mt-6 flex select-none font-anton text-[20vw] leading-[0.85] tracking-tight sm:text-[17vw] lg:text-[15rem]" aria-label={fest.name}>
            {LETTERS.map((ch, i) => (
              <span key={i} className="relative inline-block overflow-hidden px-[0.01em]">
                <motion.span
                  className="relative inline-block"
                  initial={{ y: "105%" }}
                  animate={s >= 2 ? { y: "0%" } : { y: "105%" }}
                  transition={{ duration: 0.75, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* RGB split layers that converge */}
                  <motion.span
                    className="absolute inset-0 text-[#22d3ee] mix-blend-screen"
                    initial={{ x: -14, opacity: 0.9 }}
                    animate={s >= 2 ? { x: [-14, 6, -3, 0], opacity: [0.9, 0.9, 0.6, 0] } : {}}
                    transition={{ duration: 0.9, delay: i * 0.09 + 0.2 }}
                  >
                    {ch}
                  </motion.span>
                  <motion.span
                    className="absolute inset-0 text-[#ff2e88] mix-blend-screen"
                    initial={{ x: 14, opacity: 0.9 }}
                    animate={s >= 2 ? { x: [14, -6, 3, 0], opacity: [0.9, 0.9, 0.6, 0] } : {}}
                    transition={{ duration: 0.9, delay: i * 0.09 + 0.2 }}
                  >
                    {ch}
                  </motion.span>
                  {/* outline → filled with light */}
                  <span
                    className="relative block bg-clip-text text-transparent transition-[background-position] duration-[1400ms] ease-out [-webkit-text-stroke:2px_rgba(255,255,255,.85)]"
                    style={{
                      backgroundImage: "linear-gradient(100deg, #ffffff 0%, #ffd27a 25%, #ff2e88 50%, transparent 50.5%, transparent 100%)",
                      backgroundSize: "260% 100%",
                      backgroundPosition: s >= 3 ? "0% 0" : "100% 0",
                      transitionDelay: `${i * 70}ms`,
                    }}
                  >
                    {ch}
                  </span>
                </motion.span>
              </span>
            ))}

            {/* lens flare streak */}
            {s >= 5 && (
              <motion.span
                className="pointer-events-none absolute left-0 top-1/2 h-[3px] w-full -translate-y-1/2 bg-[linear-gradient(90deg,transparent,#fff,transparent)] shadow-[0_0_30px_8px_rgba(255,210,122,.7)]"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: [0, 1.4, 1.6], opacity: [0, 1, 0] }}
                transition={{ duration: 0.7 }}
              />
            )}
          </h1>

          {/* year tag */}
          <motion.p
            initial={{ opacity: 0, letterSpacing: "1.4em" }}
            animate={s >= 3 ? { opacity: 1, letterSpacing: "0.6em" } : {}}
            transition={{ duration: 0.9 }}
            className="mt-2 font-mono text-xs uppercase text-white/80 sm:text-sm"
          >
            {fest.year} · {fest.level}
          </motion.p>

          {/* split-flap date board */}
          <div className="mt-8 min-h-[3rem] text-lg sm:text-2xl">
            <SplitFlap text="07 08 JAN 2027" start={s >= 4} />
          </div>
        </div>

        <motion.p
          animate={{ opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-x-0 bottom-5 text-center font-mono text-[9px] uppercase tracking-[0.45em] text-white/60 sm:text-[10px]"
        >
          Tap to skip
        </motion.p>
      </motion.div>
    </div>
  );
}

"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=<>/\\";

/* Decoding text: random glyphs resolve left → right */
export function Scramble({ text, start = true, duration = 900, className = "" }) {
  const [out, setOut] = useState(() => text.replace(/[^ ]/g, " "));
  useEffect(() => {
    if (!start) return;
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      const reveal = Math.floor(p * text.length);
      let s = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === " " || i < reveal) s += ch;
        else s += GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      setOut(s);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, start, duration]);
  return <span className={className}>{out}</span>;
}

/* One split-flap tile that rattles through glyphs then lands on `char` */
function Flap({ char, delay, flips = 9 }) {
  const [c, setC] = useState(" ");
  const [n, setN] = useState(0);
  useEffect(() => {
    let i = 0;
    let iv;
    const to = setTimeout(() => {
      iv = setInterval(() => {
        i++;
        setN(i);
        if (i >= flips) { setC(char); clearInterval(iv); }
        else setC(char === " " ? " " : GLYPHS[(Math.random() * 36) | 0]);
      }, 55);
    }, delay);
    return () => { clearTimeout(to); clearInterval(iv); };
  }, [char, delay, flips]);

  if (char === " ") return <span className="inline-block w-3 sm:w-5" />;
  return (
    <span className="relative inline-grid h-[1.55em] w-[1.1em] place-items-center overflow-hidden rounded-[0.18em] bg-[#15121f] font-mono font-bold text-white shadow-[inset_0_-2px_0_rgba(0,0,0,.6),0_6px_14px_rgba(0,0,0,.5)] [perspective:300px]">
      <span className="absolute inset-x-0 top-1/2 z-10 h-px bg-black/70" />
      <motion.span
        key={n}
        initial={{ rotateX: -90, opacity: 0.4 }}
        animate={{ rotateX: 0, opacity: 1 }}
        transition={{ duration: 0.05 }}
        className="origin-top"
      >
        {c}
      </motion.span>
    </span>
  );
}

export function SplitFlap({ text, start = true, className = "", stagger = 45 }) {
  if (!start) return null;
  return (
    <span className={`inline-flex flex-wrap items-center justify-center gap-[0.12em] ${className}`}>
      {text.split("").map((ch, i) => (
        <Flap key={i} char={ch} delay={i * stagger} />
      ))}
    </span>
  );
}

/* Live countdown with sliding digits */
function Digit({ value }) {
  return (
    <span className="relative inline-block h-[1em] w-[0.62em] overflow-hidden align-top">
      <AnimatePresence initial={false}>
        <motion.span
          key={value}
          initial={{ y: "-100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 text-center"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Countdown({ to, className = "" }) {
  const [left, setLeft] = useState(null);
  useEffect(() => {
    const target = new Date(to).getTime();
    const tick = () => setLeft(Math.max(0, target - Date.now()));
    tick();
    const iv = setInterval(tick, 1000);
    return () => clearInterval(iv);
  }, [to]);

  const parts = left == null
    ? [["--", "Days"], ["--", "Hours"], ["--", "Mins"], ["--", "Secs"]]
    : [
        [Math.floor(left / 864e5), "Days"],
        [Math.floor(left / 36e5) % 24, "Hours"],
        [Math.floor(left / 6e4) % 60, "Mins"],
        [Math.floor(left / 1e3) % 60, "Secs"],
      ].map(([v, l]) => [String(v).padStart(2, "0"), l]);

  if (left === 0) return <p className={`font-anton text-3xl uppercase text-[#ffb020] ${className}`}>The show is live!</p>;

  return (
    <div className={`flex items-stretch gap-2 sm:gap-3 ${className}`}>
      {parts.map(([v, l], i) => (
        <div key={l} className="flex items-stretch gap-2 sm:gap-3">
          <div className="min-w-[4.2rem] rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-center backdrop-blur-md sm:min-w-[5.2rem] sm:px-4">
            <div className="font-anton text-3xl leading-none text-white tabular-nums sm:text-4xl">
              {v.split("").map((d, j) => <Digit key={j} value={d} />)}
            </div>
            <div className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.25em] text-white/50 sm:text-[10px]">{l}</div>
          </div>
          {i < 3 && <span className="self-center font-anton text-2xl text-[#ff2e88]/70">:</span>}
        </div>
      ))}
    </div>
  );
}

/* Film grain overlay */
export function Grain({ className = "opacity-[0.07]" }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute -inset-[50%] animate-[grain_0.6s_steps(6)_infinite] ${className}`}
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      }}
    />
  );
}

/* Hook: is the device a touch device? */
export function useCoarse() {
  const [coarse, setCoarse] = useState(false);
  useEffect(() => setCoarse(window.matchMedia("(pointer: coarse)").matches), []);
  return coarse;
}

export function useInterval(cb, ms) {
  const r = useRef(cb);
  r.current = cb;
  useEffect(() => { const iv = setInterval(() => r.current(), ms); return () => clearInterval(iv); }, [ms]);
}

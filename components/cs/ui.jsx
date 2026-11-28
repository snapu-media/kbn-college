"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring, animate } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1];
export const C = { bg: "#05060a", ink: "#e8ecf4", cyan: "#22d3ee", blue: "#3b82f6", violet: "#a78bfa", lime: "#a3e635", pink: "#f472b6", amber: "#fbbf24" };

export function useCoarse() {
  const [c, setC] = useState(true);
  useEffect(() => {
    const m = window.matchMedia("(hover: none), (pointer: coarse)");
    setC(m.matches);
    const on = () => setC(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return c;
}

/* Magnetic wrapper — pulls its child toward the cursor. */
export function Magnet({ children, strength = 0.35, className = "" }) {
  const ref = useRef(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const leave = () => { x.set(0); y.set(0); };
  return (
    <motion.div ref={ref} onMouseMove={move} onMouseLeave={leave} style={{ x, y }} className={`inline-block ${className}`}>
      {children}
    </motion.div>
  );
}

/* Line-by-line masked reveal; triggered by the (static) wrapper entering view. */
export function Lines({ lines, className = "", lineClass = "", delay = 0, as: Tag = "h2" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px" });
  return (
    <Tag ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className={`block ${lineClass}`}
            initial={{ y: "110%", rotate: 4 }}
            animate={inView ? { y: "0%", rotate: 0 } : {}}
            transition={{ duration: 1, ease, delay: delay + i * 0.09 }}
            style={{ transformOrigin: "0% 100%" }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function Eyebrow({ children, color = C.cyan }) {
  return (
    <p className="cs-mono mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-white/60">
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: color, boxShadow: `0 0 10px ${color}` }} />
      {children}
    </p>
  );
}

export function Counter({ to, start, suffix = "", duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const go = start ?? inView;
  useEffect(() => {
    if (!go || !ref.current) return;
    const c = animate(0, to, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v) + suffix; } });
    return () => c.stop();
  }, [go, to, suffix, duration]);
  return <span ref={ref}>0{suffix}</span>;
}

/* Spotlight card: a radial glow that follows the cursor inside the card. */
export function Spot({ children, className = "", color = "34,211,238", ...rest }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <div onMouseMove={move} className={`group/spot relative overflow-hidden ${className}`} {...rest}>
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{ background: `radial-gradient(360px circle at var(--x) var(--y), rgba(${color},.14), transparent 60%)` }}
      />
      {children}
    </div>
  );
}

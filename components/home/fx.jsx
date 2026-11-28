"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring, animate } from "framer-motion";

/* KBN blues (brand #0a2a66 from kbncollege.ac.in) */
export const B = {
  night: "#030b1f", deep: "#061a44", brand: "#0a2a66", royal: "#1747c9",
  azure: "#2f7bff", sky: "#8cc8ff", ice: "#eaf3ff", paper: "#f5f9ff",
};
export const ease = [0.22, 1, 0.36, 1];
export const easeIO = [0.76, 0, 0.24, 1];

export function useFine() {
  const [f, setF] = useState(false);
  useEffect(() => setF(window.matchMedia("(hover: hover) and (pointer: fine)").matches), []);
  return f;
}

export function Magnet({ children, strength = 0.3, className = "" }) {
  const ref = useRef(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 14, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 14, mass: 0.4 });
  return (
    <motion.div
      ref={ref} style={{ x, y }} className={`inline-block ${className}`}
      onMouseMove={(e) => { const r = ref.current.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * strength); y.set((e.clientY - r.top - r.height / 2) * strength); }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
    >{children}</motion.div>
  );
}

/* Big heading: lines rise from a mask with a slight tilt. Triggered on its static wrapper. */
export function Rise({ lines, className = "", as: Tag = "h2", delay = 0 }) {
  const ref = useRef(null);
  const go = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <Tag ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <motion.span className="block origin-bottom-left" initial={{ y: "110%", rotate: 5 }} animate={go ? { y: "0%", rotate: 0 } : {}} transition={{ duration: 1, ease, delay: delay + i * 0.1 }}>
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function Kicker({ n, children, light }) {
  return (
    <p className={`text-[11px] font-semibold uppercase tracking-[0.3em] ${light ? "text-white/55" : "text-[#0a2a66]/55"}`}>
      ( {n} ) — {children}
    </p>
  );
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
export function Scramble({ text, start = true, duration = 900, className = "" }) {
  const [out, setOut] = useState(text.replace(/\S/g, " "));
  useEffect(() => {
    if (!start) return;
    let raf, t0;
    const tick = (t) => {
      t0 ??= t;
      const p = Math.min(1, (t - t0) / duration);
      const n = Math.floor(p * text.length);
      setOut(text.split("").map((c, i) => (i < n || c === " " ? c : GLYPHS[(Math.random() * 36) | 0])).join(""));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, start, duration]);
  return <span className={className} aria-label={text}>{out}</span>;
}

/* Split-flap tile in KBN blue */
function Flap({ char, delay, flips = 9 }) {
  const [c, setC] = useState(" ");
  const [n, setN] = useState(0);
  useEffect(() => {
    let i = 0, iv;
    const to = setTimeout(() => {
      iv = setInterval(() => {
        i++; setN(i);
        if (i >= flips) { setC(char); clearInterval(iv); } else setC(char === " " ? " " : GLYPHS[(Math.random() * 36) | 0]);
      }, 55);
    }, delay);
    return () => { clearTimeout(to); clearInterval(iv); };
  }, [char, delay, flips]);
  if (char === " ") return <span className="inline-block w-[0.45em]" />;
  return (
    <span className="relative inline-grid h-[1.5em] w-[1.05em] place-items-center overflow-hidden rounded-[0.16em] bg-[#0a2a66] font-mono font-bold text-white shadow-[inset_0_-2px_0_rgba(0,0,0,.45),0_6px_14px_rgba(3,11,31,.45)] [perspective:300px]">
      <span className="absolute inset-x-0 top-1/2 z-10 h-px bg-[#030b1f]/70" />
      <motion.span key={n} initial={{ rotateX: -90, opacity: 0.4 }} animate={{ rotateX: 0, opacity: 1 }} transition={{ duration: 0.05 }} className="origin-top">{c}</motion.span>
    </span>
  );
}
export function SplitFlap({ text, start = true, className = "", stagger = 40 }) {
  if (!start) return <span className={`inline-flex ${className}`} style={{ minHeight: "1.5em" }} />;
  return (
    <span className={`inline-flex flex-wrap items-center gap-[0.1em] ${className}`} aria-label={text}>
      {text.split("").map((ch, i) => <Flap key={i} char={ch} delay={i * stagger} />)}
    </span>
  );
}

export function Counter({ to, suffix = "", duration = 2, start }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "-10% 0px" });
  const go = start ?? seen;
  useEffect(() => {
    if (!go) return;
    const c = animate(0, to, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v) + suffix; } });
    return () => c.stop();
  }, [go, to, suffix, duration]);
  return <span ref={ref}>0{suffix}</span>;
}

export function Img({ src, alt, className = "", imgClass = "", eager }) {
  const [ok, setOk] = useState(false);
  const ref = useRef(null);
  useEffect(() => { if (ref.current?.complete && ref.current.naturalWidth) setOk(true); }, []);
  return (
    <span className={`relative block overflow-hidden bg-[#c9dcf5] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={ref} src={src} alt={alt} loading={eager ? "eager" : "lazy"} draggable={false} onLoad={() => setOk(true)}
        className={`h-full w-full object-cover transition-[opacity,transform] duration-[1.1s] ease-out ${ok ? "scale-100 opacity-100" : "scale-110 opacity-0"} ${imgClass}`} />
    </span>
  );
}

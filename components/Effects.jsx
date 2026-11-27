"use client";
import { useEffect, useRef, useState } from "react";
import {
  motion, AnimatePresence, useScroll, useSpring, useInView, animate,
  useMotionValue, useTransform,
} from "framer-motion";
import { useLenis } from "lenis/react";
import { ArrowUp } from "lucide-react";
import { college } from "@/lib/data";
import { BrandIcon } from "./Icon";

/* ---------- top scroll progress ---------- */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-linear-to-r from-gold-500 via-gold-300 to-crimson-500"
    />
  );
}

/* ---------- preloader ---------- */
export function Preloader() {
  const [show, setShow] = useState(true);
  const [n, setN] = useState(0);
  const lenis = useLenis();
  useEffect(() => {
    lenis?.stop();
    const c = animate(0, 100, { duration: 1.4, ease: [0.65, 0, 0.35, 1], onUpdate: (v) => setN(Math.round(v)) });
    const t = setTimeout(() => setShow(false), 1700);
    return () => { c.stop(); clearTimeout(t); };
  }, [lenis]);
  useEffect(() => { if (!show) lenis?.start(); }, [show, lenis]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="pre"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          style={{ clipPath: "inset(0 0 0% 0)" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy-950 text-white"
        >
          <motion.div
            initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: "backOut" }}
            className="relative grid h-24 w-24 place-items-center rounded-full bg-white p-2 shadow-[0_0_80px_rgba(248,185,58,.35)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={college.logo} alt="KBN College logo" className="h-full w-full object-contain" />
            <span className="absolute -inset-3 animate-spin-slow rounded-full border border-dashed border-gold-400/50" />
          </motion.div>
          <div className="mt-8 overflow-hidden">
            <motion.p
              initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
              className="font-display text-2xl tracking-wide sm:text-3xl"
            >
              KBN College <span className="text-gold-400">·</span> Since 1965
            </motion.p>
          </div>
          <div className="mt-6 h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
            <div className="h-full bg-gold-400 transition-[width] duration-75" style={{ width: `${n}%` }} />
          </div>
          <p className="mt-3 font-mono text-xs tabular-nums text-white/50">{n}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- reveal on scroll ---------- */
export function Reveal({ children, delay = 0, y = 40, x = 0, className = "", once = true, as = "div" }) {
  const M = motion[as];
  return (
    <M
      initial={{ opacity: 0, y, x, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </M>
  );
}

/* ---------- section heading ---------- */
export function SectionHeading({ eyebrow, title, highlight, text, align = "center", light = false }) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      <Reveal>
        <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] ${
          light ? "bg-white/10 text-gold-300 ring-1 ring-white/15" : "bg-gold-100 text-gold-600 ring-1 ring-gold-300/60 dark:bg-gold-400/10 dark:text-gold-300 dark:ring-gold-400/20"
        }`}>
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className={`mt-5 text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl ${light ? "text-white" : ""}`}>
          {title} {highlight && <span className="italic text-gold-500 dark:text-gold-400">{highlight}</span>}
        </h2>
      </Reveal>
      {text && (
        <Reveal delay={0.16}>
          <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? "text-white/70" : "text-navy-700/80 dark:text-navy-200/70"}`}>{text}</p>
        </Reveal>
      )}
    </div>
  );
}

/* ---------- animated counter ---------- */
export function Counter({ value, suffix = "", duration = 2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, value, duration]);
  return <span ref={ref} className="tabular-nums">{v.toLocaleString("en-IN")}{suffix}</span>;
}

/* ---------- magnetic wrapper ---------- */
export function Magnetic({ children, strength = 0.35, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.3 });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => { x.set(0); y.set(0); };
  return (
    <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={reset} style={{ x: sx, y: sy }} className={`inline-block ${className}`}>
      {children}
    </motion.div>
  );
}

/* ---------- 3D tilt + spotlight card ---------- */
export function TiltCard({ children, className = "", max = 8 }) {
  const ref = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 15 });
  const sry = useSpring(ry, { stiffness: 150, damping: 15 });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * max * 2);
    rx.set(-(py - 0.5) * max * 2);
    ref.current.style.setProperty("--x", `${px * 100}%`);
    ref.current.style.setProperty("--y", `${py * 100}%`);
  };
  const reset = () => { rx.set(0); ry.set(0); };
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      className={`spotlight ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ---------- infinite marquee ---------- */
export function Marquee({ children, reverse = false, duration = 40, className = "", pauseOnHover = true }) {
  return (
    <div
      className={`group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] ${className}`}
      style={{ "--duration": `${duration}s` }}
    >
      <div className={`flex w-max shrink-0 ${reverse ? "animate-marquee-rev" : "animate-marquee"} ${pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""}`}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>{children}</div>
      </div>
    </div>
  );
}

/* ---------- parallax image ---------- */
export function ParallaxImage({ src, alt, className = "", speed = 60 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed]);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <motion.img src={src} alt={alt} style={{ y, scale: 1.18 }} loading="lazy" className="h-full w-full object-cover" />
    </div>
  );
}

/* ---------- floating action buttons ---------- */
export function FloatingActions() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const lenis = useLenis();
  useEffect(() => scrollY.on("change", (v) => setVisible(v > 700)), [scrollY]);
  return (
    <div className="fixed bottom-5 right-5 z-[70] flex flex-col items-end gap-3">
      <AnimatePresence>
        {visible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={() => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: "smooth" }))}
            aria-label="Back to top"
            className="glass grid h-12 w-12 place-items-center rounded-full text-navy-800 transition hover:-translate-y-1 dark:text-white"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
      <a
        href={college.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition hover:scale-110"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40" />
        <BrandIcon name="whatsapp" className="relative h-7 w-7" />
      </a>
    </div>
  );
}

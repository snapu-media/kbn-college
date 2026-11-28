"use client";
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useMotionTemplate, useScroll, useTransform, animate } from "framer-motion";
import { ArrowUpRight, CalendarDays, MapPin, Ticket, ChevronDown } from "lucide-react";
import { fest, tracks, totalEvents } from "../event/data";
import { Countdown, Grain, useCoarse } from "../event/fx";
import { Magnetic } from "../Effects";

const ease = [0.22, 1, 0.36, 1];
const rise = (ready, d) => ({
  initial: { opacity: 0, y: 30 },
  animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 },
  transition: { duration: 0.9, delay: d, ease },
});

export default function LightsHero({ ready }) {
  const ref = useRef(null);
  const titleRef = useRef(null);
  const coarse = useCoarse();

  // flashlight position (px inside the hero)
  const fx = useMotionValue(600);
  const fy = useMotionValue(320);
  const sfx = useSpring(fx, { stiffness: 140, damping: 22 });
  const sfy = useSpring(fy, { stiffness: 140, damping: 22 });

  // offset between the section and the title box, so the mask lines up with the glow
  const ox = useMotionValue(0);
  const oy = useMotionValue(0);
  const mx = useTransform([sfx, ox], ([a, b]) => a - b);
  const my = useTransform([sfy, oy], ([a, b]) => a - b);
  const mask = useMotionTemplate`radial-gradient(circle 240px at ${mx}px ${my}px, black 0%, black 35%, transparent 72%)`;
  const glow = useMotionTemplate`radial-gradient(circle 420px at ${sfx}px ${sfy}px, rgba(255,46,136,.20), transparent 70%)`;

  const measure = () => {
    if (!ref.current || !titleRef.current) return;
    const r = ref.current.getBoundingClientRect();
    const t = titleRef.current.getBoundingClientRect();
    ox.set(t.left - r.left);
    oy.set(t.top - r.top);
  };

  const onMove = (e) => {
    if (coarse) return;
    measure();
    const r = ref.current.getBoundingClientRect();
    fx.set(e.clientX - r.left);
    fy.set(e.clientY - r.top);
  };

  // on touch devices the spotlight roams across the title on its own
  useEffect(() => {
    if (!coarse || !ready || !ref.current || !titleRef.current) return;
    measure();
    const r = ref.current.getBoundingClientRect();
    const t = titleRef.current.getBoundingClientRect();
    const L = t.left - r.left, Tp = t.top - r.top;
    const a = animate(fx, [L + t.width * 0.1, L + t.width * 0.9, L + t.width * 0.35], { duration: 6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" });
    const b = animate(fy, [Tp + t.height * 0.3, Tp + t.height * 0.7, Tp + t.height * 0.45], { duration: 4, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" });
    return () => { a.stop(); b.stop(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coarse, ready]);

  // aim the light at the title when the intro hands over
  useEffect(() => {
    if (!ready || !ref.current || !titleRef.current) return;
    const place = () => {
      measure();
      if (coarse) return;
      const r = ref.current.getBoundingClientRect();
      const t = titleRef.current.getBoundingClientRect();
      fx.set(t.left - r.left + t.width * 0.3); fy.set(t.top - r.top + t.height * 0.5);
    };
    place();
    const id = setTimeout(place, 900);
    window.addEventListener("resize", measure);
    return () => { clearTimeout(id); window.removeEventListener("resize", measure); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, coarse]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const floorY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#07040d] px-4 pb-14 pt-28 text-white"
    >
      {/* sweeping stage beams */}
      <div className="pointer-events-none absolute inset-0">
        {[
          { c: "255,46,136", d: 0, x: "20%" },
          { c: "255,176,32", d: -2.5, x: "50%" },
          { c: "34,211,238", d: -5, x: "80%" },
        ].map((b, i) => (
          <div
            key={i}
            className="absolute -top-[20vh] h-[120vh] w-[60vw] origin-top -translate-x-1/2 animate-[beam_9s_ease-in-out_infinite] opacity-70 blur-[4px]"
            style={{
              left: b.x,
              animationDelay: `${b.d}s`,
              background: `conic-gradient(from 180deg at 50% 0%, transparent 0deg, rgba(${b.c},.22) 8deg, transparent 16deg)`,
            }}
          />
        ))}
      </div>

      {/* neon floor */}
      <motion.div style={{ y: floorY }} className="pointer-events-none absolute inset-x-0 bottom-0 h-[45vh] [perspective:600px]">
        <div
          className="absolute inset-x-[-50%] bottom-0 h-[200%] origin-bottom animate-[floor_2.4s_linear_infinite] [transform:rotateX(72deg)]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,46,136,.55) 1px, transparent 1px), linear-gradient(90deg, rgba(255,46,136,.35) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
            maskImage: "linear-gradient(to top, black 10%, transparent 75%)",
            WebkitMaskImage: "linear-gradient(to top, black 10%, transparent 75%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-[45%] h-px bg-[#ff2e88] shadow-[0_0_40px_10px_rgba(255,46,136,.5)]" />
      </motion.div>

      <motion.div className="pointer-events-none absolute inset-0" style={{ background: glow }} />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#07040d_95%)]" />
      <Grain className="opacity-[0.06]" />

      {/* ---------------- content ---------------- */}
      <div className="relative z-10 flex w-full max-w-7xl flex-col items-center text-center">
        <motion.div {...rise(ready, 0.15)} className="flex flex-wrap items-center justify-center gap-2">
          <span className="rounded-full border border-[#ff2e88]/50 bg-[#ff2e88]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-[#ff8fc0] sm:text-[11px]">
            {fest.scene}
          </span>
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-white/70 sm:text-[11px]">
            {fest.level}
          </span>
        </motion.div>

        {/* flashlight title */}
        <motion.div ref={titleRef} style={{ scale: titleScale, opacity: titleOpacity }} className="relative mt-6 select-none" data-cursor="✦">
          <motion.h1
            {...rise(ready, 0)}
            className="font-anton text-[22vw] uppercase leading-[0.82] tracking-tight text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,.28)] sm:text-[18vw] lg:text-[15.5rem]"
          >
            {fest.name}
          </motion.h1>
          {/* lit layer, revealed only under the spotlight */}
          <motion.span
            aria-hidden
            {...rise(ready, 0)}
            className="absolute inset-0 bg-[linear-gradient(100deg,#fff_10%,#ffd27a_35%,#ff2e88_60%,#7c3aed_90%)] bg-clip-text font-anton text-[22vw] uppercase leading-[0.82] tracking-tight text-transparent sm:text-[18vw] lg:text-[15.5rem]"
            style={{ WebkitMaskImage: mask, maskImage: mask }}
          >
            {fest.name}
          </motion.span>
          <motion.span
            {...rise(ready, 0.35)}
            className="absolute -right-2 -top-3 rotate-6 rounded-md bg-[#ffb020] px-2 py-0.5 font-anton text-lg text-[#07040d] shadow-[0_0_30px_rgba(255,176,32,.6)] sm:-right-6 sm:text-3xl"
          >
            {fest.year}
          </motion.span>
        </motion.div>

        <motion.p {...rise(ready, 0.35)} className="mt-5 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
          <span className="font-semibold text-white">UDBHAV means {fest.meaning}.</span> Two days, {tracks.length} tracks and {totalEvents} events —
          code, commerce, science, robotics, quizzing and the stage — at KBN College&apos;s national level student fest.
        </motion.p>

        <motion.div {...rise(ready, 0.45)} className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] text-white/75 sm:text-sm">
          <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-[#ffb020]" /> {fest.dates}</span>
          <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#ff2e88]" /> {fest.venue}</span>
        </motion.div>

        <motion.div {...rise(ready, 0.55)} className="mt-8">
          <Countdown to={fest.start} />
        </motion.div>

        <motion.div {...rise(ready, 0.65)} className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Magnetic>
            <a
              href={fest.register}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#ff2e88] px-7 py-3.5 font-semibold text-white shadow-[0_0_40px_rgba(255,46,136,.55)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,.5),transparent)] transition-transform duration-700 group-hover:translate-x-full" />
              <Ticket className="relative h-4 w-4" />
              <span className="relative">Register now</span>
              <ArrowUpRight className="relative h-4 w-4 transition group-hover:rotate-45" />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#tracks" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 font-semibold text-white backdrop-blur-md transition hover:border-[#ffb020] hover:text-[#ffb020]">
              Explore events
            </a>
          </Magnetic>
        </motion.div>
      </div>

      <motion.a
        href="#tracks"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1, y: [0, 8, 0] } : { opacity: 0 }}
        transition={{ opacity: { delay: 1.2 }, y: { duration: 1.8, repeat: Infinity } }}
        className="absolute bottom-5 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white/70"
        aria-label="Scroll to events"
      >
        <ChevronDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}

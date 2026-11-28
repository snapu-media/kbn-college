"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { ArrowUpRight, MapPin, CalendarDays, Globe2 } from "lucide-react";
import { fest, tracks, totalEvents } from "../event/data";

/* Bento grid: cards pop in with a spring; on hover they tilt toward the
   cursor and a soft light follows the mouse (CSS vars, no re-render). */
function Card({ className = "", style, children, i = 0 }) {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 7}deg) rotateY(${(px - 0.5) * 9}deg)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ""; };
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 40, rotate: i % 2 ? 2 : -2 }}
      whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 160, damping: 18, delay: (i % 4) * 0.07 }}
      className={className}
    >
      <div
        ref={ref}
        onPointerMove={move}
        onPointerLeave={leave}
        className="group relative h-full overflow-hidden rounded-[28px] p-6 transition-transform duration-300 ease-out will-change-transform sm:p-7"
        style={style}
      >
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(circle_at_var(--mx,50%)_var(--my,50%),rgba(255,255,255,.35),transparent_45%)]" />
        <div className="relative h-full">{children}</div>
      </div>
    </motion.div>
  );
}

function Count({ to, pad = 2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.4, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref} className="tabular-nums">{String(v).padStart(pad, "0")}</span>;
}

export default function Vibe3() {
  return (
    <section id="vibe" className="relative bg-[#12002b] px-4 py-20 text-white sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 120, damping: 16 }}
          className="text-center text-5xl font-extrabold leading-[0.9] tracking-[-0.05em] sm:text-7xl lg:text-8xl"
        >
          What&apos;s the <span className="inline-block -rotate-3 rounded-2xl bg-[#ff3d9a] px-3 text-[#12002b]">vibe?</span>
        </motion.h2>

        <div className="mt-12 grid auto-rows-[minmax(190px,auto)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card i={0} className="sm:col-span-2 lg:row-span-2" style={{ background: "linear-gradient(140deg,#9b5cff,#ff3d9a)" }}>
            <div className="flex h-full flex-col justify-between gap-6">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/80">The meaning</p>
              <div>
                <p className="text-6xl font-extrabold leading-none tracking-[-0.05em] sm:text-8xl">उद्भव</p>
                <p className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">= emergence</p>
              </div>
              <p className="max-w-md text-base text-white/90 sm:text-lg">The moment something new comes into being. Two days for every idea, talent and skill on campus to show up and shine.</p>
            </div>
          </Card>

          <Card i={1} style={{ background: "#c6ff00", color: "#12002b" }}>
            <div className="flex h-full flex-col justify-between">
              <CalendarDays className="h-7 w-7" />
              <div>
                <p className="text-5xl font-extrabold leading-none tracking-[-0.05em]">07 + 08</p>
                <p className="mt-1 text-lg font-bold">January 2027 · Thu & Fri</p>
              </div>
            </div>
          </Card>

          <Card i={2} style={{ background: "#2de2e6", color: "#12002b" }}>
            <div className="flex h-full flex-col justify-between">
              <MapPin className="h-7 w-7" />
              <div>
                <p className="text-3xl font-extrabold leading-none tracking-[-0.04em]">KBN College</p>
                <p className="mt-1 text-base font-bold">Vijayawada, Andhra Pradesh</p>
              </div>
            </div>
          </Card>

          <Card i={3} className="sm:col-span-2" style={{ background: "#1e0645", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.12)" }}>
            <div className="grid h-full grid-cols-3 items-end gap-2 text-center">
              {[[2, "Days", "#c6ff00"], [tracks.length, "Tracks", "#ff3d9a"], [totalEvents, "Events", "#2de2e6"]].map(([n, l, c]) => (
                <div key={l}>
                  <p className="text-6xl font-extrabold leading-none tracking-[-0.05em] sm:text-7xl" style={{ color: c }}><Count to={n} /></p>
                  <p className="mt-2 text-xs font-bold uppercase tracking-[0.25em] text-white/60">{l}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card i={4} className="lg:col-span-2" style={{ background: "#ff8a00", color: "#12002b" }}>
            <div className="flex h-full flex-col justify-between gap-4">
              <Globe2 className="h-7 w-7" />
              <div>
                <p className="text-3xl font-extrabold leading-none tracking-[-0.04em] sm:text-4xl">National level</p>
                <p className="mt-2 max-w-sm text-base font-semibold">Open to students from every college. Bring your crew, pick your tracks, take the stage.</p>
              </div>
            </div>
          </Card>

          <Card i={5} className="lg:col-span-2" style={{ background: "#fff6e5", color: "#12002b" }}>
            <a href={fest.register} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col justify-between gap-4">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#12002b]/60">Registration</p>
              <div className="flex items-end justify-between gap-4">
                <p className="text-3xl font-extrabold leading-none tracking-[-0.04em] sm:text-4xl">One form.<br />Every event.</p>
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#12002b] text-[#c6ff00] transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-6 w-6" />
                </span>
              </div>
            </a>
          </Card>
        </div>
      </div>
    </section>
  );
}

"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValueEvent } from "framer-motion";
import Icon from "@/components/Icon";
import { programs } from "@/lib/data";
import { Kicker, ease } from "./fx";

const GRADS = [
  ["#2f7bff", "#0a2a66"], ["#4da3ff", "#1747c9"], ["#1747c9", "#030b1f"], ["#8cc8ff", "#2f7bff"],
  ["#0a2a66", "#061a44"], ["#2f7bff", "#1747c9"], ["#6fb4ff", "#0a2a66"], ["#1f63ea", "#061a44"],
];
const LIST = [...programs.ug.map((p) => ({ ...p, level: "UG" })), ...programs.pg.map((p) => ({ ...p, level: "PG" }))];

function Card({ pr, i, t, spread }) {
  const side = i % 2 ? 1 : -1;
  const GAP = 900;
  const [from, to] = GRADS[i % GRADS.length];
  const z = useTransform(t, (v) => (v - i) * GAP);
  const x = useTransform(t, (v) => { const d = v - i; const k = d < 0 ? Math.min(-d, 2.5) : Math.min(d * 2.6, 3); return `calc(-50% + ${side * k * spread}vw)`; });
  const rotY = useTransform(t, (v) => side * -Math.min(Math.abs(v - i), 1) * 38);
  const rotZ = useTransform(t, (v) => side * Math.min(Math.max(i - v, 0), 1) * 6);
  const opacity = useTransform(t, (v) => { const d = v - i; if (d > 0.3) return Math.max(0, 1 - (d - 0.3) / 0.3); if (d < -3.2) return Math.max(0, 1 - (-d - 3.2) / 0.6); return 1; });
  const visibility = useTransform(opacity, (o) => (o < 0.01 ? "hidden" : "visible"));
  return (
    <motion.div className="absolute left-1/2 top-1/2 w-[min(70vw,290px)] will-change-transform sm:w-[310px] lg:w-[350px]" style={{ x, y: "-50%", z, rotateY: rotY, rotateZ: rotZ, opacity, visibility }}>
      <div className="relative aspect-[3/4] overflow-hidden rounded-[30px] p-6 text-white ring-1 ring-white/25 sm:p-7" style={{ background: `linear-gradient(155deg, ${from}, ${to})` }}>
        <div className="absolute inset-0 opacity-20 [background:repeating-linear-gradient(115deg,transparent_0_18px,rgba(255,255,255,.35)_18px_19px)]" />
        <Icon name={pr.icon} className="pointer-events-none absolute -bottom-8 -right-8 h-56 w-56 text-white/15" strokeWidth={1.2} />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.25em] text-white/85">
            <span>{pr.level} · {String(i + 1).padStart(2, "0")}</span><span>{pr.tag}</span>
          </div>
          <div>
            <span className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-white/15"><Icon name={pr.icon} className="h-7 w-7" /></span>
            <p className="font-anton text-[2.6rem] uppercase leading-[0.92] sm:text-5xl">{pr.title}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Programs() {
  const ref = useRef(null);
  const n = LIST.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const t = useSpring(useTransform(scrollYProgress, [0.04, 0.96], [-0.6, n - 1]), { stiffness: 110, damping: 26, restDelta: 0.001 });
  const [active, setActive] = useState(0);
  const [spread, setSpread] = useState(24);
  useEffect(() => { const f = () => setSpread(innerWidth < 640 ? 34 : innerWidth < 1024 ? 28 : 24); f(); addEventListener("resize", f); return () => removeEventListener("resize", f); }, []);
  useMotionValueEvent(t, "change", (v) => { const a = Math.min(n - 1, Math.max(0, Math.round(v))); setActive((p) => (p === a ? p : a)); });
  const pr = LIST[active];
  const ringScale = useTransform(t, (v) => 1 + (((v % 1) + 1) % 1) * 0.6);
  const ringOpacity = useTransform(t, (v) => 0.5 - (((v % 1) + 1) % 1) * 0.5);

  return (
    <>
      <section id="programs" ref={ref} className="relative bg-[#030b1f] text-white" style={{ height: `${n * 62 + 80}vh` }}>
        <div className="sticky top-0 h-svh overflow-hidden" data-c="Fly">
          <div className="pointer-events-none absolute inset-0 grid place-items-center">
            {[1, 0.72, 0.5, 0.34].map((s, k) => <div key={k} className="absolute aspect-[4/3] w-[110vw] rounded-[40px] border border-[#8cc8ff]/[0.08]" style={{ transform: `scale(${s})` }} />)}
            <motion.div style={{ scale: ringScale, opacity: ringOpacity }} className="absolute aspect-[4/3] w-[60vw] will-change-transform"><div className="h-full w-full rounded-[40px] border-2 border-[#4da3ff]" /></motion.div>
            <div className="absolute h-[70vmin] w-[70vmin] rounded-full [background:radial-gradient(circle,rgba(47,123,255,.3),transparent_65%)]" />
          </div>
          <div className="absolute inset-0 [perspective:1000px] [perspective-origin:50%_45%]">
            <div className="absolute inset-0 [transform-style:preserve-3d]">
              {LIST.map((x, i) => <Card key={x.title} pr={x} i={i} t={t} spread={spread} />)}
            </div>
          </div>
          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between px-4 pt-24 sm:px-10">
            <div>
              <Kicker n="04" light>Programmes</Kicker>
              <p className="mt-2 hidden font-anton text-4xl uppercase leading-none sm:block lg:text-6xl">Fly through<br /><span className="font-editorial normal-case italic text-[#8cc8ff]">your future</span></p>
            </div>
            <p className="font-anton text-3xl tabular-nums sm:text-5xl">{String(active + 1).padStart(2, "0")}<span className="text-white/25">/{String(n).padStart(2, "0")}</span></p>
          </div>
          <div className="absolute inset-x-0 bottom-0 px-4 pb-7 sm:px-10">
            <AnimatePresence mode="wait">
              <motion.div key={pr.title} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3, ease }} className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
                <p className="font-editorial text-3xl italic text-[#8cc8ff] sm:text-4xl">{pr.title}</p>
                <p className="max-w-md text-sm text-white/70 sm:text-base lg:text-right">{pr.desc}</p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-5 flex gap-1.5">
              {LIST.map((x, k) => <span key={x.title} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${k <= active ? (x.level === "PG" ? "bg-[#8cc8ff]" : "bg-[#2f7bff]") : "bg-white/10"}`} />)}
            </div>
            <p className="mt-2 flex justify-between text-[10px] font-bold uppercase tracking-[0.25em] text-white/40"><span>Undergraduate</span><span>Postgraduate</span></p>
          </div>
        </div>
      </section>

      {/* add-on strip */}
      <section className="relative bg-[#030b1f] px-4 pb-20 sm:px-10">
        <div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-3">
          {programs.other.map((o, i) => (
            <motion.div key={o.title} initial={{ opacity: 0, y: 40, rotate: i % 2 ? 2 : -2 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease, delay: i * 0.1 }}
              className="group flex items-center gap-4 rounded-[24px] border border-white/10 bg-white/[0.04] p-5 text-white transition-colors hover:bg-[#2f7bff]">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#2f7bff]/25 transition-colors group-hover:bg-white group-hover:text-[#0a2a66]"><Icon name={o.icon} className="h-5 w-5" /></span>
              <div><p className="font-anton text-xl uppercase">{o.title}</p><p className="text-sm text-white/60 group-hover:text-white/85">{o.desc}</p></div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

"use client";
import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, useInView, useScroll, useVelocity, useSpring, useTransform, useMotionValue, useAnimationFrame } from "framer-motion";
import { Cpu, Wifi, Server } from "lucide-react";
import { Eyebrow, Lines, ease } from "./ui";
import { dept, stack, addons } from "./data";

const FEATURES = [
  { big: "1 : 1", t: "One student, one computer.", d: "Every learner in the lab gets a dedicated machine — no sharing, no waiting, just building.", img: dept.labs[0], icon: Cpu, c: "#22d3ee" },
  { big: "Always on", t: "Uninterrupted high-speed internet.", d: "Labs stay connected so cloud tools, APIs, docs and hackathons never stall.", img: dept.labs[1], icon: Wifi, c: "#a3e635" },
  { big: "PG Lab", t: "A dedicated postgraduate lab.", d: "A separate computer lab for MCA and M.Sc Data Science students alongside the UG labs.", img: dept.labs[2], icon: Server, c: "#a78bfa" },
];

function Feature({ f, i, setActive }) {
  const ref = useRef(null);
  const on = useInView(ref, { margin: "-50% 0px -50% 0px" });
  const seen = useInView(ref, { once: true, margin: "-15% 0px" });
  useEffect(() => { if (on) setActive(i); }, [on, i, setActive]);
  const Icon = f.icon;
  return (
    <div ref={ref} className="flex flex-col justify-center py-10 lg:min-h-[85svh] lg:py-0">
      <div className="mb-6 aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-[#0b0d14] lg:hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={f.img} alt={f.t} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <motion.div initial={{ opacity: 0, y: 40 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, ease }} className={`transition-opacity duration-500 ${on ? "lg:opacity-100" : "lg:opacity-30"}`}>
        <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10" style={{ color: f.c, background: f.c + "14" }}><Icon className="h-6 w-6" /></span>
        <p className="mt-6 text-6xl font-semibold tracking-[-0.05em] sm:text-8xl" style={{ color: f.c }}>{f.big}</p>
        <p className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{f.t}</p>
        <p className="mt-3 max-w-md text-white/55">{f.d}</p>
      </motion.div>
    </div>
  );
}

function VelocityRow({ items, base = -3, outline }) {
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const v = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(v, [-1500, 0, 1500], [-4, 0, 4], { clamp: false });
  const dir = useRef(1);
  const ref = useRef(null);
  const vis = useInView(ref);
  useAnimationFrame((_, delta) => {
    if (!vis) return;
    const f = factor.get();
    if (f < 0) dir.current = -1; else if (f > 0) dir.current = 1;
    let next = x.get() + dir.current * base * (delta / 1000) * (1 + Math.abs(f));
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    x.set(next);
  });
  const tx = useTransform(x, (val) => `${val}%`);
  return (
    <div ref={ref} className="overflow-hidden py-1">
      <motion.div style={{ x: tx }} className="flex w-max whitespace-nowrap will-change-transform">
        {[0, 1].map((k) => (
          <div key={k} className="flex">
            {items.map((s, i) => (
              <span key={i} className="flex items-center text-5xl font-semibold tracking-[-0.04em] sm:text-7xl lg:text-8xl">
                <span
                  className={`px-5 transition-colors duration-300 ${outline ? "text-transparent hover:text-[#22d3ee]" : "text-white/90 hover:text-[#22d3ee]"}`}
                  style={outline ? { WebkitTextStroke: "1.5px rgba(255,255,255,.35)" } : undefined}
                >{s}</span>
                <span className="text-3xl text-[#22d3ee] sm:text-5xl">✦</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function AddonRow({ a }) {
  return (
    <motion.li
      variants={{ hide: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
      className="group relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 overflow-hidden border-t border-white/10 px-2 py-5 sm:grid-cols-[90px_minmax(0,1fr)_minmax(0,1fr)] sm:px-4"
    >
      <span className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-[#22d3ee]/15 to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100" />
      <span className="cs-mono relative hidden text-xs text-white/40 sm:block">{a.year}</span>
      <span className="relative text-2xl font-semibold tracking-tight text-white transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl">{a.course}</span>
      <span className="relative col-span-2 row-start-2 text-sm text-white/50 sm:col-span-1 sm:row-start-auto">{a.by} · {a.cls}</span>
      <span className="cs-mono relative text-xs text-white/30 sm:hidden">{a.year}</span>
    </motion.li>
  );
}

export default function Labs() {
  const [active, setActive] = useState(0);
  const f = FEATURES[active];
  const half = Math.ceil(stack.length / 2);

  return (
    <section id="labs" className="relative overflow-hidden bg-[#05060a] py-24 sm:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Eyebrow color="#a78bfa">Labs & infrastructure</Eyebrow>
        <Lines lines={["Built for", "building."]} className="text-5xl font-semibold leading-[0.95] tracking-[-0.045em] text-white sm:text-7xl" />

        <div className="mt-10 grid gap-12 lg:mt-0 lg:grid-cols-2">
          <div className="hidden lg:block">
            <div className="sticky top-0 flex h-svh items-center">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0d14]" data-cursor="Lab">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={f.img} src={f.img} alt={f.t}
                    initial={{ clipPath: "inset(100% 0 0 0)", scale: 1.25 }}
                    animate={{ clipPath: "inset(0% 0 0 0)", scale: 1 }}
                    exit={{ opacity: 0.4, transition: { duration: 0.9 } }}
                    transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060a]/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                  <p className="cs-mono text-xs uppercase tracking-[0.25em] text-white/70">KBN · CS labs</p>
                  <p className="cs-mono text-5xl font-bold text-white">0{active + 1}<span className="text-xl text-white/40">/0{FEATURES.length}</span></p>
                </div>
              </div>
            </div>
          </div>
          <div>{FEATURES.map((ft, i) => <Feature key={i} f={ft} i={i} setActive={setActive} />)}</div>
        </div>
      </div>

      <div className="mt-20 space-y-2 sm:mt-28">
        <p className="cs-mono mb-6 px-5 text-center text-xs uppercase tracking-[0.3em] text-white/40">Technologies taught over the years — scroll faster, they move faster</p>
        <VelocityRow items={stack.slice(0, half)} base={-3} />
        <VelocityRow items={stack.slice(half)} base={3} outline />
      </div>

      <div className="mx-auto mt-24 max-w-6xl px-5 sm:mt-32 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Lines lines={["Add-on courses"]} className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl" />
          <p className="max-w-xs text-sm text-white/50">Short certificate courses run by our own faculty, on top of the regular curriculum.</p>
        </div>
        <motion.ul initial="hide" whileInView="show" viewport={{ once: true, margin: "-10% 0px" }} variants={{ show: { transition: { staggerChildren: 0.07 } } }} className="mt-10 border-b border-white/10">
          {addons.map((a) => <AddonRow key={a.course} a={a} />)}
        </motion.ul>
      </div>
    </section>
  );
}

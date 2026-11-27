"use client";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { college } from "@/lib/data";
import { Mandala, EmblemDisc, diamondBg, Starfield } from "./Ornaments";

const facts = [
  { k: "Established", v: "1965" },
  { k: "Accreditation", v: "NAAC A++" },
  { k: "Autonomous", v: "Since 2010" },
  { k: "Legacy", v: "117+ years" },
];

const ease = [0.22, 1, 0.36, 1];
const up = (ready, delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 },
  transition: { duration: 0.8, delay, ease },
});

export default function AboutHero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const yEmblem = useTransform(scrollYProgress, [0, 1], [0, 60]);

  // mouse tilt on the emblem
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 18 });
  const rY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 18 });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#04120c] pb-16 pt-28 text-white md:pt-36"
    >
      {/* backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,#0d2c1f_0%,#06170f_45%,#030b07_100%)]" />
      <div className="absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" style={diamondBg} />
      <Starfield mode="idle" className="opacity-40" />
      <motion.div
        className="pointer-events-none absolute -left-[22rem] top-1/2 h-[44rem] w-[44rem] -translate-y-1/2 opacity-[0.07]"
        animate={{ rotate: -360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
      >
        <Mandala className="h-full w-full" />
      </motion.div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-[#030b07] to-transparent" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-2">
        {/* ---------- left: copy ---------- */}
        <motion.div style={{ y: yText }} className="order-2 lg:order-1">
          <motion.span
            {...up(ready, 0.35)}
            className="inline-flex items-center gap-2 rounded-full bg-[#d92b3a] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white shadow-[0_0_24px_rgba(217,43,58,.45)] sm:text-[11px]"
          >
            About us · S.K.P.V.V. Society
          </motion.span>

          <motion.div {...up(ready, 0.45)} className="relative mt-6 inline-block">
            <h1 className="font-display text-6xl font-semibold uppercase leading-[0.9] tracking-[0.02em] sm:text-7xl lg:text-8xl">
              <span className="text-[1.2em]">K</span>BN
              <span className="ml-3 text-[0.55em] tracking-[0.06em] text-white/90">College</span>
            </h1>
            <span className="absolute -top-1 right-0 translate-x-full pl-2 text-xs font-bold tracking-wider text-[#e9c77b] sm:text-sm">·1965</span>
            <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.22em] text-white/75 sm:text-xs">
              Kakaraparti Bhavanarayana College · Autonomous
            </p>
          </motion.div>

          <motion.p {...up(ready, 0.6)} className="mt-6 max-w-lg text-sm leading-relaxed text-white/70 sm:text-base">
            Founded in {college.established} by the {college.society} — serving education in Vijayawada since 1907 — KBN College is a
            UGC-autonomous institution affiliated to {college.affiliation} and accredited by NAAC with an A++ grade. Guided by our motto{" "}
            <em className="text-[#e9c77b]">&ldquo;{college.motto}&rdquo;</em> — may our study be enlightening.
          </motion.p>

          <motion.div {...up(ready, 0.75)} className="mt-8">
            <a
              href="#story"
              className="group inline-flex items-center gap-2 rounded-full bg-[#d92b3a] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_10px_30px_-8px_rgba(217,43,58,.8)] transition hover:bg-[#ef3b4a]"
            >
              Explore our story
              <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
          </motion.div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {facts.map((f, i) => (
              <motion.div
                key={f.k}
                {...up(ready, 0.9 + i * 0.08)}
                whileHover={{ y: -4 }}
                className="rounded-xl border border-[#1f6b47]/70 bg-[#0b2a1c]/70 px-4 py-3 backdrop-blur-md transition-colors hover:border-[#e9c77b]/60"
              >
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#ff5a66]">{f.k}</p>
                <p className="mt-1 text-sm font-semibold text-white">{f.v}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ---------- right: emblem ---------- */}
        <motion.div style={{ y: yEmblem }} className="order-1 flex justify-center lg:order-2">
          <motion.div
            style={{ rotateX: rX, rotateY: rY, transformPerspective: 1000 }}
            className="relative grid aspect-square w-[min(84vw,520px)] place-items-center"
          >
            {/* outer crimson mandala */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={ready ? { opacity: 1, scale: 1, rotate: 360 } : { opacity: 0, scale: 0.8 }}
              transition={{ opacity: { duration: 1.2, delay: 0.2 }, scale: { duration: 1.2, delay: 0.2, ease }, rotate: { duration: 80, repeat: Infinity, ease: "linear" } }}
              className="absolute inset-0"
            >
              <Mandala className="h-full w-full drop-shadow-[0_0_30px_rgba(160,30,40,.5)]" stroke="#8f2630" petals={28} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 0.8, rotate: -360 } : { opacity: 0 }}
              transition={{ opacity: { duration: 1, delay: 0.4 }, rotate: { duration: 50, repeat: Infinity, ease: "linear" } }}
              className="absolute inset-[13%] rounded-full border border-dashed border-[#e9c77b]/40"
            />
            {/* pulsing glow */}
            <motion.div
              className="absolute inset-[18%] rounded-full bg-[#1d8a55]/25 blur-3xl"
              animate={{ scale: [1, 1.12, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* emerald disc */}
            <div className="relative grid aspect-square w-[62%] place-items-center rounded-full border-[5px] border-[#d6b26a] bg-[radial-gradient(circle_at_35%_30%,#1b7a50,#0e4d32_55%,#082f1f)] shadow-[0_0_0_6px_rgba(8,47,31,.9),0_30px_80px_rgba(0,0,0,.6),inset_0_0_60px_rgba(0,0,0,.45)]">
              <span className="pointer-events-none absolute inset-2 rounded-full border border-[#d6b26a]/40" />
              {/* the emblem — same layoutId as the splash, so it flies in from the intro */}
              {ready ? (
                <motion.div layoutId="kbn-emblem" style={{ borderRadius: 9999 }} transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}>
                  <EmblemDisc src={college.logo} size={180} className="!shadow-[0_10px_40px_rgba(0,0,0,.45)] max-sm:!h-[130px] max-sm:!w-[130px]" />
                </motion.div>
              ) : (
                <div className="h-[130px] w-[130px] sm:h-[180px] sm:w-[180px]" />
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

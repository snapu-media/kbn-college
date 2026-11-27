"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";
import { ArrowRight, Play, Award, Users, GraduationCap, MousePointer2 } from "lucide-react";
import { IMG, college, accreditations } from "@/lib/data";
import { Magnetic, Marquee } from "./Effects";

const words1 = ["Where", "a", "Legacy"];
const words2 = ["of", "Learning"];
const words3 = ["Lights", "the", "Future."];

function Word({ children, i, className = "" }) {
  return (
    <span className="inline-block overflow-hidden pb-1 align-bottom">
      <motion.span
        initial={{ y: "110%", rotate: 6 }}
        animate={{ y: 0, rotate: 0 }}
        transition={{ delay: 1.75 + i * 0.07, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={`inline-block ${className}`}
      >
        {children}
      </motion.span>
      &nbsp;
    </span>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.25]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // mouse-driven parallax + spotlight
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const smx = useSpring(mx, { stiffness: 60, damping: 20 });
  const smy = useSpring(my, { stiffness: 60, damping: 20 });
  const cardX = useTransform(smx, [0, 1], [25, -25]);
  const cardY = useTransform(smy, [0, 1], [20, -20]);
  const cardX2 = useTransform(smx, [0, 1], [-35, 35]);
  const cardY2 = useTransform(smy, [0, 1], [-25, 25]);
  const sx = useTransform(smx, (v) => `${v * 100}%`);
  const sy = useTransform(smy, (v) => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${sx} ${sy}, rgba(248,185,58,0.16), transparent 60%)`;

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };

  let i = 0;
  return (
    <section id="top" ref={ref} onMouseMove={onMove} className="noise relative flex min-h-[100svh] flex-col overflow-hidden bg-navy-950 text-white">
      {/* background photo */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMG + "kbn-college-campus.webp"} alt="KBN College campus, Vijayawada" className="h-full w-full object-cover" fetchPriority="high" />
      </motion.div>
      <div className="absolute inset-0 bg-linear-to-b from-navy-950/85 via-navy-950/70 to-navy-950" />
      <div className="absolute inset-0 bg-linear-to-r from-navy-950/90 via-navy-950/40 to-transparent" />
      <div className="grid-pattern absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />

      {/* aurora blobs */}
      <div className="pointer-events-none absolute -left-32 top-1/4 h-[28rem] w-[28rem] animate-blob rounded-full bg-gold-500/25 blur-[110px]" />
      <div className="pointer-events-none absolute -right-20 top-10 h-[24rem] w-[24rem] animate-blob rounded-full bg-navy-400/30 blur-[110px] [animation-delay:-6s]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[20rem] w-[20rem] animate-blob rounded-full bg-crimson-500/20 blur-[120px] [animation-delay:-12s]" />

      <motion.div style={{ y: contentY, opacity: fade }} className="container-x relative z-10 flex flex-1 items-center pb-16 pt-32 md:pt-40">
        <div className="grid w-full items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.7, duration: 0.6 }}
              className="glass-dark inline-flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-xs font-medium sm:text-sm"
            >
              <span className="rounded-full bg-gold-400 px-2.5 py-0.5 text-[11px] font-bold text-navy-950">NAAC A++</span>
              UGC Autonomous · Krishna University
            </motion.div>

            <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.4rem]">
              <span className="block">{words1.map((w) => <Word key={w} i={i++}>{w}</Word>)}</span>
              <span className="block">{words2.map((w) => <Word key={w} i={i++} className="italic text-gradient">{w}</Word>)}</span>
              <span className="block">{words3.map((w) => <Word key={w} i={i++}>{w}</Word>)}</span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.4, duration: 0.8 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
            >
              {college.name} — Vijayawada&apos;s autonomous, NAAC A++ institution since {college.established}, carrying forward over 117 years of
              educational legacy. <span className="italic text-gold-200">&ldquo;{college.motto}&rdquo;</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.6, duration: 0.8 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Magnetic>
                <a href="#programs" className="group inline-flex items-center gap-3 rounded-full bg-gold-400 py-2 pl-6 pr-2 font-semibold text-navy-950 shadow-[0_10px_40px_-10px_rgba(248,185,58,.8)] transition hover:bg-gold-300">
                  Explore Programmes
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-navy-950 text-gold-300 transition group-hover:rotate-[-45deg]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#tour" className="group inline-flex items-center gap-3 rounded-full py-2 pl-2 pr-6 font-medium text-white glass-dark hover:bg-white/15">
                  <span className="relative grid h-10 w-10 place-items-center rounded-full bg-white text-navy-950">
                    <span className="absolute inset-0 animate-ping rounded-full bg-white/50" />
                    <Play className="relative h-4 w-4 fill-current" />
                  </span>
                  Campus Tour
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* floating glass cards */}
          <div className="relative hidden h-[460px] lg:col-span-5 lg:block">
            <motion.div style={{ x: cardX, y: cardY }} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.2, duration: 0.8 }} className="absolute right-0 top-0 w-72">
              <div className="glass-dark animate-float rounded-3xl p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={IMG + "kbn_college_entrance.webp"} alt="KBN College entrance" className="h-44 w-full rounded-2xl object-cover" />
                <div className="flex items-center justify-between px-2 pb-1 pt-3">
                  <div>
                    <p className="text-xs text-white/60">Established</p>
                    <p className="font-display text-2xl">1965</p>
                  </div>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs">KT Road, Kothapeta</span>
                </div>
              </div>
            </motion.div>

            <motion.div style={{ x: cardX2, y: cardY2 }} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.4, duration: 0.8 }} className="absolute left-0 top-48">
              <div className="glass-dark flex items-center gap-4 rounded-2xl p-4 pr-6 [animation-delay:-2s] animate-float">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold-400 text-navy-950"><Award className="h-6 w-6" /></span>
                <div>
                  <p className="font-display text-2xl leading-none">A++</p>
                  <p className="mt-1 text-xs text-white/60">NAAC Accreditation</p>
                </div>
              </div>
            </motion.div>

            <motion.div style={{ x: cardX, y: cardY2 }} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.6, duration: 0.8 }} className="absolute bottom-4 right-10">
              <div className="glass-dark grid grid-cols-2 gap-5 rounded-2xl p-5 [animation-delay:-4s] animate-float">
                <div>
                  <Users className="h-5 w-5 text-gold-300" />
                  <p className="mt-2 font-display text-2xl">3000+</p>
                  <p className="text-xs text-white/60">Students</p>
                </div>
                <div>
                  <GraduationCap className="h-5 w-5 text-gold-300" />
                  <p className="mt-2 font-display text-2xl">511+</p>
                  <p className="text-xs text-white/60">Placed in 2025</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* scroll cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-24 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/60 md:flex"
      >
        <MousePointer2 className="h-4 w-4" />
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-white/20">
          <motion.span animate={{ y: [-40, 40] }} transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }} className="absolute inset-x-0 h-4 bg-gold-400" />
        </span>
      </motion.a>

      {/* accreditation strip */}
      <div className="relative z-10 border-t border-white/10 bg-white/[0.04] py-4 backdrop-blur-md">
        <Marquee duration={35}>
          {accreditations.map((a) => (
            <span key={a} className="mx-8 flex items-center gap-3 whitespace-nowrap text-sm font-medium text-white/75">
              <span className="text-gold-400">✦</span> {a}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

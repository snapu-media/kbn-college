"use client";
import { useRef } from "react";
import {
  motion, useScroll, useTransform, useSpring, useVelocity, 
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { fest, tracks, totalEvents } from "../event/data";
import { BrandIcon } from "../Icon";

const ease = [0.22, 1, 0.36, 1];

/* =====================================================================
   2. NUMBER ROWS — giant rows slide with scroll and lean with scroll speed
   ===================================================================== */
export function NumberRows() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const { scrollY } = useScroll();
  const vel = useVelocity(scrollY);
  const smooth = useSpring(vel, { stiffness: 300, damping: 50 });
  const skew = useTransform(smooth, [-2500, 0, 2500], [10, 0, -10]);
  const x1 = useTransform(scrollYProgress, [0, 1], ["5%", "-40%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-40%", "5%"]);

  const rowA = [["02", "Days"], ["08", "Tracks"], [String(totalEvents), "Events"], ["01", "Stage"]];
  const Row = ({ items, outline }) => (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {[...items, ...items].map(([num, label], i) => (
        <span key={i} className="flex items-center gap-8 whitespace-nowrap">
          <span className={`font-anton text-[22vw] leading-none sm:text-[16vw] ${outline ? "text-transparent [-webkit-text-stroke:2px_#f2ede4]" : "text-[#f2ede4]"}`}>{num}</span>
          <span className="font-editorial text-[7vw] italic text-[#ff4d1c] sm:text-[5vw]">{label}</span>
          <span className="text-[5vw] text-[#f2ede4]/40">✺</span>
        </span>
      ))}
    </div>
  );

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#111] py-16 sm:py-24">
      <motion.div style={{ x: x1, skewX: skew }} className="flex will-change-transform">
        <Row items={rowA} />
      </motion.div>
      <motion.div style={{ x: x2, skewX: skew }} className="mt-2 flex will-change-transform">
        <Row items={[...rowA].reverse()} outline />
      </motion.div>
    </section>
  );
}

/* =====================================================================
   6. FINAL CTA — an ink circle grows with scroll and swallows the screen
   ===================================================================== */
export function FinalCTA() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scale = useTransform(scrollYProgress, [0.05, 0.55], [0, 1]);
  const textScale = useTransform(scrollYProgress, [0, 0.55], [1, 0.82]);
  const textOpacity = useTransform(scrollYProgress, [0.5, 0.62], [1, 0]);
  const ctaOpacity = useTransform(scrollYProgress, [0.6, 0.75], [0, 1]);
  const ctaY = useTransform(scrollYProgress, [0.6, 0.75], [60, 0]);

  return (
    <section id="register" ref={ref} className="relative h-[280vh] bg-[#f2ede4]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <motion.div
          style={{ scale }}
          className="absolute left-1/2 top-1/2 h-[250vmax] w-[250vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#111] will-change-transform"
        />
        <motion.h2
          style={{ scale: textScale, opacity: textOpacity }}
          className="relative px-4 text-center font-anton text-[17vw] uppercase leading-[0.85] text-white mix-blend-difference sm:text-[14vw]"
        >
          See you
          <br />
          <span className="font-editorial normal-case italic">on</span> stage
        </motion.h2>

        <motion.div style={{ opacity: ctaOpacity, y: ctaY }} className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-[#f2ede4]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#f2ede4]/60">( 05 ) — Your pass</p>
          <h3 className="mt-4 font-anton text-[13vw] uppercase leading-[0.85] sm:text-[8vw]">
            Register <span className="font-editorial normal-case italic text-[#ff4d1c]">now</span>
          </h3>
          <p className="mt-4 max-w-md text-sm text-[#f2ede4]/70 sm:text-base">
            {fest.dates} · {fest.venue}. One form for all {tracks.length} tracks.
          </p>
          <div className="mt-8 flex flex-col items-center gap-6 sm:flex-row">
            <a
              href={fest.register}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-full bg-[#ff4d1c] px-10 py-5 font-anton text-2xl uppercase tracking-wide text-[#111]"
              data-c="Let's go"
            >
              <span className="relative z-10 flex items-center gap-2">Get your pass <ArrowUpRight className="h-6 w-6 transition-transform group-hover:rotate-45" /></span>
              <span className="absolute inset-0 translate-y-full rounded-full bg-[#f2ede4] transition-transform duration-500 group-hover:translate-y-0" />
            </a>
            <div className="flex items-center gap-3 rounded-2xl border border-[#f2ede4]/20 p-2 pr-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={fest.qr} alt="Scan to register for UDBHAV 2027" loading="lazy" className="h-20 w-20 rounded-xl bg-white object-contain p-1" />
              <span className="text-left text-xs uppercase tracking-[0.2em] text-[#f2ede4]/70">Scan<br />to register</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* =====================================================================
   7. FOOTER — letters fill on hover
   ===================================================================== */
export function Footer2() {
  return (
    <footer className="relative overflow-hidden bg-[#111] px-4 pb-8 pt-20 text-[#f2ede4] sm:px-8">
      <div className="grid gap-10 sm:grid-cols-3">
        <div>
          <p className="font-editorial text-3xl italic">Scene 01 · Emergence</p>
          <p className="mt-3 text-sm text-[#f2ede4]/60">{fest.level} by Kakaraparti Bhavanarayana College (Autonomous), Vijayawada.</p>
        </div>
        <div className="text-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#f2ede4]/50">When & where</p>
          <p className="mt-3">{fest.dates}</p>
          <p>{fest.venue}</p>
        </div>
        <div className="text-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#f2ede4]/50">Follow</p>
          <div className="mt-3 flex gap-2">
            {[["instagram", fest.instagram], ["youtube", fest.youtube]].map(([n, h]) => (
              <a key={n} href={h} target="_blank" rel="noopener noreferrer" aria-label={n} className="grid h-11 w-11 place-items-center rounded-full border border-[#f2ede4]/25 transition hover:bg-[#ff4d1c] hover:text-[#111]">
                <BrandIcon name={n} className="h-4 w-4" />
              </a>
            ))}
            <a href="/" className="ml-2 self-center underline underline-offset-4">kbncollege.ac.in</a>
          </div>
          <p className="mt-3 text-[#f2ede4]/50">#kbncollege</p>
        </div>
      </div>

      <div className="mt-16 flex select-none justify-between font-anton text-[24vw] uppercase leading-[0.8] lg:text-[23vw]">
        {fest.name.split("").map((ch, i) => (
          <span
            key={i}
            className="text-transparent transition-colors duration-300 [-webkit-text-stroke:1.5px_#f2ede4] hover:text-[#ff4d1c] hover:[-webkit-text-stroke-color:#ff4d1c]"
          >
            {ch}
          </span>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap justify-between gap-2 border-t border-[#f2ede4]/15 pt-5 text-xs text-[#f2ede4]/50">
        <span>© {new Date().getFullYear()} KBN College · UDBHAV {fest.year}</span>
        <span>Supported by {fest.sponsor}</span>
      </div>
    </footer>
  );
}

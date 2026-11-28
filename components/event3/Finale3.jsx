"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, ArrowUpRight } from "lucide-react";
import { fest, tracks, coordinators } from "../event/data";
import { BrandIcon } from "../Icon";
import { burst } from "./confetti";

const initials = (name) =>
  name.replace(/^(Sri|Dr|Smt)\.?\s*/i, "").split(/[\s.]+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 3);

const PHOTO = [
  "linear-gradient(140deg,#9b5cff,#ff3d9a)",
  "linear-gradient(140deg,#2de2e6,#2563eb)",
  "linear-gradient(140deg,#c6ff00,#0d9488)",
];
const TILT = [-6, 4, -3];

/* =====================================================================
   HOSTS — polaroids pegged to a string. They swing in from the pegs,
   straighten and lift on hover.
   ===================================================================== */
export function Hosts() {
  return (
    <section id="hosts" className="relative overflow-hidden bg-[#12002b] px-4 py-20 text-white sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#ff3d9a]">The people behind it</p>
          <h2 className="mt-3 text-5xl font-extrabold leading-[0.9] tracking-[-0.05em] sm:text-7xl lg:text-8xl">
            Your <span className="inline-block -rotate-2 rounded-2xl bg-[#2de2e6] px-3 text-[#12002b]">hosts</span>
          </h2>
        </div>

        <div className="relative mt-14">
          {/* string */}
          <svg className="absolute inset-x-0 top-0 hidden h-16 w-full md:block" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden>
            <path d="M0,8 Q500,70 1000,8" fill="none" stroke="#fff6e5" strokeOpacity=".5" strokeWidth="2" />
          </svg>
          <div className="relative grid gap-10 pt-4 sm:grid-cols-2 md:grid-cols-3 md:gap-6 md:pt-10">
            {coordinators.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ rotate: TILT[i] * 4, y: -40, opacity: 0 }}
                whileInView={{ rotate: TILT[i], y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ type: "spring", stiffness: 90, damping: 8, delay: i * 0.12 }}
                whileHover={{ rotate: 0, y: -10, scale: 1.04, transition: { type: "spring", stiffness: 300, damping: 15 } }}
                className={`relative mx-auto w-full max-w-[300px] origin-top ${i === 1 ? "md:mt-8" : ""}`}
                data-hover
              >
                {/* peg */}
                <span className="absolute -top-4 left-1/2 z-10 h-9 w-4 -translate-x-1/2 rounded-sm bg-[#d9a066] shadow-[inset_-2px_0_0_rgba(0,0,0,.2)]" />
                <div className="rounded-md bg-[#fff6e5] p-3 pb-5 text-[#12002b] shadow-[0_25px_45px_-20px_rgba(0,0,0,.8)]">
                  <div className="relative grid aspect-square place-items-center overflow-hidden rounded-sm" style={{ background: PHOTO[i % 3] }}>
                    <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_30%_25%,#fff,transparent_40%)]" />
                    <span className="relative text-7xl font-extrabold tracking-[-0.05em] text-white drop-shadow-[0_4px_0_rgba(18,0,43,.35)]">{initials(c.name)}</span>
                    <span className="absolute bottom-2 right-2 rounded-full bg-[#12002b] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[#c6ff00]">Co-ordinator</span>
                  </div>
                  <p className="mt-3 text-xl font-extrabold leading-tight tracking-tight">{c.name}</p>
                  <p className="text-sm font-semibold italic text-[#12002b]/60">{c.role} · UDBHAV 2027</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
          <span className="text-sm font-bold text-white/70">Questions? Call the fest desk</span>
          {fest.phones.map((p) => (
            <a key={p} href={`tel:+91${p}`} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-extrabold text-[#12002b] transition hover:-rotate-2 hover:bg-[#c6ff00]">
              <Phone className="h-4 w-4" /> {p}
            </a>
          ))}
        </div>
      </div>

      {/* sponsor */}
      <div className="mt-20 -rotate-2 scale-105 bg-[#ffe14d] py-4 text-[#12002b]">
        <div className="flex w-max whitespace-nowrap text-2xl font-extrabold uppercase tracking-tight sm:text-4xl" style={{ animation: "e3-tape 26s linear infinite" }}>
          {[0, 1].map((h) => (
            <span key={h} className="flex">
              {Array.from({ length: 6 }).map((_, k) => <span key={k} className="px-6">Supported by {fest.sponsor} ✦</span>)}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   FINALE — "SEE YOU THERE" grows as you scroll in, then a big pass
   button with a spinning text ring. Clicking pops confetti.
   ===================================================================== */
export function Finale() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.55, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 0]);
  const pop = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, { count: 60, power: 1.2 });
  };

  return (
    <section id="register" ref={ref} className="relative overflow-hidden bg-[#c6ff00] px-4 pb-24 pt-24 text-[#12002b] sm:px-6 sm:pt-32">
      <style>{`@keyframes e3-ring { to { transform: rotate(360deg) } }`}</style>
      <motion.h2 style={{ scale, rotate }} className="text-center text-[19vw] font-extrabold leading-[0.82] tracking-[-0.07em] will-change-transform lg:text-[15rem]">
        SEE YOU<br /><span className="text-[#ff3d9a] [text-shadow:0_0.04em_0_#12002b]">THERE!</span>
      </motion.h2>
      <p className="mx-auto mt-6 max-w-md text-center text-lg font-bold">{fest.dates} · {fest.venue}. One form registers you for any of the {tracks.length} tracks.</p>

      <div className="mt-12 flex flex-col items-center justify-center gap-10 sm:flex-row">
        <a href={fest.register} target="_blank" rel="noopener noreferrer" onClick={pop} className="group relative grid h-56 w-56 place-items-center sm:h-64 sm:w-64" data-noconfetti>
          <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" style={{ animation: "e3-ring 14s linear infinite" }} aria-hidden>
            <defs><path id="e3ring" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" /></defs>
            <text fontSize="15" fontWeight="800" letterSpacing="3" fill="#12002b">
              <textPath href="#e3ring">GRAB YOUR PASS ✦ UDBHAV 2027 ✦ 7 & 8 JAN ✦ </textPath>
            </text>
          </svg>
          <span className="grid h-32 w-32 place-items-center rounded-full bg-[#12002b] text-[#c6ff00] shadow-[0_8px_0_#ff3d9a] transition duration-300 group-hover:scale-110 group-active:translate-y-1 group-active:shadow-[0_3px_0_#ff3d9a] sm:h-36 sm:w-36">
            <ArrowUpRight className="h-14 w-14 transition-transform duration-300 group-hover:rotate-45" />
          </span>
        </a>
        <div className="flex items-center gap-4 rounded-[28px] bg-white p-3 pr-6 shadow-[6px_6px_0_#12002b]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={fest.qr} alt="Scan to register for UDBHAV 2027" loading="lazy" className="h-28 w-28 rounded-2xl bg-white object-contain" />
          <div>
            <p className="text-xl font-extrabold leading-tight">Scan &<br />register</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-[#12002b]/60">Google Form</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer3() {
  return (
    <footer className="relative bg-[#12002b] px-4 pb-8 pt-16 text-white sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-3">
        <div>
          <p className="text-3xl font-extrabold tracking-[-0.04em]">udbhav<span className="text-[#c6ff00]">.</span><span className="text-[#ff3d9a]">27</span></p>
          <p className="mt-2 text-sm text-white/60">{fest.level} by Kakaraparti Bhavanarayana College (Autonomous), Vijayawada.</p>
        </div>
        <div className="text-sm">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/40">When & where</p>
          <p className="mt-2 font-bold">{fest.dates}</p>
          <p className="text-white/70">{fest.venue}</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/40">Follow the fest</p>
          <div className="mt-3 flex items-center gap-2">
            {[["instagram", fest.instagram, "#ff3d9a"], ["youtube", fest.youtube, "#ff8a00"]].map(([n, h, c]) => (
              <a key={n} href={h} target="_blank" rel="noopener noreferrer" aria-label={n} className="grid h-12 w-12 place-items-center rounded-full bg-white/10 transition hover:-rotate-12 hover:text-[#12002b]" style={{ "--c": c }} onMouseEnter={(e) => (e.currentTarget.style.background = c)} onMouseLeave={(e) => (e.currentTarget.style.background = "")}>
                <BrandIcon name={n} className="h-5 w-5" />
              </a>
            ))}
            <a href="/" className="ml-2 text-sm font-bold underline underline-offset-4">kbncollege.ac.in</a>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl gap-1.5">
        {tracks.map((t) => <span key={t.code} className="h-2 flex-1 rounded-full" style={{ background: t.from }} />)}
      </div>
      <div className="mx-auto mt-4 flex max-w-6xl flex-wrap justify-between gap-2 text-xs text-white/40">
        <span>© {new Date().getFullYear()} KBN College · UDBHAV {fest.year}</span>
        <span>#kbncollege · Scene 01 · Emergence</span>
      </div>
    </footer>
  );
}

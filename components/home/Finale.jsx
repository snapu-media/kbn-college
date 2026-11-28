"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowUp, Phone, Play, Plus, MapPin } from "lucide-react";
import { useLenis } from "lenis/react";
import { BrandIcon } from "@/components/Icon";
import { college, socials, faqs, nav } from "@/lib/data";
import { Kicker, Rise, Magnet, ease } from "./fx";

const TOUR = "_Y0V2HopPV0";

/* ================= TOUR — frame grows to full width ================= */
export function Tour() {
  const ref = useRef(null);
  const [play, setPlay] = useState(false);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(p, [0, 1], [0.72, 1]);
  const radius = useTransform(p, [0, 1], [60, 28]);
  return (
    <section id="tour" ref={ref} className="relative bg-[#030b1f] px-3 pb-24 pt-10 text-white sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 px-1">
          <div>
            <Kicker n="11" light>Campus tour</Kicker>
            <Rise lines={[<span key="w">Walk the <span className="font-editorial normal-case italic text-[#8cc8ff]">campus</span></span>]} className="mt-3 font-anton text-[12vw] uppercase leading-[0.9] sm:text-7xl" />
          </div>
          <p className="max-w-xs text-sm text-white/60">A few minutes inside KBN — from the gates on KT Road to the labs and grounds.</p>
        </div>
        <motion.div style={{ scale, borderRadius: radius }} className="relative aspect-video overflow-hidden bg-[#0a2a66] will-change-transform">
          {play ? (
            <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${TOUR}?autoplay=1&rel=0`} title="KBN College campus tour" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
          ) : (
            <button onClick={() => setPlay(true)} className="group absolute inset-0" data-c="Play" aria-label="Play campus tour video">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://i.ytimg.com/vi/${TOUR}/maxresdefault.jpg`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-90" />
              <span className="absolute inset-0 bg-gradient-to-t from-[#030b1f]/80 via-transparent to-[#030b1f]/30" />
              <span className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#0a2a66] transition-transform duration-500 group-hover:scale-110 sm:h-28 sm:w-28">
                <span className="absolute inset-0 animate-ping rounded-full bg-white/40" />
                <Play className="relative ml-1 h-7 w-7 fill-current sm:h-9 sm:w-9" />
              </span>
              <span className="absolute bottom-4 left-5 font-anton text-xl uppercase sm:bottom-8 sm:left-8 sm:text-4xl">Campus tour · KBN</span>
            </button>
          )}
        </motion.div>
      </div>
    </section>
  );
}

/* ================= FAQ ================= */
export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="relative bg-[#f5f9ff] px-4 py-24 text-[#0a2a66] sm:px-10 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Kicker n="12">Questions</Kicker>
          <Rise lines={["Asked", <span key="o" className="font-editorial normal-case italic text-[#2f7bff]">often</span>]} className="mt-3 font-anton text-[17vw] uppercase leading-[0.86] sm:text-8xl" />
          <a href={college.phoneHref} className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0a2a66] px-6 py-3 text-sm font-semibold text-white" data-c="Call"><Phone className="h-4 w-4" /> {college.phone}</a>
        </div>
        <div className="min-w-0">
          {faqs.map((f, i) => (
            <motion.div key={f.q} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease, delay: i * 0.05 }} className="border-b border-[#0a2a66]/15">
              <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center gap-5 py-6 text-left">
                <span className="font-anton text-sm text-[#2f7bff]">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 text-lg font-semibold sm:text-xl">{f.q}</span>
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#0a2a66]/20 transition-all duration-300 ${open === i ? "rotate-45 bg-[#0a2a66] text-white" : ""}`}><Plus className="h-4 w-4" /></span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                    <p className="pb-6 pl-10 text-[#0a2a66]/70">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= FINAL CTA — blue circle swallows the screen ================= */
export function FinalCTA() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scale = useTransform(p, [0.05, 0.55], [0, 1]);
  const tScale = useTransform(p, [0, 0.55], [1, 0.82]);
  const tOp = useTransform(p, [0.5, 0.62], [1, 0]);
  const cOp = useTransform(p, [0.6, 0.75], [0, 1]);
  const cY = useTransform(p, [0.6, 0.75], [60, 0]);
  const cEvents = useTransform(p, (v) => (v > 0.62 ? "auto" : "none"));
  const tCol = useTransform(p, [0.12, 0.3], ["#0a2a66", "#ffffff"]);
  return (
    <section id="admissions" ref={ref} className="relative h-[280vh] bg-[#eaf3ff]">
      <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden">
        <motion.div style={{ scale }} className="absolute left-1/2 top-1/2 h-[250vmax] w-[250vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#1747c9_0%,#0a2a66_35%,#030b1f_70%)] will-change-transform" />
        <motion.h2 style={{ scale: tScale, opacity: tOp, color: tCol }} className="relative px-4 text-center font-anton text-[17vw] uppercase leading-[0.85] sm:text-[14vw]">
          See you<br /><span className="font-editorial normal-case italic text-[#2f7bff]">on</span> campus
        </motion.h2>
        <motion.div style={{ opacity: cOp, y: cY, pointerEvents: cEvents }} className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/60">( 13 ) — Admissions 2026</p>
          <h3 className="mt-4 font-anton text-[15vw] uppercase leading-[0.85] sm:text-[8vw]">Apply <span className="font-editorial normal-case italic text-[#8cc8ff]">now</span></h3>
          <p className="mt-4 max-w-md text-sm text-white/70 sm:text-base">Admissions are open for UG and PG programmes at {college.name} — NAAC A++, autonomous since 2010.</p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
            <Magnet>
              <a href={college.whatsapp} target="_blank" rel="noopener noreferrer" className="group relative inline-flex overflow-hidden rounded-full bg-[#8cc8ff] px-9 py-5 font-anton text-2xl uppercase tracking-wide text-[#030b1f]" data-c="Let's go">
                <span className="relative z-10 flex items-center gap-2"><BrandIcon name="whatsapp" className="h-5 w-5" /> Enquire on WhatsApp</span>
                <span className="absolute inset-0 translate-y-full rounded-full bg-white transition-transform duration-500 group-hover:translate-y-0" />
              </a>
            </Magnet>
            <a href={college.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 text-sm font-semibold transition hover:bg-white hover:text-[#0a2a66]" data-c="Call"><Phone className="h-4 w-4" /> {college.phone}</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ================= FOOTER — outline letters fill on hover ================= */
const fix = (h) => (h?.startsWith("/#") ? h.slice(1) : h);

export function Footer() {
  const cols = nav.filter((n) => n.children?.length).slice(0, 2);
  return (
    <footer id="contact" className="relative overflow-hidden bg-[#030b1f] px-4 pb-8 pt-20 text-white sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.3fr)]">
        <div>
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={college.logo} alt="KBN College logo" className="h-12 w-12 rounded-full bg-white object-contain p-1" />
            <p className="font-anton text-2xl uppercase">KBN College</p>
          </div>
          <p className="mt-4 font-editorial text-2xl italic text-[#8cc8ff]">{college.motto}</p>
          <p className="text-sm text-white/55">{college.mottoMeaning}</p>
          <div className="mt-5 flex gap-2">
            {socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition hover:border-[#2f7bff] hover:bg-[#2f7bff]" data-c={s.name}>
                <BrandIcon name={s.icon} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.label} className="text-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/45">{c.label}</p>
            <ul className="mt-4 space-y-2">
              {c.children.slice(0, 7).map((l) => (
                <li key={l.label}><a href={fix(l.href)} className="text-white/75 transition hover:text-[#8cc8ff]">{l.label}</a></li>
              ))}
            </ul>
          </div>
        ))}
        <div className="text-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/45">Visit</p>
          <p className="mt-4 flex gap-2 text-white/75"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8cc8ff]" />{college.address}</p>
          <a href={college.phoneHref} className="mt-3 flex items-center gap-2 text-white/75 hover:text-[#8cc8ff]"><Phone className="h-4 w-4 text-[#8cc8ff]" />{college.phone}</a>
          <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
            <iframe title="KBN College on the map" src={college.mapEmbed} loading="lazy" className="h-40 w-full grayscale invert-[.9] hue-rotate-180" />
          </div>
        </div>
      </div>

      <div className="mt-16 flex select-none justify-between font-anton text-[15vw] uppercase leading-[0.8]">
        {"KBN·COLLEGE".split("").map((ch, i) => (
          <span key={i} className="text-transparent transition-colors duration-300 [-webkit-text-stroke:1.5px_rgba(255,255,255,.7)] hover:text-[#2f7bff] hover:[-webkit-text-stroke-color:#2f7bff]">{ch}</span>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap justify-between gap-2 border-t border-white/10 pt-5 text-xs text-white/45">
        <span>© {new Date().getFullYear()} {college.name} (Autonomous), Vijayawada</span>
        <span>Est. {college.established} · {college.society}</span>
      </div>
    </footer>
  );
}

/* ================= FLOATING buttons ================= */
export function Floating() {
  const lenis = useLenis();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 1.2);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {show && (
          <motion.button key="top" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} onClick={() => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: "smooth" }))}
            className="grid h-12 w-12 place-items-center rounded-full bg-white text-[#0a2a66] shadow-[0_10px_30px_-8px_rgba(3,11,31,.5)]" aria-label="Back to top" data-c="Top">
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
      <a href={college.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="grid h-12 w-12 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-8px_rgba(3,11,31,.5)] transition hover:scale-110" data-c="Chat">
        <BrandIcon name="whatsapp" className="h-5 w-5" />
      </a>
    </div>
  );
}

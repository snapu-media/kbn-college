"use client";
import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useSpring } from "framer-motion";
import { useLenis } from "lenis/react";
import { ArrowUpRight } from "lucide-react";
import { BrandIcon } from "@/components/Icon";
import { college, nav, socials } from "@/lib/data";
import { Magnet, ease } from "./fx";

const QUICK = [["Story", "#story"], ["Programmes", "#programs"], ["Campus", "#campus"], ["Placements", "#placements"], ["Gallery", "#gallery"], ["Life", "#life"]];
const fix = (h) => (h.startsWith("/#") ? h.slice(1) : h);

export default function Nav({ ready }) {
  const lenis = useLenis();
  const { scrollY, scrollYProgress } = useScroll();
  const prog = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(null);

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > prev && v > 400 && !open);
  });

  const go = (e, href) => {
    const h = fix(href);
    if (h.startsWith("#") && h.length > 1) {
      e.preventDefault(); setOpen(false);
      const el = document.querySelector(h);
      if (el) setTimeout(() => (lenis ? lenis.scrollTo(el, { offset: -20, duration: 1.8 }) : el.scrollIntoView({ behavior: "smooth" })), open ? 450 : 0);
    } else setOpen(false);
  };
  const ext = (h) => (h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

  return (
    <>
      <motion.header
        initial={{ y: -110 }} animate={ready ? { y: hidden ? -110 : 0 } : {}} transition={{ duration: 0.7, ease }}
        className="fixed inset-x-0 top-0 z-[120] px-3 pt-3 sm:px-5 sm:pt-4"
      >
        <nav className="relative mx-auto flex max-w-7xl items-center justify-between gap-3 overflow-hidden rounded-full border border-white/40 bg-white/85 py-1.5 pl-1.5 pr-1.5 shadow-[0_12px_40px_-18px_rgba(3,11,31,.45)] backdrop-blur-xl">
          <a href="#top" onClick={(e) => go(e, "#top")} className="flex items-center gap-2.5 pr-2" data-c="Top">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#0a2a66] font-anton text-sm tracking-wide text-white">KBN</span>
            <span className="hidden leading-none sm:block">
              <span className="block font-anton text-lg uppercase tracking-wide text-[#0a2a66]">KBN College</span>
              <span className="block text-[9px] font-bold uppercase tracking-[0.22em] text-[#0a2a66]/50">Autonomous · NAAC A++</span>
            </span>
          </a>
          <ul className="hidden items-center lg:flex" onMouseLeave={() => setHover(null)}>
            {QUICK.map(([l, h]) => (
              <li key={h} className="relative">
                <a href={h} onClick={(e) => go(e, h)} onMouseEnter={() => setHover(h)} className="relative z-10 block px-4 py-2 text-sm font-semibold text-[#0a2a66]/75 transition-colors hover:text-white">{l}</a>
                {hover === h && <motion.span layoutId="hm-nav" className="absolute inset-0 rounded-full bg-[#1747c9]" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-1.5">
            <Magnet strength={0.3}>
              <a href="#admissions" onClick={(e) => go(e, "#admissions")} className="hidden rounded-full bg-[#2f7bff] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0a2a66] sm:block">Apply 2026</a>
            </Magnet>
            <button onClick={() => setOpen((o) => !o)} aria-label="Menu" className="relative z-10 flex h-10 items-center gap-2 rounded-full bg-[#0a2a66] px-4 text-sm font-bold text-white">
              <span className="relative block h-2.5 w-4">
                <motion.span animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} className="absolute left-0 top-0 h-0.5 w-4 rounded bg-white" />
                <motion.span animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} className="absolute bottom-0 left-0 h-0.5 w-4 rounded bg-white" />
              </span>
              <span className="hidden sm:inline">{open ? "Close" : "Menu"}</span>
            </button>
          </div>
          <motion.span style={{ scaleX: prog }} className="absolute inset-x-6 bottom-0 h-[2px] origin-left rounded-full bg-gradient-to-r from-[#2f7bff] to-[#8cc8ff]" />
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 96% 4%)" }} animate={{ clipPath: "circle(150% at 96% 4%)" }} exit={{ clipPath: "circle(0% at 96% 4%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            data-lenis-prevent
            className="fixed inset-0 z-[110] overflow-y-auto bg-[#0a2a66] px-5 pb-10 pt-28 text-white sm:px-10"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(47,123,255,.45),transparent_55%)]" />
            <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.3fr_1fr]">
              <ul>
                {nav.map((n, i) => (
                  <li key={n.label} className="overflow-hidden border-b border-white/10">
                    <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ delay: 0.25 + i * 0.05, duration: 0.7, ease }} className="flex flex-wrap items-baseline gap-x-6 gap-y-1 py-3">
                      <a href={fix(n.href)} onClick={(e) => go(e, n.href)} className="group flex items-baseline gap-3 font-anton text-[13vw] uppercase leading-[0.95] sm:text-6xl lg:text-7xl" data-c="Go">
                        <span className="font-editorial text-base normal-case italic text-[#8cc8ff]">0{i + 1}</span>
                        <span className="transition-colors group-hover:text-[#8cc8ff]">{n.label}</span>
                      </a>
                      {n.children && (
                        <span className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-white/55">
                          {n.children.map((c) => <a key={c.label} href={fix(c.href)} onClick={(e) => go(e, c.href)} {...ext(c.href)} className="hover:text-white">{c.label}</a>)}
                        </span>
                      )}
                    </motion.div>
                  </li>
                ))}
              </ul>
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.7 }} className="self-end">
                <p className="font-editorial text-3xl italic text-[#8cc8ff]">&ldquo;{college.motto}&rdquo;</p>
                <p className="mt-2 text-white/60">{college.mottoMeaning}</p>
                <p className="mt-8 text-sm text-white/60">{college.address}</p>
                <a href={college.phoneHref} className="mt-2 block font-anton text-3xl tracking-wide">{college.phone}</a>
                <div className="mt-6 flex gap-2">
                  {socials.map((s) => (
                    <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="grid h-11 w-11 place-items-center rounded-full border border-white/25 transition hover:bg-white hover:text-[#0a2a66]"><BrandIcon name={s.icon} className="h-4 w-4" /></a>
                  ))}
                </div>
                <a href="#admissions" onClick={(e) => go(e, "#admissions")} className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#8cc8ff] px-7 py-4 font-anton text-xl uppercase tracking-wide text-[#030b1f]">Apply now <ArrowUpRight className="h-5 w-5" /></a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

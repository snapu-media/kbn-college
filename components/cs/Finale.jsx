"use client";
import { useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Award, CalendarDays, Code2, Leaf, Cpu, BookOpen, ArrowUpRight, Phone, MapPin } from "lucide-react";
import { Eyebrow, Lines, Magnet, Spot, ease } from "./ui";
import { wins, dept } from "./data";

const ICONS = { award: Award, event: CalendarDays, code: Code2, leaf: Leaf, cpu: Cpu, book: BookOpen };
const COL = [["#22d3ee", "34,211,238"], ["#a3e635", "163,230,53"], ["#a78bfa", "167,139,250"], ["#f472b6", "244,114,182"], ["#fbbf24", "251,191,36"], ["#3b82f6", "59,130,246"]];
const SPANS = ["lg:col-span-2 lg:row-span-2", "", "", "lg:col-span-2", "", ""];

export function Wins() {
  return (
    <section className="relative bg-[#05060a] px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Eyebrow color="#fbbf24">Highlights</Eyebrow>
        <Lines lines={["Proud", "moments."]} className="text-5xl font-semibold leading-[0.95] tracking-[-0.045em] text-white sm:text-7xl" />
        <motion.div
          initial="hide" whileInView="show" viewport={{ once: true, margin: "-10% 0px" }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          className="mt-14 grid auto-rows-[minmax(190px,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {wins.map((w, i) => {
            const I = ICONS[w.k] || Award;
            const [c, rgb] = COL[i % COL.length];
            const big = i === 0;
            return (
              <motion.div key={w.t} variants={{ hide: { opacity: 0, y: 50, scale: 0.95 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease } } }} className={SPANS[i]}>
                <Spot color={rgb} className="flex h-full flex-col justify-between rounded-[24px] border border-white/10 bg-[#0b0d14] p-6 transition-colors hover:border-white/20 sm:p-7">
                  <span className="relative grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-500 group-hover/spot:-rotate-12 group-hover/spot:scale-110" style={{ background: c + "1a", color: c }}><I className="h-6 w-6" /></span>
                  <div className="relative mt-8">
                    <p className={`font-semibold tracking-tight text-white ${big ? "text-4xl sm:text-5xl" : "text-xl sm:text-2xl"}`}>{w.t}</p>
                    <p className={`mt-2 text-white/55 ${big ? "max-w-md text-base" : "text-sm"}`}>{w.d}</p>
                  </div>
                </Spot>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* Big closing line whose letters lift toward the cursor. */
function ReactiveText({ text, className }) {
  const wrap = useRef(null);
  useEffect(() => {
    const el = wrap.current;
    if (!el || window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    const letters = [...el.querySelectorAll("[data-l]")];
    let raf = 0, mx = -9999, my = -9999;
    const apply = () => {
      raf = 0;
      for (const l of letters) {
        const r = l.getBoundingClientRect();
        const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
        const k = Math.max(0, 1 - d / 260);
        l.style.transform = `translateY(${-k * 28}px) scale(${1 + k * 0.18})`;
        l.style.color = k > 0.05 ? `color-mix(in srgb, #22d3ee ${Math.round(k * 100)}%, #ffffff)` : "";
      }
    };
    const mv = (e) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(apply); };
    const out = () => { mx = my = -9999; if (!raf) raf = requestAnimationFrame(apply); };
    el.addEventListener("pointermove", mv);
    el.addEventListener("pointerleave", out);
    return () => { el.removeEventListener("pointermove", mv); el.removeEventListener("pointerleave", out); cancelAnimationFrame(raf); };
  }, []);
  const inView = useInView(wrap, { once: true, margin: "-15% 0px" });
  return (
    <p ref={wrap} className={className} aria-label={text}>
      {text.split(" ").map((w, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap">
          {w.split("").map((ch, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: "105%" }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.9, ease, delay: wi * 0.12 + i * 0.03 }}
              >
                <span data-l className="inline-block transition-[transform,color] duration-200 ease-out will-change-transform">{ch}</span>
              </motion.span>
            </span>
          ))}
          {wi < text.split(" ").length - 1 && <span className="inline-block w-[0.25em]" />}
        </span>
      ))}
    </p>
  );
}

export function CTA() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const glow = useTransform(p, [0, 1], [0.2, 1]);
  return (
    <section ref={ref} className="relative overflow-hidden bg-[#05060a] px-5 pb-28 pt-20 sm:px-8 sm:pb-40 sm:pt-28">
      <motion.div style={{ opacity: glow }} className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-[radial-gradient(ellipse_at_50%_100%,rgba(34,211,238,.22),rgba(167,139,250,.12)_40%,transparent_70%)]" />
      <div className="relative mx-auto max-w-6xl text-center">
        <p className="cs-mono text-xs uppercase tracking-[0.3em] text-white/50">Admissions open · {new Date().getFullYear()}</p>
        <ReactiveText text="Let's build what's next." className="mt-6 text-[15vw] font-semibold leading-[0.95] tracking-[-0.055em] text-white sm:text-[10vw] lg:text-[9rem]" />
        <p className="mx-auto mt-8 max-w-lg text-white/60">Join the Department of Computer Science & Applications at KBN College — and graduate as a software professional.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Magnet strength={0.4}>
            <a href={dept.admissions} target="_blank" rel="noopener noreferrer" className="group relative flex h-36 w-36 flex-col items-center justify-center overflow-hidden rounded-full bg-[#22d3ee] text-[#05060a] sm:h-44 sm:w-44">
              <span className="absolute inset-0 translate-y-full rounded-full bg-white transition-transform duration-500 ease-out group-hover:translate-y-0" />
              <span className="relative text-lg font-semibold">Apply now</span>
              <ArrowUpRight className="relative mt-1 h-6 w-6 transition-transform duration-500 group-hover:rotate-45" />
            </a>
          </Magnet>
          <Magnet strength={0.4}>
            <a href={`tel:${dept.phone.replace(/\s/g, "")}`} className="group relative flex h-36 w-36 flex-col items-center justify-center overflow-hidden rounded-full border border-white/20 text-white sm:h-44 sm:w-44">
              <span className="absolute inset-0 translate-y-full rounded-full bg-white/10 transition-transform duration-500 ease-out group-hover:translate-y-0" />
              <span className="relative text-lg font-semibold">Call us</span>
              <Phone className="relative mt-1 h-5 w-5" />
            </a>
          </Magnet>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const links = [["UG department", dept.ugPage], ["MCA department", dept.pgPage], ["Admissions", dept.admissions], ["Placements", dept.placements], ["KBN College home", "/"]];
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#05060a] px-5 pt-16 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-2xl font-semibold tracking-tight text-white">{dept.name}</p>
          <p className="mt-3 max-w-sm text-sm text-white/50">{dept.college}. “{dept.motto}”</p>
        </div>
        <div className="space-y-3 text-sm text-white/60">
          <p className="cs-mono text-[11px] uppercase tracking-[0.25em] text-white/35">Visit</p>
          <p className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />{dept.address}</p>
          <a href={`tel:${dept.phone.replace(/\s/g, "")}`} className="flex gap-2 hover:text-white"><Phone className="mt-0.5 h-4 w-4 shrink-0" />{dept.phone}</a>
        </div>
        <div className="space-y-2 text-sm">
          <p className="cs-mono text-[11px] uppercase tracking-[0.25em] text-white/35">Links</p>
          {links.map(([l, h]) => (
            <a key={l} href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="group flex w-fit items-center gap-1 text-white/60 hover:text-white">
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">{l}</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
            </a>
          ))}
        </div>
      </div>
      <div ref={ref} aria-hidden className="mt-16 flex justify-center overflow-hidden select-none">
        {"KBN/CS".split("").map((ch, i) => (
          <motion.span
            key={i}
            initial={{ y: "100%" }} animate={inView ? { y: "18%" } : {}} transition={{ duration: 1.1, ease, delay: i * 0.06 }}
            className={`text-[25vw] font-bold leading-[0.8] tracking-[-0.06em] ${ch === "/" ? "text-[#22d3ee]" : "bg-gradient-to-b from-white/25 to-white/0 bg-clip-text text-transparent"}`}
          >{ch}</motion.span>
        ))}
      </div>
      <div className="relative mx-auto -mt-[4vw] flex max-w-6xl flex-wrap justify-between gap-2 pb-6 text-xs text-white/35">
        <span>© {new Date().getFullYear()} KBN College (Autonomous), Vijayawada</span>
        <span className="cs-mono">Since 1992</span>
      </div>
    </footer>
  );
}

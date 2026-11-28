"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { Plus } from "lucide-react";
import Icon from "@/components/Icon";
import { facilities, amenities, recruiters, gallery } from "@/lib/data";
import { Kicker, Rise, Counter, Img, useFine, ease } from "./fx";

/* ================= CAMPUS — swinging doors ================= */
function Door({ f, i, active, onOpen }) {
  return (
    <motion.div
      variants={{ hide: { y: 140, opacity: 0 }, show: { y: 0, opacity: 1 } }}
      transition={{ duration: 0.8, ease }}
      onMouseEnter={onOpen} onClick={onOpen}
      className="relative h-full min-w-0 cursor-pointer overflow-hidden rounded-[26px] bg-[#0a2a66] text-white transition-[flex-grow] duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
      style={{ flexGrow: active ? 7 : 1, flexBasis: 0 }}
      data-c={active ? "Campus" : "Open"}
    >
      <Img src={f.img} alt={f.title} className="absolute inset-0 h-full w-full" imgClass={`transition-transform duration-[1.2s] ${active ? "scale-100" : "scale-125"}`} />
      <div className={`absolute inset-0 transition-colors duration-700 ${active ? "bg-gradient-to-t from-[#030b1f] via-[#030b1f]/30 to-transparent" : "bg-[#0a2a66]/80"}`} />
      <motion.div className="absolute inset-0 flex flex-col items-center justify-between py-6" animate={{ opacity: active ? 0 : 1 }} transition={{ duration: 0.25 }}>
        <span className="font-anton text-lg">{String(i + 1).padStart(2, "0")}</span>
        <span className="rotate-180 whitespace-nowrap font-anton text-2xl uppercase tracking-wide [writing-mode:vertical-rl] xl:text-3xl">{f.title}</span>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white/20"><Icon name={f.icon} className="h-4 w-4" /></span>
      </motion.div>
      <AnimatePresence>
        {active && (
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease, delay: 0.25 }} className="absolute bottom-0 left-0 w-[min(560px,100%)] p-8">
            <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-[#2f7bff]"><Icon name={f.icon} className="h-5 w-5" /></span>
            <p className="font-anton text-5xl uppercase leading-[0.9] xl:text-6xl">{f.title}</p>
            <p className="mt-3 font-editorial text-2xl italic text-[#bfe0ff]">{f.text}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function Campus() {
  const [active, setActive] = useState(0);
  const [mob, setMob] = useState(0);
  return (
    <section id="campus" className="relative overflow-hidden bg-[#f5f9ff] px-4 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker n="05">Campus at a glance</Kicker>
            <Rise lines={["Open", <span key="d">every <span className="font-editorial normal-case italic text-[#2f7bff]">door</span></span>]} className="mt-4 font-anton text-[17vw] uppercase leading-[0.86] text-[#0a2a66] sm:text-8xl lg:text-9xl" />
          </div>
          <p className="max-w-sm text-[#0a2a66]/65">Libraries, labs, a zoology museum, sports grounds, Kalanikethan and a girls&apos; hostel — hover a door to step in.</p>
        </div>

        <motion.div initial="hide" whileInView="show" viewport={{ once: true, amount: 0.25 }} transition={{ staggerChildren: 0.08 }} className="mt-14 hidden h-[70vh] max-h-[640px] gap-3 lg:flex">
          {facilities.map((f, i) => <Door key={f.title} f={f} i={i} active={active === i} onOpen={() => setActive(i)} />)}
        </motion.div>

        <div className="mt-10 space-y-3 lg:hidden">
          {facilities.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease }} className="overflow-hidden rounded-[24px] bg-[#0a2a66] text-white">
              <button onClick={() => setMob(mob === i ? -1 : i)} className="flex w-full items-center gap-4 p-5 text-left">
                <span className="font-anton text-sm text-[#8cc8ff]">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 font-anton text-2xl uppercase">{f.title}</span>
                <Plus className={`h-5 w-5 transition-transform duration-300 ${mob === i ? "rotate-45" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {mob === i && (
                  <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.5, ease }} className="overflow-hidden">
                    <div className="relative h-60">
                      <Img src={f.img} alt={f.title} className="absolute inset-0 h-full w-full" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#030b1f] to-transparent" />
                      <p className="absolute bottom-4 left-5 right-5 font-editorial text-xl italic">{f.text}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {amenities.map((a, i) => (
            <motion.span key={a} initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 260, damping: 16, delay: i * 0.05 }}
              className="rounded-full border-2 border-[#0a2a66] px-4 py-2 font-anton text-sm uppercase tracking-wide text-[#0a2a66] transition-colors hover:bg-[#0a2a66] hover:text-white">{a}</motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= PLACEMENTS — recruiter orbit spins with scroll ================= */
export function Placements() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rot = useSpring(useTransform(p, [0, 1], [-60, 300]), { stiffness: 80, damping: 25 });
  const counter = useTransform(rot, (r) => -r);
  const rot2 = useTransform(rot, (r) => -r * 0.6);
  const logos = [...recruiters, ...recruiters];
  return (
    <section id="placements" ref={ref} className="relative overflow-hidden bg-[#eaf3ff] px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl text-center">
        <Kicker n="06">Placements 2025</Kicker>
      </div>
      <div className="relative mx-auto mt-10 grid aspect-square w-[min(94vw,680px)] place-items-center">
        <motion.div style={{ rotate: rot2 }} className="absolute inset-[14%] rounded-full border-2 border-dashed border-[#2f7bff]/35" />
        <div className="absolute inset-0 rounded-full border border-[#0a2a66]/10" />
        <motion.div style={{ rotate: rot }} className="absolute inset-0">
          {logos.map((r, i) => {
            const a = (i / logos.length) * Math.PI * 2;
            return (
              <motion.span key={i} style={{ rotate: counter, left: `${50 + Math.cos(a) * 46}%`, top: `${50 + Math.sin(a) * 46}%` }}
                className="absolute grid h-14 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl bg-white px-3 shadow-[0_14px_30px_-12px_rgba(10,42,102,.35)] sm:h-20 sm:w-36" data-c={r.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.logo} alt={r.name} loading="lazy" className="max-h-8 w-auto object-contain sm:max-h-11" />
              </motion.span>
            );
          })}
        </motion.div>
        <div className="relative text-center">
          <p className="font-anton text-[26vw] leading-[0.8] text-[#0a2a66] sm:text-[11rem]"><Counter to={511} suffix="+" duration={2.4} /></p>
          <p className="mt-2 font-editorial text-2xl italic text-[#2f7bff] sm:text-4xl">students placed</p>
          <p className="mx-auto mt-2 max-w-[14rem] text-xs text-[#0a2a66]/60 sm:max-w-xs sm:text-sm">with Deloitte, Accenture, Wipro, Infosys, Capgemini and more.</p>
        </div>
      </div>
    </section>
  );
}

/* ================= GALLERY — polaroids thrown onto the table ================= */
const SPOTS_D = [[3, 14, -8], [24, 6, 5], [47, 13, -4], [70, 7, 7], [8, 42, 6], [31, 37, -6], [53, 44, 4], [76, 38, -7], [2, 68, -5], [26, 64, 8], [50, 70, -3], [73, 66, 5]];
const SPOTS_M = [[4, 12, -7], [50, 10, 6], [16, 26, 5], [46, 30, -6], [3, 42, 4], [52, 46, -8], [20, 56, -4], [48, 62, 7], [5, 72, 6], [50, 76, -5], [22, 34, 9], [30, 66, -9]];

function Polaroid({ g, i, p, spot, n, fine }) {
  const s = 0.05 + (i / n) * 0.55;
  const fromX = (i % 2 ? 1 : -1) * (60 + (i * 37) % 50);
  const fromY = 70 + ((i * 53) % 40);
  const x = useTransform(p, [s, s + 0.22], [`${fromX}vw`, "0vw"]);
  const y = useTransform(p, [s, s + 0.22], [`${fromY}vh`, "0vh"]);
  const r = useTransform(p, [s, s + 0.22], [spot[2] + (i % 2 ? 60 : -60), spot[2]]);
  const sc = useTransform(p, [s, s + 0.18, s + 0.22], [1.6, 1.08, 1]);
  return (
    <motion.div style={{ x, y, rotate: r, scale: sc, left: `${spot[0]}%`, top: `${spot[1]}%` }} className="absolute w-[44vw] will-change-transform sm:w-[21vw] lg:w-[18vw] lg:max-w-[260px]">
      <motion.div drag={fine} dragMomentum={false} whileDrag={{ scale: 1.08, zIndex: 50 }} whileHover={fine ? { scale: 1.06, rotate: 0, zIndex: 40 } : undefined} className="relative cursor-grab bg-white p-2 pb-10 shadow-[0_25px_45px_-15px_rgba(0,0,0,.6)] active:cursor-grabbing sm:p-3 sm:pb-12" data-c="Drag">
        <Img src={g.src} alt={g.alt} className="aspect-square w-full" />
        <p className="absolute inset-x-0 bottom-2 text-center font-editorial text-base italic text-[#0a2a66] sm:bottom-3 sm:text-xl">{g.alt}</p>
      </motion.div>
    </motion.div>
  );
}

export function Gallery() {
  const ref = useRef(null);
  const fine = useFine();
  const [wide, setWide] = useState(true);
  useEffect(() => { const m = matchMedia("(min-width: 640px)"); const on = () => setWide(m.matches); on(); m.addEventListener("change", on); return () => m.removeEventListener("change", on); }, []);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const titleS = useTransform(p, [0, 0.85], [1, 0.8]);
  const spots = wide ? SPOTS_D : SPOTS_M;
  return (
    <section id="gallery" ref={ref} className="relative h-[300vh] bg-[#061a44]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(47,123,255,.25),transparent_65%)]" />
        <motion.div style={{ scale: titleS }} className="pointer-events-none absolute inset-0 grid place-items-center text-center">
          <div>
            <Kicker n="07" light>Gallery</Kicker>
            <p className="mt-3 font-anton text-[19vw] uppercase leading-[0.85] text-white/90 sm:text-[12vw]">Moments<br /><span className="font-editorial normal-case italic text-[#8cc8ff]">on campus</span></p>
          </div>
        </motion.div>
        <div className="absolute inset-x-[3%] inset-y-[4%]">
          {gallery.map((g, i) => <Polaroid key={g.src + i} g={g} i={i} p={p} spot={spots[i % spots.length]} n={gallery.length} fine={fine} />)}
        </div>
        <p className="absolute bottom-5 left-0 right-0 text-center text-[10px] font-bold uppercase tracking-[0.3em] text-white/45">{fine ? "Drag the photos around" : "Keep scrolling"}</p>
      </div>
    </section>
  );
}

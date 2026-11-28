"use client";
import { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Phone, Mail, Search } from "lucide-react";
import { Eyebrow, Lines, Spot, ease } from "./ui";
import { hods, facultyUG, facultyPG } from "./data";

const PAL = ["#22d3ee", "#a3e635", "#a78bfa", "#f472b6", "#fbbf24", "#3b82f6"];
const hash = (s) => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
const initials = (n) => n.replace(/^(Dr|Sri|Smt|Mr|Mrs|Ms)\.?\s+/i, "").split(/[\s.]+/).filter((w) => w.length > 1).slice(-2).map((w) => w[0]).join("").toUpperCase();

function Hod({ h, i }) {
  const ref = useRef(null);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 15 });
  const imgX = useSpring(useTransform(mx, [-0.5, 0.5], [12, -12]), { stiffness: 150, damping: 20 });
  const move = (e) => { const r = ref.current.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5); };
  const leave = () => { mx.set(0); my.set(0); };
  const col = i ? "#a78bfa" : "#22d3ee";
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 1, ease, delay: i * 0.12 }}
      style={{ perspective: 1000 }}
    >
      <motion.div ref={ref} onMouseMove={move} onMouseLeave={leave} style={{ rotateX: rx, rotateY: ry }} className="group relative grid overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0d14] sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="relative aspect-[4/3] overflow-hidden bg-[#11141d] sm:aspect-auto sm:min-h-[340px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <motion.img style={{ x: imgX, scale: 1.12 }} src={h.photo} alt={h.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top grayscale transition-[filter] duration-700 group-hover:grayscale-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d14] via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[#0b0d14]/60" />
        </div>
        <div className="relative flex flex-col justify-end p-6 sm:p-8">
          <p className="cs-mono text-[11px] uppercase tracking-[0.25em]" style={{ color: col }}>{h.role}</p>
          <p className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">{h.name}</p>
          <div className="mt-6 space-y-2 text-sm">
            <a href={`tel:${h.phone}`} className="flex items-center gap-3 text-white/70 hover:text-white"><span className="grid h-8 w-8 place-items-center rounded-full bg-white/[0.06]"><Phone className="h-3.5 w-3.5" /></span>{h.phone}</a>
            <a href={`mailto:${h.email}`} className="flex items-center gap-3 break-all text-white/70 hover:text-white"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/[0.06]"><Mail className="h-3.5 w-3.5" /></span>{h.email}</a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Faculty() {
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  const all = useMemo(() => [...facultyUG.map((f) => [...f, "UG"]), ...facultyPG.map((f) => [...f, "PG"])], []);
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return all.filter(([n, d, g]) => (tab === "all" || g.toLowerCase() === tab) && (!s || (n + " " + d).toLowerCase().includes(s)));
  }, [all, tab, q]);

  return (
    <section id="faculty" className="relative bg-[#05060a] px-5 py-24 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <Eyebrow color="#22d3ee">Faculty · {all.length}</Eyebrow>
        <Lines lines={["The minds", "behind the code."]} className="text-5xl font-semibold leading-[0.95] tracking-[-0.045em] text-white sm:text-7xl" />

        <div className="mt-14 grid gap-5 lg:grid-cols-2">{hods.map((h, i) => <Hod key={h.name} h={h} i={i} />)}</div>

        <div className="mt-16 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex w-fit rounded-full border border-white/10 bg-white/[0.03] p-1">
            {[["all", "All"], ["ug", "UG"], ["pg", "PG"]].map(([k, l]) => (
              <button key={k} onClick={() => setTab(k)} className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors ${tab === k ? "text-[#05060a]" : "text-white/60 hover:text-white"}`}>
                {tab === k && <motion.span layoutId="cs-fac-tab" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="relative">{l}</span>
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 sm:w-72">
            <Search className="h-4 w-4 text-white/40" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or degree" className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/30" />
          </label>
        </div>

        <motion.ul layout className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map(([n, d, g], i) => {
              const c = PAL[hash(n) % PAL.length];
              return (
                <motion.li
                  layout key={g + n}
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-5% 0px" }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.5, ease, delay: (i % 3) * 0.06 }}
                >
                  <Spot className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#0b0d14] p-4 transition-colors hover:border-white/20" color={c === "#22d3ee" ? "34,211,238" : c === "#a3e635" ? "163,230,53" : c === "#a78bfa" ? "167,139,250" : c === "#f472b6" ? "244,114,182" : c === "#fbbf24" ? "251,191,36" : "59,130,246"}>
                    <span className="cs-mono relative grid h-12 w-12 shrink-0 place-items-center rounded-xl text-sm font-bold transition-transform duration-500 group-hover/spot:rotate-[-8deg] group-hover/spot:scale-110" style={{ background: c + "1a", color: c }}>{initials(n) || "•"}</span>
                    <div className="relative min-w-0">
                      <p className="truncate font-medium text-white">{n}</p>
                      <p className="truncate text-xs text-white/45">{d}</p>
                    </div>
                    <span className="cs-mono relative ml-auto text-[10px] text-white/30">{g}</span>
                  </Spot>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
        {!shown.length && <p className="mt-8 text-center text-white/50">No faculty match “{q}”.</p>}
      </div>
    </section>
  );
}

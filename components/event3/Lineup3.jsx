"use client";
import { motion } from "framer-motion";
import { fest, tracks, totalEvents } from "../event/data";

/* Festival-poster lineup: every event set in big poster type, grouped by
   track. Rows rise in as they enter; hovering a name paints it in its
   track colour, tilts it and reveals a tiny "register" tag. */
const size = (e) =>
  e.length <= 12 ? "text-[9.5vw] sm:text-6xl lg:text-7xl" : e.length <= 20 ? "text-[7.6vw] sm:text-5xl lg:text-6xl" : "text-[6.2vw] sm:text-4xl lg:text-5xl";

export default function Lineup3() {
  return (
    <section id="lineup" className="relative overflow-hidden bg-[#fff6e5] px-4 py-20 text-[#12002b] sm:px-6 sm:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-[0.35] [background:radial-gradient(#12002b22_1px,transparent_1px)_0_0/18px_18px]" />
      <div className="relative mx-auto max-w-6xl text-center">
        <p className="text-xs font-extrabold uppercase tracking-[0.35em]">KBN College presents · UDBHAV 2027</p>
        <motion.h2
          initial={{ opacity: 0, y: 60, scaleY: 1.4 }}
          whileInView={{ opacity: 1, y: 0, scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 120, damping: 14 }}
          className="mt-3 text-[17vw] font-extrabold leading-[0.8] tracking-[-0.06em] sm:text-[11rem]"
        >
          THE LINEUP
        </motion.h2>
        <p className="mt-4 text-sm font-bold uppercase tracking-[0.25em] text-[#12002b]/60">{totalEvents} events · {tracks.length} tracks · 2 days</p>

        <div className="mt-14 space-y-10 sm:space-y-12">
          {tracks.map((t, ti) => (
            <motion.div
              key={t.code}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-center gap-3">
                <span className="h-[3px] w-10 rounded-full sm:w-20" style={{ background: t.to }} />
                <span className="rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-white" style={{ background: t.to }}>
                  {t.code} · {t.dept}
                </span>
                <span className="h-[3px] w-10 rounded-full sm:w-20" style={{ background: t.to }} />
              </div>
              <p className="mt-3 leading-[0.95]">
                {t.events.map((e, k) => (
                  <span key={e} className="inline">
                    <motion.a
                      href={fest.register}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + k * 0.06, duration: 0.5 }}
                      whileHover={{ rotate: k % 2 ? 2 : -2, scale: 1.04 }}
                      className={`group relative inline-block font-extrabold uppercase tracking-[-0.04em] transition-colors duration-200 ${size(e)}`}
                      style={{ "--c": t.to }}
                      aria-label={`Register for ${e}`}
                    >
                      <span className="group-hover:text-[var(--c)]">{e}</span>
                      <span className="pointer-events-none absolute -top-3 right-0 scale-0 rounded-full bg-[#12002b] px-2 py-0.5 text-[10px] font-bold normal-case tracking-normal text-[#c6ff00] transition-transform duration-200 group-hover:scale-100">
                        register ↗
                      </span>
                    </motion.a>
                    {k < t.events.length - 1 && <span className="mx-2 inline-block align-middle text-2xl sm:mx-4 sm:text-4xl" style={{ color: t.to }}>✦</span>}
                  </span>
                ))}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-center gap-2 border-t-[3px] border-[#12002b] pt-6 text-sm font-extrabold uppercase tracking-[0.2em] sm:flex-row sm:gap-6">
          <span>{fest.dates}</span><span className="hidden sm:inline">✦</span>
          <span>{fest.venue}</span><span className="hidden sm:inline">✦</span>
          <span>Supported by {fest.sponsor}</span>
        </div>
      </div>
    </section>
  );
}

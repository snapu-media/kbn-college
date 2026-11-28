"use client";
import { useEffect, useRef, useState } from "react";
import { motion, motionValue, useSpring, useTransform, useScroll } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { fest, tracks } from "../event/data";

const LETTERS = fest.name.split("");
const LETTER_COLORS = ["#ff4d1c", "#2563eb", "#16a34a", "#d946ef", "#f59e0b", "#e11d48"];

/* one giant letter: drops in with a spring, rises toward the cursor, jelly on hover */
function Letter({ ch, i, ready, lift, color }) {
  const y = useSpring(lift, { stiffness: 220, damping: 16 });
  const [hover, setHover] = useState(false);
  return (
    <motion.span
      className="relative inline-block"
      initial={{ y: "-120vh", rotate: (i % 2 ? 1 : -1) * (18 + i * 4) }}
      animate={ready ? { y: 0, rotate: 0 } : {}}
      transition={{ type: "spring", stiffness: 110, damping: 11, mass: 1.1, delay: 0.15 + i * 0.09 }}
    >
      <motion.span
        style={{ y }}
        onHoverStart={() => setHover(true)}
        onHoverEnd={() => setHover(false)}
        animate={hover ? { scaleY: [1, 1.18, 0.92, 1.04, 1], scaleX: [1, 0.88, 1.08, 0.97, 1], color } : { color: "#111111" }}
        transition={{ duration: 0.6 }}
        className="inline-block origin-bottom"
        data-c="Boing"
      >
        {ch}
      </motion.span>
    </motion.span>
  );
}

/* countdown, light theme */
function useCountdown(to) {
  const [left, setLeft] = useState(null);
  useEffect(() => {
    const t = new Date(to).getTime();
    const tick = () => setLeft(Math.max(0, t - Date.now()));
    tick();
    const iv = setInterval(tick, 1000);
    return () => clearInterval(iv);
  }, [to]);
  if (left == null) return ["--", "--", "--", "--"];
  return [Math.floor(left / 864e5), Math.floor(left / 36e5) % 24, Math.floor(left / 6e4) % 60, Math.floor(left / 1e3) % 60].map((v) => String(v).padStart(2, "0"));
}

const STICKERS = [
  { text: "Hackathon", bg: "#2563eb", fg: "#fff", rot: -8, pos: "left-[4%] top-[30%]" },
  { text: "Robotics ⚡", bg: "#d946ef", fg: "#fff", rot: 10, pos: "right-[6%] top-[26%]" },
  { text: "Ramp walk ★", bg: "#f59e0b", fg: "#111", rot: -4, pos: "right-[18%] bottom-[22%]" },
  { text: "Treasure hunt", bg: "#16a34a", fg: "#fff", rot: 6, pos: "left-[12%] bottom-[18%]" },
];

export default function Hero2({ ready }) {
  const ref = useRef(null);
  const titleRef = useRef(null);
  const [d, h, m, s] = useCountdown(fest.start);

  // proximity "wave": each letter rises as the cursor nears it
  const lifts = useRef(LETTERS.map(() => motionValue(0))).current;
  const onMove = (e) => {
    if (!titleRef.current) return;
    const spans = titleRef.current.children;
    for (let i = 0; i < spans.length; i++) {
      const r = spans[i].getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const dist = Math.hypot(e.clientX - cx, (e.clientY - cy) * 1.4);
      const k = Math.max(0, 1 - dist / 420);
      lifts[i].set(-k * k * 60);
    }
  };
  const onLeave = () => lifts.forEach((l) => l.set(0));

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const metaY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#f2ede4] px-4 pb-8 pt-24 text-[#111] sm:px-8 sm:pt-28"
    >
      {/* paper texture: static dot grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(rgba(17,17,17,.12)_1px,transparent_1px)] [background-size:22px_22px]" />

      {/* masthead */}
      <motion.div
        style={{ y: metaY }}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="relative grid grid-cols-2 gap-y-2 border-y border-[#111] py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] sm:grid-cols-4 sm:text-[11px]"
      >
        <span>Vol. 2027 — {fest.scene}</span>
        <span className="text-right sm:text-center">{fest.level}</span>
        <span className="sm:text-center">KBN College · Vijayawada</span>
        <span className="text-right">07 — 08 . 01 . 2027</span>
      </motion.div>

      {/* title */}
      <motion.h1
        ref={titleRef}
        style={{ y: titleY }}
        aria-label={fest.name}
        className="relative mt-6 flex select-none justify-between font-anton text-[25vw] uppercase leading-[0.82] tracking-tight sm:mt-8 sm:text-[24vw] lg:text-[23.5vw]"
      >
        {LETTERS.map((ch, i) => (
          <Letter key={i} ch={ch} i={i} ready={ready} lift={lifts[i]} color={LETTER_COLORS[i % LETTER_COLORS.length]} />
        ))}
      </motion.h1>

      {/* lower band */}
      <div className="relative mt-auto grid items-end gap-8 pt-8 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="max-w-sm"
        >
          <p className="font-editorial text-3xl italic leading-none sm:text-4xl">
            ud·bhav <span className="text-base not-italic text-[#111]/50">(n.)</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#111]/70">
            Sanskrit for <b className="text-[#111]">emergence</b> — the moment something comes into being. Two days, {tracks.length} tracks, one stage at
            KBN College.
          </p>
        </motion.div>

        {/* countdown */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="flex justify-start gap-2 md:justify-center"
        >
          {[[d, "Days"], [h, "Hrs"], [m, "Min"], [s, "Sec"]].map(([v, l]) => (
            <div key={l} className="rounded-2xl bg-[#111] px-3 py-2 text-center text-[#f2ede4] sm:px-4">
              <motion.div key={v} initial={{ y: -8, opacity: 0.3 }} animate={{ y: 0, opacity: 1 }} className="font-anton text-3xl tabular-nums sm:text-4xl">
                {v}
              </motion.div>
              <div className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#f2ede4]/60">{l}</div>
            </div>
          ))}
        </motion.div>

        {/* spinning register badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
          animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : {}}
          transition={{ delay: 1.2, type: "spring", stiffness: 120, damping: 14 }}
          className="flex justify-end"
        >
          <a href={fest.register} target="_blank" rel="noopener noreferrer" className="group relative grid h-36 w-36 place-items-center sm:h-44 sm:w-44" data-c="Register">
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-[spin_14s_linear_infinite] group-hover:animate-[spin_4s_linear_infinite]">
              <defs>
                <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <text className="fill-[#111] text-[17px] font-bold uppercase tracking-[0.3em]">
                <textPath href="#badge-circle">Register now ✺ 7 &amp; 8 Jan 2027 ✺</textPath>
              </text>
            </svg>
            <span className="grid h-16 w-16 place-items-center rounded-full bg-[#ff4d1c] text-[#111] transition-transform duration-500 group-hover:scale-125 sm:h-20 sm:w-20">
              <ArrowUpRight className="h-7 w-7 transition-transform duration-500 group-hover:rotate-45" />
            </span>
          </a>
        </motion.div>
      </div>

      {/* draggable stickers */}
      {STICKERS.map((st, i) => (
        <motion.div
          key={st.text}
          drag
          dragConstraints={ref}
          dragElastic={0.2}
          whileDrag={{ scale: 1.12, rotate: 0, zIndex: 30 }}
          initial={{ opacity: 0, scale: 0 }}
          animate={ready ? { opacity: 1, scale: 1, rotate: st.rot } : {}}
          transition={{ delay: 1.3 + i * 0.12, type: "spring", stiffness: 260, damping: 14 }}
          className={`absolute ${st.pos} z-20 hidden cursor-grab select-none rounded-full px-4 py-2 text-sm font-bold uppercase tracking-wider shadow-[0_8px_0_#111] ring-2 ring-[#111] active:cursor-grabbing md:block`}
          style={{ background: st.bg, color: st.fg }}
          data-c="Drag"
        >
          {st.text}
        </motion.div>
      ))}
    </section>
  );
}

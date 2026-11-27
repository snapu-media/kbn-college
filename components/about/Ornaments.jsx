"use client";
import { useEffect, useRef } from "react";

/* ---------- Mandala ring (pure SVG, any colour) ---------- */
export function Mandala({ className = "", stroke = "#d6b26a", petals = 24, opacity = 1 }) {
  const outer = Array.from({ length: petals });
  const inner = Array.from({ length: Math.round(petals * 0.75) });
  const dots = Array.from({ length: petals * 2 });
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" stroke={stroke} style={{ opacity }} aria-hidden>
      <circle cx="100" cy="100" r="98" strokeWidth="0.6" />
      <circle cx="100" cy="100" r="94" strokeWidth="0.3" />
      {dots.map((_, i) => {
        const a = (i / dots.length) * Math.PI * 2;
        return <circle key={"d" + i} cx={100 + Math.cos(a) * 96} cy={100 + Math.sin(a) * 96} r="0.7" fill={stroke} stroke="none" />;
      })}
      {outer.map((_, i) => (
        <g key={"o" + i} transform={`rotate(${(360 / petals) * i} 100 100)`}>
          <path d="M100 8 C 108 22, 108 36, 100 48 C 92 36, 92 22, 100 8 Z" strokeWidth="0.55" />
          <path d="M100 16 C 104 25, 104 33, 100 40 C 96 33, 96 25, 100 16 Z" strokeWidth="0.35" />
        </g>
      ))}
      <circle cx="100" cy="100" r="62" strokeWidth="0.45" />
      {inner.map((_, i) => (
        <g key={"i" + i} transform={`rotate(${(360 / inner.length) * i + 7} 100 100)`}>
          <path d="M100 40 C 112 50, 112 60, 100 66 C 88 60, 88 50, 100 40 Z" strokeWidth="0.4" />
        </g>
      ))}
      <circle cx="100" cy="100" r="56" strokeWidth="0.3" strokeDasharray="1 2" />
    </svg>
  );
}

/* ---------- Canvas starfield + gold dust ----------
   mode: "converge" (dust streams into the ring), "burst" (dust explodes out of the ring), "idle"  */
export function Starfield({ mode = "idle", ringRadius = 120, className = "" }) {
  const ref = useRef(null);
  const modeRef = useRef(mode);
  const ringRef = useRef(ringRadius);
  modeRef.current = mode;
  ringRef.current = ringRadius;

  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext("2d");
    let w, h, dpr, raf;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 180 }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.1 + 0.2, t: Math.random() * Math.PI * 2, s: Math.random() * 0.02 + 0.005,
    }));
    const dust = [];
    const spawn = (m) => {
      const cx = w / 2, cy = h * 0.42, R = ringRef.current;
      if (m === "converge") {
        const side = Math.random() < 0.5 ? -1 : 1;
        const x = cx + side * (w * 0.5 + Math.random() * 80);
        const y = cy + (Math.random() - 0.5) * h * 0.35;
        return { x, y, tx: cx + (Math.random() - 0.5) * R, ty: cy + (Math.random() - 0.5) * R, v: 0.012 + Math.random() * 0.02, life: 1, size: Math.random() * 1.6 + 0.4, m };
      }
      const a = Math.random() * Math.PI * 2;
      const sp = 1.5 + Math.random() * 4.5;
      return { x: cx + Math.cos(a) * R * Math.random(), y: cy + Math.sin(a) * R * Math.random(), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, size: Math.random() * 1.8 + 0.4, m };
    };

    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.t += s.s;
        ctx.globalAlpha = 0.25 + Math.abs(Math.sin(s.t)) * 0.6;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.arc(s.x * w, s.y * h, s.r, 0, 7); ctx.fill();
      }
      const m = modeRef.current;
      const want = m === "converge" ? 6 : m === "burst" ? 14 : 0;
      for (let i = 0; i < want && dust.length < 700; i++) dust.push(spawn(m));
      for (let i = dust.length - 1; i >= 0; i--) {
        const p = dust[i];
        if (p.m === "converge") {
          p.x += (p.tx - p.x) * p.v; p.y += (p.ty - p.y) * p.v;
          if (Math.hypot(p.tx - p.x, p.ty - p.y) < 6) p.life -= 0.06;
        } else {
          p.x += p.vx; p.y += p.vy; p.vx *= 0.985; p.vy *= 0.985; p.life -= 0.012;
        }
        if (p.life <= 0) { dust.splice(i, 1); continue; }
        ctx.globalAlpha = p.life * 0.9;
        ctx.fillStyle = "#e9c77b";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={ref} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden />;
}

/* ---------- KBN emblem disc (logo on white with gold rim) ---------- */
export function EmblemDisc({ src, size = 200, className = "", style }) {
  return (
    <div
      className={`relative grid place-items-center rounded-full bg-white shadow-[0_0_60px_rgba(233,199,123,.35)] ring-[3px] ring-[#d6b26a] ${className}`}
      style={{ width: size, height: size, ...style }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="KBN College emblem" className="h-[78%] w-[78%] object-contain" draggable={false} />
      <span className="pointer-events-none absolute inset-[6px] rounded-full ring-1 ring-[#d6b26a]/50" />
    </div>
  );
}

/* diamond line pattern used behind the wordmark & hero */
export const diamondBg = {
  backgroundImage:
    "repeating-linear-gradient(45deg, rgba(214,178,106,.10) 0 1px, transparent 1px 46px), repeating-linear-gradient(-45deg, rgba(214,178,106,.10) 0 1px, transparent 1px 46px)",
};

"use client";
import { useEffect, useRef, useState } from "react";
import { burst } from "./confetti";

/*
  Party cursor: a pink dot + a lime ring that lags behind with a little
  squash. Over links/buttons the ring swells into a solid lime bubble.
  Click anywhere for a small confetti pop. Off on touch / reduced motion.
*/
export default function Cursor3() {
  const [on, setOn] = useState(false);
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setOn(true);
    document.documentElement.classList.add("has-cursor");
    const m = { x: -100, y: -100 }, r = { x: -100, y: -100 };
    let hover = false, down = false, raf;

    const move = (e) => {
      m.x = e.clientX; m.y = e.clientY;
      hover = !!(e.target instanceof Element && e.target.closest("a,button,[data-hover]"));
    };
    const press = () => { down = true; };
    const release = (e) => {
      down = false;
      if (!(e.target instanceof Element && e.target.closest("[data-noconfetti]"))) burst(e.clientX, e.clientY, { count: 14, power: 0.45 });
    };
    const loop = () => {
      const vx = m.x - r.x, vy = m.y - r.y;
      r.x += vx * 0.18; r.y += vy * 0.18;
      const sp = Math.min(Math.hypot(vx, vy) / 120, 0.35);
      const ang = Math.atan2(vy, vx) * 57.3;
      if (dot.current) dot.current.style.transform = `translate3d(${m.x}px,${m.y}px,0) translate(-50%,-50%) scale(${hover ? 0 : 1})`;
      if (ring.current) {
        const s = (hover ? 2.1 : 1) * (down ? 0.8 : 1);
        ring.current.style.transform = `translate3d(${r.x}px,${r.y}px,0) translate(-50%,-50%) rotate(${ang}deg) scale(${s * (1 + sp)},${s * (1 - sp * 0.6)})`;
        ring.current.style.backgroundColor = hover ? "rgba(198,255,0,.9)" : "transparent";
      }
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  if (!on) return null;
  return (
    <>
      <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[160] h-9 w-9 rounded-full border-2 border-[#c6ff00] mix-blend-difference transition-[background-color] duration-200 will-change-transform" aria-hidden />
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[161] h-2.5 w-2.5 rounded-full bg-[#ff3d9a] will-change-transform" aria-hidden />
    </>
  );
}

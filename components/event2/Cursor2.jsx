"use client";
import { useEffect, useRef, useState } from "react";

/*
  Liquid "difference" cursor
   - a white blob with mix-blend-mode: difference → inverts whatever is under it (works on cream AND ink sections)
   - squashes & stretches in the direction of travel based on pointer velocity
   - becomes a solid label bubble over [data-c="Label"] elements
   - transform-only updates in one rAF loop; disabled on touch / reduced motion
*/
export default function Cursor2() {
  const blob = useRef(null);
  const dot = useRef(null);
  const [label, setLabel] = useState("");
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setOn(true);
    document.documentElement.classList.add("has-cursor");

    let mx = innerWidth / 2, my = innerHeight / 2;
    let x = mx, y = my, px = mx, py = my;
    let size = 22, targetSize = 22, raf;
    let hoverLabel = "";

    const move = (e) => {
      mx = e.clientX; my = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${mx}px,${my}px,0)`;
    };
    const over = (e) => {
      const el = e.target.closest?.("[data-c], a, button");
      if (!el) { targetSize = 22; hoverLabel = ""; setLabel(""); return; }
      const l = el.getAttribute("data-c");
      if (l) { targetSize = 96; hoverLabel = l; setLabel(l); }
      else { targetSize = 64; hoverLabel = ""; setLabel(""); }
    };
    const down = () => { targetSize *= 0.7; };
    const up = () => { targetSize = hoverLabel ? 96 : 22; };

    const loop = () => {
      x += (mx - x) * 0.2;
      y += (my - y) * 0.2;
      const vx = x - px, vy = y - py;
      px = x; py = y;
      const speed = Math.min(Math.hypot(vx, vy), 60);
      const stretch = hoverLabel ? 0 : speed / 90; // no stretch on labels (keeps text readable)
      const angle = Math.atan2(vy, vx) * (180 / Math.PI);
      size += (targetSize - size) * 0.18;
      if (blob.current) {
        blob.current.style.width = blob.current.style.height = `${size}px`;
        blob.current.style.transform = `translate3d(${x - size / 2}px,${y - size / 2}px,0) rotate(${hoverLabel ? 0 : angle}deg) scale(${1 + stretch},${1 - stretch * 0.6})`;
      }
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  if (!on) return null;
  return (
    <>
      <div
        ref={blob}
        aria-hidden
        className={`pointer-events-none fixed left-0 top-0 z-[200] grid place-items-center rounded-full will-change-transform ${
          label ? "bg-[#ff4d1c] text-[#111] mix-blend-normal" : "bg-white mix-blend-difference"
        }`}
        style={{ width: 22, height: 22 }}
      >
        {label && <span className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.15em]">{label}</span>}
      </div>
      <div ref={dot} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[201] -ml-[2px] -mt-[2px] h-1 w-1 rounded-full bg-white mix-blend-difference" />
    </>
  );
}

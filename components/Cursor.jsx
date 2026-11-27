"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Two-layer custom cursor: a precise dot + a lagging ring.
 * - grows over links / buttons
 * - shows a label over elements with data-cursor="View" etc.
 * - disabled on touch devices and for reduced-motion users
 */
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const [label, setLabel] = useState("");
  const [state, setState] = useState("idle"); // idle | hover | label | down
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    let mx = -100, my = -100, rx = -100, ry = -100, raf;
    const move = (e) => {
      mx = e.clientX; my = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    };
    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const over = (e) => {
      const t = e.target.closest?.("[data-cursor], a, button, input, textarea, select, summary");
      if (!t) { setState("idle"); setLabel(""); return; }
      const l = t.getAttribute("data-cursor");
      if (l) { setLabel(l); setState("label"); } else { setLabel(""); setState("hover"); }
    };
    const down = () => setState((s) => (s === "label" ? s : "down"));
    const up = () => setState((s) => (s === "down" ? "hover" : s));
    const leave = () => { mx = my = -100; };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.addEventListener("mouseleave", leave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.removeEventListener("mouseleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  if (!enabled) return null;

  const ringSize = state === "label" ? 88 : state === "hover" ? 56 : state === "down" ? 24 : 36;

  return (
    <>
      <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[9999]" aria-hidden>
        <div
          className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[11px] font-semibold uppercase tracking-wider transition-[width,height,background-color,border-color] duration-300 ease-out ${
            state === "label"
              ? "bg-gold-400 text-navy-950"
              : state === "hover"
              ? "border border-gold-400 bg-gold-400/15 backdrop-blur-[2px]"
              : "border border-navy-400/60 dark:border-white/40"
          }`}
          style={{ width: ringSize, height: ringSize }}
        >
          {state === "label" && label}
        </div>
      </div>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[9999]" aria-hidden>
        <div
          className={`h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500 transition-opacity ${
            state === "label" ? "opacity-0" : "opacity-100"
          }`}
        />
      </div>
    </>
  );
}

"use client";
import { useEffect, useRef } from "react";

/* Liquid cursor:
   - dot follows instantly, ring lerps behind and STRETCHES along its velocity
   - leaves a trail of glowing pixels
   - over links/buttons the ring swells and inverts (mix-blend-difference)
   - [data-cursor="Label"] turns it into a big labelled disc ("View", "Play", "Scroll"…)
   - clicking bursts 0s and 1s out of the pointer                                  */
const TRAIL = ["#22d3ee", "#a78bfa", "#a3e635", "#3b82f6"];

export default function Cursor() {
  const dot = useRef(null), ring = useRef(null), label = useRef(null), layer = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(hover: none), (pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("has-cursor");
    const st = { x: -100, y: -100, rx: -100, ry: -100, mode: "", lbl: "", vis: false, lastT: 0, lx: 0, ly: 0, ci: 0, scale: 1 };
    let raf = 0, running = false;

    const pixel = (x, y) => {
      const p = document.createElement("span");
      const s = 3 + Math.random() * 4;
      p.style.cssText = `position:absolute;left:0;top:0;width:${s}px;height:${s}px;background:${TRAIL[st.ci++ % 4]};transform:translate(${x - s / 2}px,${y - s / 2}px)`;
      layer.current.appendChild(p);
      p.animate([{ opacity: 0.9, transform: `translate(${x - s / 2}px,${y - s / 2}px) scale(1)` }, { opacity: 0, transform: `translate(${x - s / 2 + (Math.random() - 0.5) * 24}px,${y - s / 2 + 10 + Math.random() * 14}px) scale(.2)` }], { duration: 650, easing: "cubic-bezier(.2,.8,.2,1)" }).onfinish = () => p.remove();
    };

    const loop = () => {
      const dx = st.x - st.rx, dy = st.y - st.ry;
      st.rx += dx * 0.2; st.ry += dy * 0.2;
      const speed = Math.min(Math.hypot(dx, dy) / 60, 0.9);
      const ang = Math.atan2(dy, dx) * 57.3;
      const big = st.mode === "label", link = st.mode === "link";
      const target = big ? 2.6 : link ? 1.8 : 1;
      st.scale += (target - st.scale) * 0.2;
      const stretch = big ? 0 : speed;
      ring.current.style.transform = `translate(${st.rx}px,${st.ry}px) translate(-50%,-50%) rotate(${ang}deg) scale(${st.scale * (1 + stretch)},${st.scale * (1 - stretch * 0.45)})`;
      dot.current.style.transform = `translate(${st.x}px,${st.y}px) translate(-50%,-50%) scale(${big || link ? 0 : 1})`;
      label.current.style.transform = `translate(${st.rx}px,${st.ry}px) translate(-50%,-50%) scale(${big ? 1 : 0.4})`;
      if (Math.abs(dx) + Math.abs(dy) < 0.1 && Math.abs(target - st.scale) < 0.01) { running = false; return; }
      raf = requestAnimationFrame(loop);
    };
    const kick = () => { if (!running) { running = true; raf = requestAnimationFrame(loop); } };

    const move = (e) => {
      st.x = e.clientX; st.y = e.clientY;
      if (!st.vis) { st.vis = true; st.rx = st.x; st.ry = st.y; ring.current.style.opacity = dot.current.style.opacity = "1"; }
      const now = performance.now();
      if (now - st.lastT > 22 && Math.hypot(st.x - st.lx, st.y - st.ly) > 10) { st.lastT = now; st.lx = st.x; st.ly = st.y; pixel(st.x, st.y); }
      kick();
    };
    const over = (e) => {
      const lab = e.target.closest?.("[data-cursor]");
      const lnk = e.target.closest?.("a,button,input,label,[role=button]");
      const mode = lab ? "label" : lnk ? "link" : "";
      const txt = lab ? lab.getAttribute("data-cursor") : "";
      if (mode !== st.mode || txt !== st.lbl) {
        st.mode = mode; st.lbl = txt;
        label.current.textContent = txt;
        label.current.style.opacity = mode === "label" ? "1" : "0";
        ring.current.dataset.mode = mode;
        kick();
      }
    };
    const down = (e) => {
      for (let i = 0; i < 8; i++) {
        const b = document.createElement("span");
        b.textContent = Math.random() > 0.5 ? "1" : "0";
        b.className = "cs-mono";
        const a = (i / 8) * Math.PI * 2, d = 34 + Math.random() * 26;
        b.style.cssText = `position:absolute;left:0;top:0;font-size:12px;font-weight:700;color:${TRAIL[i % 4]}`;
        layer.current.appendChild(b);
        b.animate([{ transform: `translate(${e.clientX - 4}px,${e.clientY - 8}px) scale(.6)`, opacity: 1 }, { transform: `translate(${e.clientX - 4 + Math.cos(a) * d}px,${e.clientY - 8 + Math.sin(a) * d}px) scale(1)`, opacity: 0 }], { duration: 600, easing: "cubic-bezier(.1,.8,.3,1)" }).onfinish = () => b.remove();
      }
      st.scale *= 0.7; kick();
    };
    const leave = () => { st.vis = false; ring.current.style.opacity = dot.current.style.opacity = label.current.style.opacity = "0"; };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[200] hidden [@media(hover:hover)_and_(pointer:fine)]:block">
      <div ref={layer} className="absolute inset-0" />
      <div
        ref={ring}
        className="absolute left-0 top-0 h-9 w-9 rounded-full border border-white/70 opacity-0 transition-[background-color,border-color] duration-300 will-change-transform data-[mode=label]:border-transparent data-[mode=label]:bg-[#22d3ee] data-[mode=link]:border-transparent data-[mode=link]:bg-white data-[mode=link]:mix-blend-difference"
      />
      <div ref={dot} className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#22d3ee] opacity-0 will-change-transform" />
      <div ref={label} className="cs-mono absolute left-0 top-0 whitespace-nowrap text-[11px] font-bold uppercase tracking-wider text-[#05060a] opacity-0 transition-opacity duration-200 will-change-transform" />
    </div>
  );
}

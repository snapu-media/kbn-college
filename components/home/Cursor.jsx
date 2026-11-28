"use client";
import { useEffect, useRef } from "react";

/* Event-style cursor in KBN blue
   - a blend-difference dot + a lagging ring that stretches with speed
   - [data-c="Label"] morphs it into a sky-blue disc carrying the label
   - links/buttons swell it
   - a comet trail of small blue sparks while moving fast
   - click → a burst of tiny stars                                        */
const SPARK = ["#eaf3ff", "#8cc8ff", "#4da3ff", "#2f7bff"];

export default function Cursor() {
  const dot = useRef(null), ring = useRef(null), lab = useRef(null), fx = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(hover: none), (pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("has-cursor");
    const s = { x: -300, y: -300, rx: -300, ry: -300, sc: 1, tsc: 1, mode: "", txt: "", run: false, lt: 0, lx: 0, ly: 0, k: 0 };
    let raf = 0;

    const spark = (x, y, speed) => {
      const e = document.createElement("span");
      const sz = 3 + Math.random() * 4;
      e.style.cssText = `position:absolute;left:0;top:0;width:${sz}px;height:${sz}px;border-radius:9999px;background:${SPARK[s.k++ % 4]};box-shadow:0 0 8px ${SPARK[2]}`;
      fx.current.appendChild(e);
      const dx = (Math.random() - 0.5) * 30, dy = (Math.random() - 0.5) * 30 + 12;
      e.animate([{ transform: `translate(${x}px,${y}px) scale(1)`, opacity: 0.9 }, { transform: `translate(${x + dx}px,${y + dy}px) scale(0)`, opacity: 0 }], { duration: 500 + speed * 4, easing: "cubic-bezier(.2,.8,.2,1)" }).onfinish = () => e.remove();
    };

    const loop = () => {
      const dx = s.x - s.rx, dy = s.y - s.ry;
      s.rx += dx * 0.17; s.ry += dy * 0.17;
      s.sc += (s.tsc - s.sc) * 0.2;
      const v = s.mode === "label" ? 0 : Math.min(Math.hypot(dx, dy) / 70, 0.5);
      const a = Math.atan2(dy, dx) * 57.3;
      ring.current.style.transform = `translate3d(${s.rx}px,${s.ry}px,0) translate(-50%,-50%) rotate(${a}deg) scale(${s.sc * (1 + v)},${s.sc * (1 - v * 0.45)})`;
      lab.current.style.transform = `translate3d(${s.rx}px,${s.ry}px,0) translate(-50%,-50%)`;
      dot.current.style.transform = `translate3d(${s.x}px,${s.y}px,0) translate(-50%,-50%) scale(${s.mode ? 0 : 1})`;
      if (Math.abs(dx) + Math.abs(dy) < 0.08 && Math.abs(s.tsc - s.sc) < 0.005) { s.run = false; return; }
      raf = requestAnimationFrame(loop);
    };
    const kick = () => { if (!s.run) { s.run = true; raf = requestAnimationFrame(loop); } };

    const move = (e) => {
      if (s.x < -200) { s.rx = e.clientX; s.ry = e.clientY; dot.current.style.opacity = ring.current.style.opacity = "1"; }
      s.x = e.clientX; s.y = e.clientY;
      const now = performance.now(), d = Math.hypot(s.x - s.lx, s.y - s.ly);
      if (now - s.lt > 28 && d > 18) { s.lt = now; s.lx = s.x; s.ly = s.y; spark(s.x, s.y, Math.min(d, 80)); }
      kick();
    };
    const over = (e) => {
      const l = e.target.closest?.("[data-c]");
      const a = e.target.closest?.("a,button,[role=button],summary,label,input,textarea,select");
      const mode = l ? "label" : a ? "link" : "";
      const txt = l ? l.getAttribute("data-c") : "";
      if (mode === s.mode && txt === s.txt) return;
      s.mode = mode; s.txt = txt; s.tsc = mode === "label" ? 2.5 : mode === "link" ? 1.8 : 1;
      ring.current.dataset.mode = mode;
      lab.current.textContent = txt;
      lab.current.style.opacity = mode === "label" ? "1" : "0";
      kick();
    };
    const down = (e) => {
      for (let i = 0; i < 10; i++) {
        const st = document.createElement("span");
        st.textContent = "✦";
        const a = (i / 10) * Math.PI * 2, d = 30 + Math.random() * 30;
        st.style.cssText = `position:absolute;left:0;top:0;font-size:${8 + Math.random() * 8}px;color:${SPARK[i % 4]}`;
        fx.current.appendChild(st);
        st.animate([{ transform: `translate(${e.clientX - 5}px,${e.clientY - 8}px) scale(.4) rotate(0deg)`, opacity: 1 }, { transform: `translate(${e.clientX - 5 + Math.cos(a) * d}px,${e.clientY - 8 + Math.sin(a) * d}px) scale(1) rotate(180deg)`, opacity: 0 }], { duration: 650, easing: "cubic-bezier(.1,.8,.3,1)" }).onfinish = () => st.remove();
      }
      s.sc *= 0.7; kick();
    };
    const leave = () => { dot.current.style.opacity = ring.current.style.opacity = lab.current.style.opacity = "0"; s.x = -300; };

    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    addEventListener("pointerdown", down, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      removeEventListener("pointerdown", down);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[300] hidden [@media(hover:hover)_and_(pointer:fine)]:block">
      <div ref={fx} className="absolute inset-0" />
      <div ref={ring} className="absolute left-0 top-0 h-10 w-10 rounded-full border-[1.5px] border-white opacity-0 mix-blend-difference transition-[background-color,border-color] duration-300 will-change-transform data-[mode=label]:border-transparent data-[mode=label]:bg-[#8cc8ff] data-[mode=label]:mix-blend-normal data-[mode=link]:bg-white" />
      <div ref={dot} className="absolute left-0 top-0 h-2 w-2 rounded-full bg-white opacity-0 mix-blend-difference will-change-transform" />
      <div ref={lab} className="absolute left-0 top-0 whitespace-nowrap font-anton text-[12px] uppercase tracking-[0.12em] text-[#030b1f] opacity-0 transition-opacity duration-200 will-change-transform" />
    </div>
  );
}

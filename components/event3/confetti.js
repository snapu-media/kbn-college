// Lightweight confetti: a few dozen DOM pieces animated with the Web Animations
// API (transform + opacity only, so it runs on the compositor) and removed after.
const COLORS = ["#c6ff00", "#ff3d9a", "#2de2e6", "#ff8a00", "#9b5cff", "#ffe14d"];

export function burst(x, y, { count = 36, power = 1, colors = COLORS } = {}) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = document.createElement("div");
  box.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:200;overflow:hidden";
  document.body.appendChild(box);
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    const w = 6 + Math.random() * 7;
    const h = Math.random() > 0.5 ? w : w * 1.8;
    el.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${colors[i % colors.length]};border-radius:${Math.random() > 0.6 ? "50%" : "2px"};will-change:transform,opacity`;
    box.appendChild(el);
    const a = Math.random() * Math.PI * 2;
    const v = (220 + Math.random() * 420) * power;
    const dx = Math.cos(a) * v;
    const dy = Math.sin(a) * v - 260 * power;
    const r = (Math.random() - 0.5) * 900;
    el.animate(
      [
        { transform: "translate(-50%,-50%) rotate(0deg)", opacity: 1 },
        { transform: `translate(${dx * 0.75}px,${dy}px) rotate(${r * 0.5}deg)`, opacity: 1, offset: 0.35 },
        { transform: `translate(${dx}px,${dy + 650}px) rotate(${r}deg)`, opacity: 0 },
      ],
      { duration: 1300 + Math.random() * 700, easing: "cubic-bezier(.2,.65,.35,1)", fill: "forwards" }
    );
  }
  setTimeout(() => box.remove(), 2200);
}

"use client";
import { useEffect, useRef } from "react";

/*
  ParticleTitle — one lightweight <canvas> that
   1. plays the "Emergence" intro: a seed of light → swirling burst → particles flow into the word
   2. then stays as the hero title: particles breathe and scatter away from the cursor / finger.

  Performance notes
   - a few thousand particles in typed arrays, drawn as tiny rects batched by colour (no per-particle styles)
   - DPR capped at 1.5, fewer particles on small screens
   - the loop pauses when the canvas is off-screen or the tab is hidden
*/

const BLUES = ["#ffffff", "#eaf3ff", "#bfe0ff", "#8cc8ff", "#4da3ff", "#2f7bff"];
const SEED = 800;          // ms — glowing seed
const BURST = 1700;        // ms — end of burst / start of morph
const MORPH = 1000;        // ms — per-particle travel time
const STAGGER = 650;       // ms — left→right wave across the word
export const FORMED_AT = BURST + MORPH + STAGGER; // ≈ 3.35 s

const clamp01 = (p) => (p < 0 ? 0 : p > 1 ? 1 : p);
const easeOutExpo = (p) => { p = clamp01(p); return p >= 1 ? 1 : 1 - Math.pow(2, -10 * p); };
const easeInOutCubic = (p) => { p = clamp01(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };

function sample(text, ph, cvRect, cap) {
  const r = ph.getBoundingClientRect();
  const cs = getComputedStyle(ph);
  const fs = parseFloat(cs.fontSize);
  const W = Math.max(1, Math.ceil(r.width));
  const H = Math.max(1, Math.ceil(r.height));
  const off = document.createElement("canvas");
  off.width = W; off.height = H;
  const c = off.getContext("2d", { willReadFrequently: true });
  c.font = `${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
  if ("letterSpacing" in c && cs.letterSpacing !== "normal") c.letterSpacing = cs.letterSpacing;
  c.textAlign = "center";
  c.textBaseline = "alphabetic";
  const m = c.measureText(text);
  const y = H / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
  c.fillStyle = "#fff";
  c.fillText(text, W / 2, y);
  const data = c.getImageData(0, 0, W, H).data;
  const gap = Math.max(2, Math.round(fs / 58));
  const pts = [];
  for (let yy = 0; yy < H; yy += gap) {
    for (let xx = 0; xx < W; xx += gap) {
      if (data[(yy * W + xx) * 4 + 3] > 140) pts.push(xx, yy);
    }
  }
  // random subset (Fisher–Yates on pairs) if we have more points than the cap
  const count = pts.length / 2;
  const n = Math.min(count, cap);
  for (let i = 0; i < n; i++) {
    const j = i + ((Math.random() * (count - i)) | 0);
    const ax = pts[i * 2], ay = pts[i * 2 + 1];
    pts[i * 2] = pts[j * 2]; pts[i * 2 + 1] = pts[j * 2 + 1];
    pts[j * 2] = ax; pts[j * 2 + 1] = ay;
  }
  const ox = r.left - cvRect.left, oy = r.top - cvRect.top;
  const out = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { out[i * 2] = pts[i * 2] + ox; out[i * 2 + 1] = pts[i * 2 + 1] + oy; }
  return { pts: out, n, gap, left: ox, width: W };
}

export default function Particles({ text, placeholderRef, playIntro = true, skip = false, onFormed, className = "", colors = BLUES }) {
  const COLORS = colors;
  const canvasRef = useRef(null);
  const api = useRef({ skip: () => {} });
  const formedCb = useRef(onFormed);
  formedCb.current = onFormed;

  useEffect(() => { if (skip) api.current.skip(); }, [skip]);

  useEffect(() => {
    const cv = canvasRef.current;
    const ph = placeholderRef.current;
    if (!cv || !ph) return;
    const ctx = cv.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, H = 0, dpr = 1;
    let N = 0, size = 2;
    let X, Y, VX, VY, TX, TY, A0, R0, SP, DL, PH;
    let buckets = [];
    let start = performance.now();
    let physics = !playIntro || reduce;
    let formedFired = false;
    let raf = 0, running = false, visible = true;
    const mouse = { x: -9999, y: -9999, active: false };
    let cx = 0, cy = 0;

    const build = (keepPositions) => {
      const rect = cv.getBoundingClientRect();
      W = rect.width; H = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cap = W < 640 ? 1300 : W < 1024 ? 2000 : 2800;
      const s = sample(text, ph, rect, cap);
      const phr = ph.getBoundingClientRect();
      cx = phr.left - rect.left + phr.width / 2;
      cy = phr.top - rect.top + phr.height / 2;
      size = Math.max(1.3, s.gap * 0.72);

      if (!keepPositions || s.n !== N) {
        N = s.n;
        X = new Float32Array(N); Y = new Float32Array(N); VX = new Float32Array(N); VY = new Float32Array(N);
        TX = new Float32Array(N); TY = new Float32Array(N);
        A0 = new Float32Array(N); R0 = new Float32Array(N); SP = new Float32Array(N); DL = new Float32Array(N); PH = new Float32Array(N);
        const reach = Math.min(W, H) * 0.55;
        for (let i = 0; i < N; i++) {
          A0[i] = Math.random() * Math.PI * 2;
          R0[i] = reach * (0.15 + Math.pow(Math.random(), 0.7) * 0.85);
          SP[i] = (Math.random() < 0.5 ? -1 : 1) * (0.0006 + Math.random() * 0.0012);
          PH[i] = Math.random() * Math.PI * 2;
          X[i] = cx; Y[i] = cy;
        }
      }
      for (let i = 0; i < N; i++) {
        TX[i] = s.pts[i * 2]; TY[i] = s.pts[i * 2 + 1];
        DL[i] = ((TX[i] - s.left) / s.width) * STAGGER + Math.random() * 120;
        if (physics && !keepPositions) { X[i] = TX[i]; Y[i] = TY[i]; }
      }
      // colour buckets by horizontal position → gradient across the word
      buckets = COLORS.map(() => []);
      for (let i = 0; i < N; i++) {
        const t = Math.min(0.999, Math.max(0, (TX[i] - s.left) / s.width));
        buckets[(t * COLORS.length) | 0].push(i);
      }
    };

    const step = (now) => {
      // rAF timestamps can be slightly earlier than performance.now() → never let time go negative
      const t = Math.max(0, now - start);
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";

      // seed glow
      if (!physics && t < BURST + 400) {
        const k = Math.min(1, Math.max(0, t < SEED ? t / SEED : 1 - (t - SEED) / (BURST + 400 - SEED)));
        const pulse = 1 + Math.sin(t * 0.012) * 0.15;
        const rad = Math.max(1, (40 + 160 * (t < SEED ? easeOutExpo(t / SEED) : 1)) * pulse);
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        g.addColorStop(0, `rgba(234,243,255,${0.9 * k})`);
        g.addColorStop(0.25, `rgba(47,123,255,${0.4 * k})`);
        g.addColorStop(1, "rgba(10,42,102,0)");
        ctx.fillStyle = g;
        ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
      }

      if (!physics) {
        for (let i = 0; i < N; i++) {
          const ang = A0[i] + t * SP[i];
          let sx, sy;
          if (t < SEED) {
            const r = 3 + Math.random() * 6;
            sx = cx + Math.cos(ang) * r; sy = cy + Math.sin(ang) * r;
          } else {
            const p = easeOutExpo(Math.min(1, (t - SEED) / (BURST - SEED)));
            sx = cx + Math.cos(ang) * R0[i] * p;
            sy = cy + Math.sin(ang) * R0[i] * p * 0.62;
          }
          const q = Math.min(1, Math.max(0, (t - BURST - DL[i]) / MORPH));
          const e = easeInOutCubic(q);
          X[i] = sx + (TX[i] - sx) * e;
          Y[i] = sy + (TY[i] - sy) * e;
        }
        if (t >= FORMED_AT) {
          physics = true;
          VX.fill(0); VY.fill(0);
          if (!formedFired) { formedFired = true; formedCb.current?.(); }
        }
      } else {
        const R = W < 640 ? 70 : 110;
        const R2 = R * R;
        const tt = now * 0.0016;
        for (let i = 0; i < N; i++) {
          const bx = TX[i] + Math.sin(tt + PH[i]) * 0.9;
          const by = TY[i] + Math.cos(tt * 1.3 + PH[i]) * 0.9;
          VX[i] += (bx - X[i]) * 0.065;
          VY[i] += (by - Y[i]) * 0.065;
          if (mouse.active) {
            const dx = X[i] - mouse.x, dy = Y[i] - mouse.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < R2 && d2 > 0.01) {
              const d = Math.sqrt(d2);
              const f = (1 - d / R) * 7;
              VX[i] += (dx / d) * f; VY[i] += (dy / d) * f;
            }
          }
          VX[i] *= 0.82; VY[i] *= 0.82;
          X[i] += VX[i]; Y[i] += VY[i];
        }
      }

      // particles, batched by colour
      const half = size / 2;
      for (let b = 0; b < buckets.length; b++) {
        ctx.fillStyle = COLORS[b];
        const list = buckets[b];
        for (let k = 0; k < list.length; k++) {
          const i = list[k];
          ctx.fillRect(X[i] - half, Y[i] - half, size, size);
        }
      }

      // a soft shine that sweeps across the settled word every few seconds
      if (physics) {
        const period = 5200;
        const p = (now % period) / period;
        if (p < 0.35) {
          const band = (p / 0.35) * (W + 400) - 200;
          ctx.fillStyle = "rgba(255,255,255,0.75)";
          for (let i = 0; i < N; i += 2) {
            if (Math.abs(X[i] - band - (Y[i] - cy) * 0.35) < 22) ctx.fillRect(X[i] - half, Y[i] - half, size, size);
          }
        }
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const loop = (now) => {
      try {
        step(now);
      } catch (err) {
        // fail safe: snap particles to the word and release the intro instead of freezing
        console.error("[ParticleTitle]", err);
        physics = true;
        if (!formedFired) { formedFired = true; formedCb.current?.(); }
      }
      if (running) raf = requestAnimationFrame(loop);
    };
    const play = () => { if (!running && visible && !document.hidden) { running = true; raf = requestAnimationFrame(loop); } };
    const pause = () => { running = false; cancelAnimationFrame(raf); };

    // skip → jump straight to the morph
    api.current.skip = () => {
      if (physics) return;
      const t = performance.now() - start;
      if (t < BURST) start = performance.now() - BURST;
    };

    let ro, io, resizeT;
    const onResize = () => {
      clearTimeout(resizeT);
      resizeT = setTimeout(() => build(true), 150);
    };
    const onMove = (e) => {
      const r = cv.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
      mouse.active = mouse.y > -150 && mouse.y < r.height + 150;
    };
    const onLeave = () => { mouse.active = false; };
    const onVis = () => (document.hidden ? pause() : play());

    let cancelled = false;
    const init = async () => {
      try {
        const fam = getComputedStyle(ph).fontFamily;
        await document.fonts.load(`400 100px ${fam}`);
        await document.fonts.ready;
      } catch {}
      if (cancelled) return;
      try {
        build(false);
      } catch (err) {
        console.error("[ParticleTitle] build failed", err);
        formedCb.current?.();
        return;
      }
      start = performance.now();
      if (reduce) { physics = true; formedCb.current?.(); formedFired = true; }

      io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? play() : pause(); });
      io.observe(cv);
      ro = new ResizeObserver(onResize);
      ro.observe(cv);
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerleave", onLeave);
      document.addEventListener("visibilitychange", onVis);
      play();
    };
    init();

    return () => {
      cancelled = true;
      pause();
      io?.disconnect(); ro?.disconnect();
      clearTimeout(resizeT);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}

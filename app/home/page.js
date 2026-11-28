"use client";
import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import Intro from "@/components/home/Intro";
import Cursor from "@/components/home/Cursor";
import Nav from "@/components/home/Nav";
import Hero from "@/components/home/Hero";
import { Tapes, StoryStrip, Board, DeptRows } from "@/components/home/Story";
import { Programs } from "@/components/home/Tunnel";
import { Campus, Placements, Gallery } from "@/components/home/Campus";
import { Life, Awards, Notices } from "@/components/home/Life";
import { Tour, FAQ, FinalCTA, Footer, Floating } from "@/components/home/Finale";

export default function HomePage() {
  const [phase, setPhase] = useState("intro"); // intro → revealed → done
  const lenis = useLenis();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPhase("done");
    const safety = setTimeout(() => setPhase("done"), 6000);
    return () => clearTimeout(safety);
  }, []);

  useEffect(() => {
    const locked = phase === "intro";
    document.documentElement.style.overflow = locked ? "hidden" : "";
    if (lenis) locked ? lenis.stop() : lenis.start();
    if (locked) window.scrollTo(0, 0);
    return () => { document.documentElement.style.overflow = ""; };
  }, [phase, lenis]);

  const ready = phase !== "intro";

  return (
    <main className="relative overflow-x-clip bg-[#030b1f] text-[#0a2a66] selection:bg-[#2f7bff] selection:text-white">
      {phase !== "done" && (
        <Intro onReveal={() => setPhase((p) => (p === "intro" ? "revealed" : p))} onDone={() => setPhase("done")} />
      )}
      <Cursor />
      <Nav ready={ready} />
      <Hero ready={ready} />
      <Tapes />
      <StoryStrip />
      <Board />
      <DeptRows />
      <Programs />
      <Campus />
      <Placements />
      <Gallery />
      <Life />
      <Awards />
      <Notices />
      <Tour />
      <FAQ />
      <FinalCTA />
      <Footer />
      <Floating />
    </main>
  );
}

"use client";
import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import Intro from "@/components/cs/Intro";
import Cursor from "@/components/cs/Cursor";
import Nav from "@/components/cs/Nav";
import Hero from "@/components/cs/Hero";
import Programmes from "@/components/cs/Programmes";
import Journey from "@/components/cs/Journey";
import Labs from "@/components/cs/Labs";
import Events from "@/components/cs/Events";
import Faculty from "@/components/cs/Faculty";
import { Wins, CTA, Footer } from "@/components/cs/Finale";

export default function ComputerSciencePage() {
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
    <main className="relative overflow-x-clip bg-[#05060a] text-white selection:bg-[#22d3ee] selection:text-[#05060a]">
      {phase !== "done" && (
        <Intro onReveal={() => setPhase((p) => (p === "intro" ? "revealed" : p))} onDone={() => setPhase("done")} />
      )}
      <Cursor />
      <Nav ready={ready} />
      <Hero ready={ready} />
      <Programmes />
      <Journey />
      <Labs />
      <Events />
      <Faculty />
      <Wins />
      <CTA />
      <Footer />
    </main>
  );
}

"use client";
import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import Intro3 from "@/components/event3/Intro3";
import Cursor3 from "@/components/event3/Cursor3";
import Nav3 from "@/components/event3/Nav3";
import Hero3 from "@/components/event3/Hero3";
import Vibe3 from "@/components/event3/Vibe3";
import Wheel3 from "@/components/event3/Wheel3";
import Lineup3 from "@/components/event3/Lineup3";
import { Hosts, Finale, Footer3 } from "@/components/event3/Finale3";

export default function Event3Page() {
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
    <main className="relative overflow-x-clip bg-[#12002b] text-white selection:bg-[#c6ff00] selection:text-[#12002b]">
      {phase !== "done" && (
        <Intro3 onReveal={() => setPhase((p) => (p === "intro" ? "revealed" : p))} onDone={() => setPhase("done")} />
      )}
      <Cursor3 />
      <Nav3 ready={ready} />
      <Hero3 ready={ready} />
      <Vibe3 />
      <Wheel3 />
      <Lineup3 />
      <Hosts />
      <Finale />
      <Footer3 />
    </main>
  );
}

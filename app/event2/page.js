"use client";
import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import Intro2 from "@/components/event2/Intro2";
import Cursor2 from "@/components/event2/Cursor2";
import Nav2 from "@/components/event2/Nav2";
import Hero2 from "@/components/event2/Hero2";
import { NumberRows, FinalCTA, Footer2 } from "@/components/event2/Sections2";
import { TrackTunnel, CrewPasses } from "@/components/event2/Scenes2";
import { StoryStrip } from "@/components/event2/Story2";
import { EventStage } from "@/components/event2/Stage2";

export default function Event2Page() {
  const [phase, setPhase] = useState("intro"); // intro → revealed → done
  const lenis = useLenis();

  // skip the intro for reduced-motion users
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPhase("done");
    const safety = setTimeout(() => setPhase("done"), 7000);
    return () => clearTimeout(safety);
  }, []);

  // lock scroll during the intro
  useEffect(() => {
    const locked = phase === "intro";
    document.documentElement.style.overflow = locked ? "hidden" : "";
    if (lenis) locked ? lenis.stop() : lenis.start();
    if (locked) window.scrollTo(0, 0);
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [phase, lenis]);

  const ready = phase !== "intro";

  return (
    <main className="relative bg-[#f2ede4] text-[#111] selection:bg-[#ff4d1c] selection:text-[#111]">
      {phase !== "done" && (
        <Intro2 onReveal={() => setPhase((p) => (p === "intro" ? "revealed" : p))} onDone={() => setPhase("done")} />
      )}
      <Cursor2 />
      <Nav2 ready={ready} />
      <Hero2 ready={ready} />
      <StoryStrip />
      <NumberRows />
      <TrackTunnel />
      <EventStage />
      <CrewPasses />
      <FinalCTA />
      <Footer2 />
    </main>
  );
}

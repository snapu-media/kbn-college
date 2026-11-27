"use client";
import { useCallback, useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import Cursor from "@/components/Cursor";
import { ScrollProgress, FloatingActions } from "@/components/Effects";
import { Footer } from "@/components/InfoSections";
import EventIntro from "@/components/event/EventIntro";
import EventNav from "@/components/event/EventNav";
import EventHero from "@/components/event/EventHero";
import { Tickers, FestStats, Tracks, Lineup, RegisterTicket } from "@/components/event/EventSections";

export default function EventPage() {
  // intro → opening (iris reveal) → done
  const [phase, setPhase] = useState("intro");
  const [formed, setFormed] = useState(false);
  const [skip, setSkip] = useState(false);
  const [playIntro, setPlayIntro] = useState(true);
  const lenis = useLenis();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlayIntro(false);
      setPhase("done");
    }
  }, []);

  // once the particles settle into the word, hold a beat, then open the iris
  const onFormed = useCallback(() => setFormed(true), []);
  useEffect(() => {
    if (!formed || phase !== "intro") return;
    const id = setTimeout(() => setPhase("opening"), skip ? 250 : 750);
    return () => clearTimeout(id);
  }, [formed, phase, skip]);

  useEffect(() => {
    if (!playIntro) return;
    const id = setTimeout(() => setFormed(true), 7000);
    return () => clearTimeout(id);
  }, [playIntro]);

  const onIntroDone = useCallback(() => setPhase("done"), []);

  useEffect(() => {
    const locked = phase !== "done";
    if (locked) { lenis?.stop(); document.body.style.overflow = "hidden"; }
    else { lenis?.start(); document.body.style.overflow = ""; }
  }, [phase, lenis]);

  return (
    <div id="top" className="dark bg-[#07040d]">
      {phase !== "done" && (
        <EventIntro opening={phase === "opening"} onSkip={() => setSkip(true)} onDone={onIntroDone} />
      )}
      <ScrollProgress />
      <Cursor />
      <EventNav ready={phase !== "intro"} />
      <main>
        <EventHero phase={phase} formed={formed} skip={skip} playIntro={playIntro} onFormed={onFormed} />
        <Tickers />
        <FestStats />
        <Tracks />
        <Lineup />
        <RegisterTicket />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

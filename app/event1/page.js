"use client";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useLenis } from "lenis/react";
import Cursor from "@/components/Cursor";
import { ScrollProgress, FloatingActions } from "@/components/Effects";
import { Footer } from "@/components/InfoSections";
import EventNav from "@/components/event/EventNav";
import { Tickers, FestStats, Tracks, Lineup, RegisterTicket } from "@/components/event/EventSections";
import LightsIntro from "@/components/event1/LightsIntro";
import LightsHero from "@/components/event1/LightsHero";

/* UDBHAV 2027 — "Lights Up" version (cinematic intro + flashlight hero) */
export default function Event1Page() {
  const [intro, setIntro] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const ready = revealed || !intro;
  const lenis = useLenis();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setIntro(false);
  }, []);

  useEffect(() => {
    if (intro) { lenis?.stop(); document.body.style.overflow = "hidden"; }
    else { lenis?.start(); document.body.style.overflow = ""; }
  }, [intro, lenis]);

  const onReveal = useCallback(() => setRevealed(true), []);
  const onDone = useCallback(() => setIntro(false), []);

  return (
    <div id="top" className="dark bg-[#07040d]">
      <AnimatePresence>{intro && <LightsIntro key="intro" onReveal={onReveal} onDone={onDone} />}</AnimatePresence>
      <ScrollProgress />
      <Cursor />
      <EventNav ready={ready} />
      <main>
        <LightsHero ready={ready} />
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

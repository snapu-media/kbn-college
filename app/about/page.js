"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, LayoutGroup } from "framer-motion";
import { useLenis } from "lenis/react";
import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";
import { ScrollProgress, FloatingActions } from "@/components/Effects";
import { Journey } from "@/components/AcademicSections";
import { Footer } from "@/components/InfoSections";
import SplashIntro from "@/components/about/SplashIntro";
import AboutHero from "@/components/about/AboutHero";

export default function AboutPage() {
  const [splash, setSplash] = useState(true);
  const lenis = useLenis();

  // skip the intro for users who prefer reduced motion
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setSplash(false);
  }, []);

  // lock scrolling while the intro plays
  useEffect(() => {
    if (splash) { lenis?.stop(); document.body.style.overflow = "hidden"; }
    else { lenis?.start(); document.body.style.overflow = ""; }
  }, [splash, lenis]);

  return (
    <LayoutGroup>
      <AnimatePresence>{splash && <SplashIntro onDone={() => setSplash(false)} />}</AnimatePresence>
      <ScrollProgress />
      <Cursor />
      <Navbar />
      <main>
        <AboutHero ready={!splash} />
        <div id="story">
          <Journey />
        </div>
      </main>
      <Footer />
      <FloatingActions />
    </LayoutGroup>
  );
}

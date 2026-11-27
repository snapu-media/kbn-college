import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";
import Hero from "@/components/Hero";
import { Preloader, ScrollProgress, FloatingActions } from "@/components/Effects";
import { About, Stats, Programs, Journey } from "@/components/AcademicSections";
import { Campus, Placements, Gallery, StudentLife, Achievements } from "@/components/CampusSections";
import { Notices, Tour, FAQ, AdmissionsCTA, Footer } from "@/components/InfoSections";

export default function Home() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Stats />
        <Programs />
        <Journey />
        <Campus />
        <Placements />
        <Gallery />
        <StudentLife />
        <Achievements />
        <Notices />
        <Tour />
        <FAQ />
        <AdmissionsCTA />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}

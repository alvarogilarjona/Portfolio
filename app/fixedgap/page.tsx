import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import FixedGapHero from "@/components/fixedgap/FixedGapHero";
import ProblemSolution from "@/components/fixedgap/ProblemSolution";
import ProductFlow from "@/components/fixedgap/ProductFlow";
import Timeline from "@/components/fixedgap/Timeline";
import TeamAndPositioning from "@/components/fixedgap/TeamAndPositioning";
import Sponsors from "@/components/fixedgap/Sponsors";
import Contact from "@/components/Contact";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FixedGap — Álvaro Gil Arjona",
  description:
    "FixedGap: post-stroke recovery monitoring through webcam-based computer vision. 2nd place worldwide at Harvard Health Systems Innovation Lab.",
};

export default function FixedGapPage() {
  return (
    <>
      <Nav variant="sub" />
      <main>
        <FixedGapHero />
        <ProblemSolution />
        <ProductFlow />
        <Timeline />
        <TeamAndPositioning />
        <Sponsors />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FixedGapTeaser from "@/components/FixedGapTeaser";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav variant="home" />
      <main>
        <Hero />
        <About />
        <FixedGapTeaser />
        <Experience />
        <Achievements />
        <Education />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

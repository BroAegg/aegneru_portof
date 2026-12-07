import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import SelectedWork from "@/components/projects/SelectedWork";
import ExperienceSection from "@/components/about/ExperienceSection";
import CredentialsSection from "@/components/certificates/CredentialsSection";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/footer/Footer";
import { Reveal } from "@/components/ui/MotionPrimitives";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <SelectedWork />
        <Reveal>
          <ExperienceSection />
        </Reveal>
        <Reveal>
          <CredentialsSection />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </main>
      <Footer />
    </>
  );
}

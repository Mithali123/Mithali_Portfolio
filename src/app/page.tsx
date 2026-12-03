import { Header } from "@/components/Header";
import { ScrollReset } from "@/components/ScrollReset";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Expertise } from "@/components/Expertise";
import { FeaturedWork } from "@/components/FeaturedWork";
import { Research } from "@/components/Research";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <ScrollReset />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Expertise />
        <FeaturedWork />
        <Research />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

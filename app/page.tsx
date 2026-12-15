import { About } from "@/components/portfolio/About";
import { Contact } from "@/components/portfolio/Contact";
import { Experience } from "@/components/portfolio/Experience";
import { Footer } from "@/components/portfolio/Footer";
import { Hero } from "@/components/portfolio/Hero";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";
import { Testimonials } from "@/components/portfolio/Testimonials";

export default function Home() {
  return (
    <main id="main-content" className="relative isolate overflow-clip">
      <div
        aria-hidden="true"
        className="grain-overlay pointer-events-none fixed inset-0 z-[1]"
      />
      <div
        data-portrait-story
        className="portrait-story relative overflow-clip"
      >
        <Hero />
        <About />
      </div>
      <Skills />
      <Projects />
      <Experience />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}

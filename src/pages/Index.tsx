import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Education } from "@/components/portfolio/Education";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

const Index = () => {
  return (
    <main className="min-h-screen" style={{
      background: `radial-gradient(at 82% 63%, #f3f8ff 0px, transparent 50%),
                    radial-gradient(at 75% 96%, #deecff 0px, transparent 50%),
                    radial-gradient(at 7% 56%, #c6cfff 0px, transparent 50%),
                    radial-gradient(at 55% 53%, #e8d3ff 0px, transparent 50%),
                    #f3f8ff`,
      backgroundAttachment: 'fixed'
    }}>
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;

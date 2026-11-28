import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import CoreStrengths from "@/components/CoreStrengths";
import About from "@/components/About";
import Experience from "@/components/Experience";
import FeaturedProjects from "@/components/FeaturedProjects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="wrap" id="top">
      <Nav />
      <div className="view">
        <Hero />
        <About />
        <CoreStrengths />
        <Experience />
        <FeaturedProjects />
        <Contact />
      </div>
      <Footer />
    </div>
  );
}

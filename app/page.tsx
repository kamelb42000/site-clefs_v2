import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Missions from "@/components/Missions";
import WhyClefs from "@/components/WhyClefs";
import Impact from "@/components/Impact";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Missions />
      <WhyClefs />
      <Impact />
      <Contact />
      <Footer />
    </main>
  );
}

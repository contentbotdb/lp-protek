import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Promises from "./components/Promises";
import Testimonials from "./components/Testimonials";
import TrustValues from "./components/TrustValues";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <HowItWorks />
      <Promises />
      <Testimonials />
      <TrustValues />
      <FAQ />
      <Contact />
      <Footer />
    </>
  );
}

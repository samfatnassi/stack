import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ClientTicker from "@/components/ClientTicker";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Work from "@/components/Work";
import WhyUs from "@/components/WhyUs";
import CaseStudies from "@/components/CaseStudies";
import Reviews from "@/components/Reviews";
import Industries from "@/components/Industries";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ClientTicker />
      <Services />
      <Stats />
      <Work />
      <WhyUs />
      <CaseStudies />
      <Reviews />
      <Industries />
      <Contact />
      <Footer />
    </main>
  );
}

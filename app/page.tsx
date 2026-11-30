import About from "@/components/About";
import Banner from "@/components/Banner";
import ClipPaths from "@/components/ClipPaths";
import Cta from "@/components/Cta";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Portfolio from "@/components/Portfolio";
import Pricing from "@/components/Pricing";
import RevealObserver from "@/components/RevealObserver";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import { GalleryTicker, ServiceTicker } from "@/components/Tickers";

export default function Home() {
  return (
    <>
      <ClipPaths />
      <Navbar />
      <main>
        <Hero />
        <About />
        <GalleryTicker />
        <ServiceTicker />
        <Services />
        <Portfolio />
        <Testimonials />
        <Banner />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}

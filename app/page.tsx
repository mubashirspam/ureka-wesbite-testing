import About from "@/components/About";
import Banner from "@/components/Banner";
import Cta from "@/components/Cta";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import Pricing from "@/components/Pricing";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import { GalleryTicker, ServiceTicker } from "@/components/Tickers";

export default function Home() {
  return (
    <>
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
    </>
  );
}

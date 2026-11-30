import type { Metadata } from "next";
import Banner from "@/components/Banner";
import Cta from "@/components/Cta";
import Faq from "@/components/Faq";
import AboutIntro from "@/components/sections/AboutIntro";
import Counters from "@/components/sections/Counters";
import Team from "@/components/sections/Team";
import Testimonials from "@/components/Testimonials";
import { GalleryTicker } from "@/components/Tickers";

export const metadata: Metadata = { title: "About Us - Ureka" };

export default function AboutPage() {
  return (
    <>
      <GalleryTicker variant="about" />
      <AboutIntro />
      <Counters />
      <Team />
      <Testimonials />
      <Banner variant="dark" />
      <Faq />
      <Cta />
    </>
  );
}

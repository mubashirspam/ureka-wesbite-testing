import type { Metadata } from "next";
import Cta from "@/components/Cta";
import ServicesGrid from "@/components/sections/ServicesGrid";
import ServicesHero from "@/components/sections/ServicesHero";
import Testimonials from "@/components/Testimonials";
import { ServiceTicker } from "@/components/Tickers";

export const metadata: Metadata = { title: "Services - Ureka" };

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServiceTicker variant="services" />
      <ServicesGrid />
      <Testimonials />
      <Cta />
    </>
  );
}

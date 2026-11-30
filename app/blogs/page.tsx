import type { Metadata } from "next";
import Cta from "@/components/Cta";
import BlogList from "@/components/sections/BlogList";
import BlogsHero from "@/components/sections/BlogsHero";
import Testimonials from "@/components/Testimonials";
import { ServiceTicker } from "@/components/Tickers";

export const metadata: Metadata = { title: "Blogs - Ureka" };

export default function BlogsPage() {
  return (
    <>
      <BlogsHero />
      <ServiceTicker variant="blog" />
      <BlogList />
      <Testimonials />
      <Cta />
    </>
  );
}

import type { Metadata } from "next";
import Cta from "@/components/Cta";
import ProjectList from "@/components/ProjectList";
import ProjectsHero from "@/components/sections/ProjectsHero";
import Testimonials from "@/components/Testimonials";

export const metadata: Metadata = { title: "Projects - Ureka" };

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
      <section className="px-p2 py-p7">
        <div className="mx-auto w-full max-w-[1232px]">
          <div className="relative flex flex-col gap-g11">
            <ProjectList />
          </div>
        </div>
      </section>
      <Testimonials />
      <Cta />
    </>
  );
}

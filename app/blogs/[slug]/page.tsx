import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Cta from "@/components/Cta";
import Testimonials from "@/components/Testimonials";
import RichText from "@/components/ui/RichText";
import Split from "@/components/ui/Split";
import { blogs } from "@/lib/content";
import { img } from "@/lib/img";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const b = blogs.find((x) => x.slug === slug);
  return { title: b ? `${b.title} - Ureka` : "Blog - Ureka" };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const b = blogs.find((x) => x.slug === slug);
  if (!b) notFound();

  return (
    <>
      <section className="px-p2 py-p7">
        <div className="mx-auto w-full max-w-[1232px]">
          <div className="flex flex-col items-center gap-g11">
            <h1
              data-reveal
              className="group/split max-w-[780px] text-center font-heading text-h2 leading-xl font-normal text-n4 uppercase"
            >
              <Split text={b.title} />
            </h1>
            <img
              src={img(b.thumbnail)}
              alt=""
              className="w-full border-[10px] border-n1"
            />
            <RichText
              html={b.body}
              className="-mb-5 flex max-w-[1000px] flex-col gap-4"
            />
          </div>
        </div>
      </section>
      <Testimonials />
      <Cta />
    </>
  );
}

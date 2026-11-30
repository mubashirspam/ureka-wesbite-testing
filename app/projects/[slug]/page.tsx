import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Cta from "@/components/Cta";
import Testimonials from "@/components/Testimonials";
import RichText from "@/components/ui/RichText";
import Split from "@/components/ui/Split";
import { projects } from "@/lib/content";
import { img } from "@/lib/img";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p ? `${p.title} - Ureka` : "Project - Ureka" };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <>
      <section className="px-p2 pt-p9 pb-p7">
        <div className="mx-auto w-full max-w-[1232px]">
          <div className="flex flex-col items-center gap-g11">
            <div className="relative mx-auto flex max-w-[1100px] flex-row text-center">
              <h1
                data-reveal
                className="group/split text-center font-heading text-h2 leading-l font-normal text-n4 uppercase"
              >
                <Split text={p.title} />
              </h1>
            </div>

            <div className="flex w-full flex-col gap-g9">
              <div className="grid grid-cols-4 gap-g5 max-tab:grid-cols-2">
                {p.info.map((info, i) => (
                  <div
                    key={info.label}
                    className="flex items-center gap-g3 max-mob:flex-col max-mob:items-start"
                  >
                    <div className="flex h-[70px] w-[70px] min-w-[70px] items-center justify-center rounded-full border border-[#2a2a2a1a] bg-n2 max-mob:h-[50px] max-mob:w-[50px] max-mob:min-w-[50px] max-mob:px-3">
                      <img src={img(p.icons[i])} alt="" />
                    </div>
                    <div className="flex flex-col items-start">
                      <p className="font-heading text-b2 font-normal tracking-l text-n4 uppercase">
                        {info.value}
                      </p>
                      <p className="text-b4 font-normal text-n4">
                        {info.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <img
                src={img(p.thumbnail)}
                alt=""
                className="border-[10px] border-n1 max-tab:border-[7px] max-mobl:border-[6px] max-mob:border-4"
              />
            </div>

            <RichText
              html={p.body}
              className="-mt-5 flex max-w-[1000px] flex-col items-start gap-g3 max-mob:-mt-[10px] max-mob:gap-[13px]"
            />
          </div>
        </div>
      </section>
      <Testimonials />
      <Cta />
    </>
  );
}

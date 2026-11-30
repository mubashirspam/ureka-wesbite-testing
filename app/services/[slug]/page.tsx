import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Cta from "@/components/Cta";
import Testimonials from "@/components/Testimonials";
import RichText from "@/components/ui/RichText";
import Split from "@/components/ui/Split";
import { cn } from "@/lib/cn";
import { services } from "@/lib/content";
import { img } from "@/lib/img";

type Props = { params: Promise<{ slug: string }> };

const statStyles = [
  { bg: "bg-c5", light: false },
  { bg: "bg-forest", light: true },
  { bg: "bg-c3", light: false },
  { bg: "bg-c2", light: true },
];

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return { title: s ? `${s.title} - Ureka` : "Service - Ureka" };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();

  return (
    <>
      <section className="px-p2 py-p7">
        <div className="mx-auto w-full max-w-[1232px]">
          <div className="flex flex-col gap-g11">
            <div>
              <h1
                data-reveal
                className="group/split mx-auto max-w-[720px] text-center font-heading text-h2 leading-l font-normal text-n4 uppercase"
              >
                <Split text={s.title} />
              </h1>
            </div>

            <div className="flex flex-col gap-g4">
              <img
                src={img(s.thumbnail)}
                alt=""
                className="w-full border-[10px] border-n1 max-tab:border-8 max-mobl:border-[6px] max-mob:border-4"
              />
              <div className="grid grid-cols-4 gap-[10px] max-tab:grid-cols-2">
                {s.stats.map((stat, i) => {
                  const st = statStyles[i % statStyles.length];
                  return (
                    <div
                      key={stat.label}
                      className={cn(
                        "flex flex-col gap-1 border border-n1 p-p2",
                        st.bg,
                      )}
                    >
                      <h2 className={st.light ? "text-n1" : undefined}>
                        {stat.value}
                      </h2>
                      <p
                        className={cn(
                          "font-body text-b4 leading-xl font-bold",
                          st.light ? "text-n1" : "text-n4",
                        )}
                      >
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <RichText
              html={s.body}
              className="mx-auto -mt-10 -mb-5 flex max-w-[1000px] flex-col gap-5 max-mob:-mt-5 max-mob:-mb-4 max-mob:gap-4"
            />
          </div>
        </div>
      </section>
      <Testimonials />
      <Cta />
    </>
  );
}

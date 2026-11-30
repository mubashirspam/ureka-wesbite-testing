import Cta from "../Cta";
import Split from "../ui/Split";
import type { LegalDoc } from "@/lib/legal";

/** Renders text, turning [[label|href]] markers into links. */
function withLinks(text: string) {
  return text.split(/(\[\[[^\]]+\]\])/).map((part, i) => {
    const m = part.match(/^\[\[([^|]+)\|([^\]]+)\]\]$/);
    return m ? (
      <a
        key={i}
        href={m[2]}
        className="text-[#2a2a2ab3] no-underline transition-all duration-300 ease-in-out hover:text-n4"
      >
        {m[1]}
      </a>
    ) : (
      part
    );
  });
}

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <section className="px-p2 py-p7">
        <div className="mx-auto w-full max-w-[1232px]">
          <div className="relative flex flex-col items-center gap-g1 text-center">
            <h1
              data-reveal
              className="group/split font-heading text-h1 leading-xl font-normal text-n4 uppercase"
            >
              <Split text={doc.title} />
            </h1>
            <p className="leading-m text-n3">{doc.subtitle}</p>
          </div>
        </div>
      </section>
      <section className="px-p2 pb-p7">
        <div className="mx-auto w-full max-w-[1000px]">
          <div
            data-reveal
            className="flex flex-col items-start gap-g10 opacity-0 transition-opacity duration-[1500ms] ease-out-quad inview:opacity-100"
          >
            <h2 className="font-heading text-h4 leading-2xl font-normal tracking-m text-n4 uppercase">
              {doc.intro}
            </h2>
            <div className="flex flex-col gap-g7">
              {doc.sections.map((s) => (
                <div key={s.title} className="flex flex-col gap-g3">
                  <p className="font-heading text-h4 leading-2xl font-normal tracking-m text-n4 uppercase">
                    {s.title}
                  </p>
                  {s.body.map((b, i) => (
                    <p key={i}>{withLinks(b)}</p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}

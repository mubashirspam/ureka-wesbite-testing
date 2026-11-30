import { cn } from "@/lib/cn";
import { img } from "@/lib/img";
import SectionLabel from "../ui/SectionLabel";
import Split from "../ui/Split";
import Ticker from "../ui/Ticker";

type Member = {
  name: string;
  role: string;
  photo: string;
  clip: string;
  bg: string;
  dark?: boolean;
};

const P1 = "2391dfd64d220b2954bd35534ba6-1-be2279.webp";
const P2 = "66a574ad7e342a890dbbd7e15f9f-1-0fb185.webp";
const P3 = "1226d21af8b306f9216ff40d830b-1-a7da23.webp";
const P4 = "99f07634a90660303be5954cafaee5e81a946a25-73f45.webp";
const P5 = "f1ce26694988b78395d9b1106eee7dd4a4c075f5-da946.webp";

const m = (
  name: string,
  role: string,
  photo: string,
  clip: string,
  bg: string,
  dark = false,
): Member => ({
  name,
  role,
  photo,
  clip,
  bg,
  dark,
});

// Columns: single card or a stacked pair, as in the original layout
const columns: Member[][] = [
  [m("Mark Robert", "Digital Strategist", P1, "clip-member-1", "bg-c2")],
  [
    m("Jessica Lang", "Marketing Officer", P2, "clip-member-2", "bg-c4"),
    m("David Kim", "Creative Director", P3, "clip-member-3", "bg-c7", true),
  ],
  [m("Mark Ellison", "Product Manager", P1, "clip-member-1", "bg-c5", true)],
  [
    m("Rachel Chen", "Senior Developer", P4, "clip-member-3", "bg-c1"),
    m("Emily Rivera", "Business Consultant", P2, "clip-member-2", "bg-c4"),
  ],
  [m("Samuel Osei", "Managing Director", P5, "clip-member-1", "bg-c2")],
  [
    m("Natalie Hughes", "Marketing Lead", P2, "clip-member-2", "bg-c4"),
    m("Liam Carter", "Design Lead", P3, "clip-member-3", "bg-c5", true),
  ],
];

function MemberCard({ member }: { member: Member }) {
  return (
    <div
      className={cn(
        "flex w-[292px] min-w-[292px] flex-col gap-g4 px-[10px] pt-[10px] pb-5 max-tab:w-[220px] max-tab:min-w-[220px] max-mob:w-[200px] max-mob:min-w-[200px]",
        member.bg,
      )}
    >
      <div
        className="h-[272px] w-full overflow-hidden bg-n2 max-tab:h-[200px] max-mob:h-[170px]"
        style={{ clipPath: `url(#${member.clip})` }}
      >
        <img
          src={img(member.photo)}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="pl-[10px]">
        <p
          className={cn(
            "font-heading text-h4 leading-2xl font-normal tracking-m uppercase",
            member.dark ? "text-n4" : "text-n1",
          )}
        >
          {member.name}
        </p>
        <p
          className={cn(
            "text-b3 font-normal",
            member.dark ? "text-n4" : "text-n1",
          )}
        >
          {member.role}
        </p>
      </div>
    </div>
  );
}

export default function Team() {
  return (
    <section className="overflow-hidden bg-n4 bg-[url('/images/mask-group-11-9ec09.svg')] bg-cover bg-fixed bg-center bg-no-repeat px-p2 pt-p11 pb-p7">
      <div className="mx-auto w-full max-w-[1232px]">
        <div className="relative flex flex-col gap-g11">
          <div className="static mx-auto flex flex-col items-center gap-g5 text-center">
            <SectionLabel
              white
              className="absolute -top-[46px] ml-[100px] rotate-[-11deg] bg-c2 max-mobl:static max-mobl:ml-0 max-mobl:rotate-none"
            >
              our members
            </SectionLabel>
            <h2 data-reveal className="group/split text-n1">
              <Split text="Meet Our Team" />
            </h2>
          </div>

          <div
            data-reveal
            className="flex justify-center gap-g5 opacity-0 transition-opacity duration-[1500ms] ease-out-quad inview:opacity-100"
          >
            <Ticker
              copies={3}
              duration={20}
              gap="var(--g5)"
              trackClassName="items-center gap-g5"
            >
              {columns.map((col, i) =>
                col.length === 1 ? (
                  <MemberCard key={i} member={col[0]} />
                ) : (
                  <div
                    key={i}
                    className="flex flex-col gap-g4 max-mob:flex-row"
                  >
                    {col.map((mem) => (
                      <MemberCard key={mem.name} member={mem} />
                    ))}
                  </div>
                ),
              )}
            </Ticker>
          </div>
        </div>
      </div>
    </section>
  );
}

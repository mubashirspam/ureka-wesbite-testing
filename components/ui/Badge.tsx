import { cn } from "@/lib/cn";
import { img } from "@/lib/img";

/** Round "We build brands, websites & growth campaigns" badge with spinning text.
 *  Pass the position (relative/absolute) via `className`. */
export default function Badge({
  shape = "group-19-41a6c.svg",
  text = "badge-text-hero-f173d.svg",
  logo = "layer-2-d8f87.svg",
  className,
}: {
  shape?: string;
  text?: string;
  logo?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex w-full items-center justify-center", className)}>
      <img src={img(shape)} alt="" className="w-full" />
      <img
        src={img(text)}
        alt=""
        className="absolute w-[63%] animate-spin-10"
      />
      <img src={img(logo)} alt="" className="absolute w-[30%]" />
    </div>
  );
}

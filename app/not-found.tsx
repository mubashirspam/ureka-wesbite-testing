import Button from "@/components/ui/Button";
import { img } from "@/lib/img";

export default function NotFound() {
  return (
    <section className="px-p2 py-p7">
      <div className="mx-auto w-full max-w-[1232px]">
        <div className="mx-auto flex max-w-[740px] flex-col items-center gap-g11">
          <div className="relative flex flex-col items-center text-center">
            <h1 className="absolute top-0 font-body text-h1 leading-s font-bold text-n4 normal-case">
              Oops!
            </h1>
            <img
              src={img("621587e54dad03b4a7026b6e8aa2a7-group-307-af8f6.svg")}
              alt="404 error"
              className="mt-5 w-full xl2:mt-10 max-tab:mt-[35px] max-tab:w-1/2 max-mobl:mt-[25px] max-mobl:w-[60%] max-mob:mt-5 max-mob:w-[80%] max-mob:max-w-[300px]"
            />
          </div>
          <Button href="/">Go Back to Home</Button>
        </div>
      </div>
    </section>
  );
}

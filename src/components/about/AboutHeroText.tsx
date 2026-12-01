import Link from "next/link";
import { ABOUT_HERO_TEXT } from "@/constants/aboutPage/aboutPage";

export default function AboutHeroText() {
  const data = ABOUT_HERO_TEXT;

  return (
    <section className="relative flex min-h-svh w-full items-center justify-center overflow-hidden bg-black pb-20 pt-32 text-center text-paper">
      {/* Two very soft glows (teal and orange): a quiet nod to colour grading */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-[18%] h-[26rem] w-[26rem] rounded-full bg-teal-500/10 blur-3xl" />
        <div className="absolute bottom-[14%] right-[8%] h-[26rem] w-[26rem] rounded-full bg-orange-400/10 blur-3xl" />
      </div>

      <div className="site-container relative">
        {/* Small label */}
        <p className="about-rise mb-10 flex items-center justify-center gap-4 font-sans text-[11px] uppercase tracking-[0.35em] text-neutral-500 md:mb-14">
          <span className="h-px w-10 bg-neutral-700" />
          About
          <span className="h-px w-10 bg-neutral-700" />
        </p>

        {/* Three lines: the first is brightest, the others softer */}
        <div className="mx-auto max-w-4xl space-y-3 font-serif text-3xl font-light leading-[1.25] tracking-tight sm:space-y-5 sm:text-4xl md:text-5xl lg:text-6xl">
          <p className="about-rise text-balance text-paper">{data.line1}</p>

          <p className="about-rise text-balance text-paper/60 [--d:0.2s]">
            {data.line2}
          </p>

          <p className="about-rise text-balance text-paper/60 [--d:0.4s]">
            {data.line3Prefix}{" "}
            <Link
              href={data.linkHref}
              className="text-paper underline decoration-neutral-500 decoration-1 underline-offset-[10px] transition-colors duration-300 hover:decoration-white"
            >
              {data.underlinedPhrase}
            </Link>
            {data.line3Suffix}
          </p>
        </div>
      </div>
    </section>
  );
}
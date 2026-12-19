import Image from "next/image";
import { ABOUT_APPROACH_DATA } from "@/constants/aboutPage/aboutApproach";

export default function AboutApproach() {
  const data = ABOUT_APPROACH_DATA;

  return (
    <section className="section-y w-full border-t border-white/10 bg-black text-paper">
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Portrait: second on mobile, left on desktop */}
          <div className="reveal relative order-2 mx-auto w-full max-w-sm lg:order-1 lg:col-span-5 lg:mx-0 lg:max-w-md">
            {/* Offset outline (mirrors the Bio portrait) */}
            <div
              aria-hidden
              className="absolute inset-0 -translate-x-4 translate-y-4 border border-white/20 md:-translate-x-5 md:translate-y-5"
            />
            <div className="group relative aspect-[3/4] w-full overflow-hidden bg-neutral-900">
              <Image
                src={data.portraitImage}
                alt={data.portraitAlt}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 384px, 448px"
                className="object-cover grayscale contrast-[1.12] brightness-[0.98] transition-transform duration-[1500ms] ease-out lg:group-hover:scale-105"
              />
            </div>
          </div>

          {/* Text: first on mobile, right on desktop */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <p className="mb-8 flex items-center gap-4 font-sans text-[11px] uppercase tracking-[0.3em] text-neutral-500">
              <span className="h-px w-10 bg-neutral-700" />
              My Approach
            </p>

            {/* Heading: first line bright, second softer */}
            <h2 className="reveal mb-10 font-serif text-4xl font-light italic leading-[1.2] tracking-tight md:text-5xl lg:text-6xl">
              <span className="block text-white">{data.headingLine1}</span>
              <span className="block text-paper/50">{data.headingLine2}</span>
            </h2>

            <div className="reveal max-w-2xl space-y-6 font-sans font-light leading-relaxed">
              {/* Lead paragraph */}
              <p className="text-base text-paper/90 md:text-lg">
                {data.paragraph1}
              </p>

              <p className="text-sm text-paper/60 md:text-base">
                {data.paragraph2Part1}
                <span className="font-normal italic text-white">
                  {data.paragraph2Emphasis}
                </span>
                {data.paragraph2Part2}
              </p>

              <p className="text-sm text-paper/60 md:text-base">
                {data.paragraph3Part1}
                <span className="font-normal italic text-white">
                  {data.paragraph3Emphasis}
                </span>
                {data.paragraph3Part2}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
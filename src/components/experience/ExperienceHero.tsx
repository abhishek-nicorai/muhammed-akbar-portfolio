import Image from "next/image";
import { EXPERIENCE_HERO_DATA } from "@/constants/experiencePage/experience";

export default function ExperienceHero() {
  const data = EXPERIENCE_HERO_DATA;

  return (
    <section className="w-full pb-20 pt-6 text-ink-900 md:pb-32 md:pt-10">
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Photo with an offset outline behind it */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-6 lg:mx-0 lg:max-w-none">
            <div
              aria-hidden
              className="absolute inset-0 -translate-x-4 translate-y-4 border border-ink-300 md:-translate-x-5 md:translate-y-5"
            />
            <div className="group relative aspect-[4/5] w-full overflow-hidden bg-ink-100 lg:aspect-[3/4]">
              <div className="gallery-image absolute inset-0">
                <Image
                  src={data.image}
                  alt={data.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover object-center transition-transform duration-[1500ms] ease-out lg:group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="lg:col-span-6">
            <span
              aria-hidden
              className="about-rise mb-8 block h-px w-10 bg-ink-300"
            />

            <h1 className="about-rise font-serif text-5xl font-light leading-[1.1] tracking-tight text-ink-900 md:text-6xl">
              {data.title}
            </h1>
            <p className="about-rise mt-3 font-serif text-2xl font-light italic text-ink-500 [--d:0.1s] md:text-3xl">
              {data.subheading}
            </p>

            <div className="about-rise mt-10 max-w-xl space-y-6 font-sans font-light leading-relaxed [--d:0.2s]">
              {/* Lead paragraph */}
              <p className="text-base text-ink-900 md:text-lg">
                {data.introParagraph}
              </p>
              <p className="text-sm text-ink-700 md:text-base">
                {data.colorGradingParagraph}
              </p>
            </div>

            {/* Signature points: a quiet ruled list */}
            {/* <ul className="about-rise mt-10 max-w-xl divide-y divide-ink-100 border-y border-ink-100 font-sans [--d:0.3s]">
              {data.highlights.map((item, i) => (
                <li key={item} className="flex items-baseline gap-5 py-4">
                  <span className="text-[11px] tracking-[0.3em] text-ink-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs uppercase tracking-[0.25em] text-ink-900">
                    {item}
                  </span>
                </li>
              ))}
            </ul> */}
          </div>
        </div>
      </div>
    </section>
  );
}
import Image from "next/image";
import { ABOUT_QUOTE_BANNER_DATA } from "@/constants/aboutPage/aboutQuoteBanner";

export default function AboutQuoteBanner() {
  const data = ABOUT_QUOTE_BANNER_DATA;

  return (
    <section className="section-y w-full border-t border-white/10 bg-black">
      <div className="site-container">
        {/* Framed banner: the height comes from min-h, not an aspect ratio */}
        <div className="reveal relative flex min-h-[26rem] items-center justify-center overflow-hidden bg-neutral-900 px-6 py-16 sm:px-12 md:min-h-[30rem] lg:min-h-[34rem]">
          {/* Candid photograph, dimmed */}
          <Image
            src={data.bgImage}
            alt={data.bgImageAlt}
            fill
            loading="lazy"
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center brightness-[0.45] contrast-[1.05]"
          />

          {/* Soft vignette */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />

          {/* Quote */}
          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <p className="text-balance font-serif text-2xl font-light leading-[1.4] tracking-tight text-paper sm:text-3xl md:leading-[1.45] lg:text-4xl">
              {data.prefix}
              <span className="font-normal italic underline decoration-paper/40 decoration-1 underline-offset-8">
                {data.highlightedPhrase}
              </span>{" "}
              {data.middleText}
              <br className="hidden sm:inline" />
              {data.conclusionText}
            </p>
          </div>

          {/* Thin frame line */}
          <div className="pointer-events-none absolute inset-0 border border-white/10" />
        </div>
      </div>
    </section>
  );
}
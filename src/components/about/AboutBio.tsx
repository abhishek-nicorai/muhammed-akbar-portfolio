import Image from "next/image";
import { ABOUT_BIO_DATA } from "@/constants/aboutPage/aboutBio";

export default function AboutBio() {
  const data = ABOUT_BIO_DATA;

  return (
    <section className="section-y w-full border-t border-white/10 bg-black text-paper">
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Text */}
          <div className="lg:col-span-7">
            <p className="mb-8 flex items-center gap-4 font-sans text-[11px] uppercase tracking-[0.3em] text-neutral-500">
              <span className="h-px w-10 bg-neutral-700" />
              The Colorist
            </p>

            <h2 className="reveal mb-10 font-serif text-4xl font-light leading-[1.2] tracking-tight text-white md:text-5xl lg:text-[3.25rem]">
              {data.greeting}{" "}
              <span className="underline decoration-paper/40 decoration-1 underline-offset-8">
                {data.highlightedRole}
              </span>
            </h2>

            <div className="reveal max-w-2xl space-y-6 font-sans font-light leading-relaxed">
              {/* Lead paragraph: larger and brighter */}
              <p className="text-base text-paper/90 md:text-lg">
                {data.paragraph1}
              </p>
              <p className="text-sm text-paper/60 md:text-base">
                {data.paragraph2}
              </p>
            </div>
          </div>

          {/* Portrait with an offset outline behind it */}
          <div className="reveal relative mx-auto w-full max-w-sm lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-md">
            <div
              aria-hidden
              className="absolute inset-0 translate-x-4 translate-y-4 border border-white/20 md:translate-x-5 md:translate-y-5"
            />
            <div className="group relative aspect-[4/5] w-full overflow-hidden bg-neutral-900">
              <Image
                src={data.portraitImage}
                alt={data.portraitAlt}
                fill
                sizes="(max-width: 1024px) 384px, 448px"
                className="object-cover grayscale contrast-[1.18] brightness-[0.95] transition-transform duration-[1500ms] ease-out lg:group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
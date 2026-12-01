import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HOMEPAGE_CTA } from "@/constants/cta";

export default function InquiryCTA() {
  const data = HOMEPAGE_CTA;

  return (
    <section className="relative w-full overflow-hidden bg-cta py-28 text-center text-ink-900 md:py-40">
      {/* Soft light behind the text */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.45),transparent_65%)]"
      />

      <div className="site-container relative flex flex-col items-center">
        {/* Thin line fading in from above */}
        <span
          aria-hidden
          className="mb-10 block h-16 w-px bg-gradient-to-b from-transparent to-ink-900/50 md:mb-12 md:h-20"
        />

        <h2 className="mb-12 max-w-4xl text-balance font-serif text-5xl font-light leading-[1.05] tracking-tight text-ink-900 sm:text-6xl md:mb-14 md:text-7xl">
          Let&rsquo;s tell <em className="font-normal italic">your story</em>
        </h2>

        <Link
          href={data.buttonLink}
          className="group relative inline-flex items-center gap-3 overflow-hidden border border-ink-900/70 px-9 py-4 font-sans text-xs font-medium uppercase tracking-[0.3em] text-ink-900 transition-colors duration-500 hover:text-paper"
        >
          {/* Fill that slides up on hover */}
          <span
            aria-hidden
            className="absolute inset-0 translate-y-full bg-ink-900 transition-transform duration-500 ease-out group-hover:translate-y-0"
          />
          <span className="relative">Contact Me</span>
          <ArrowUpRight
            size={14}
            className="relative transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </section>
  );
}
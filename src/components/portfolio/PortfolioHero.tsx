import { PORTFOLIO_HERO_DATA } from "@/constants/portfolioPage/portfolioPage";

export default function PortfolioHero() {
  const data = PORTFOLIO_HERO_DATA;

  return (
    <section className="w-full pb-14 pt-10 text-ink-900 md:pb-20 md:pt-16">
      <div className="site-container">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          {/* Hairline above the tagline */}
          <div
            aria-hidden
            className="about-rise mb-8 h-px w-full max-w-md bg-ink-300"
          />

          {/* Tagline */}
          <p className="about-rise mb-8 text-balance font-sans text-[11px] uppercase leading-relaxed tracking-[0.3em] text-ink-500 [--d:0.1s]">
            {data.tagline}
          </p>

          {/* Three-line headline with italic accents */}
          <h1 className="about-rise text-balance font-serif text-4xl font-light leading-[1.25] tracking-tight text-ink-900 [--d:0.2s] sm:text-5xl lg:text-[3.5rem]">
            {data.line1Prefix}
            <span className="font-normal italic">{data.italicWord1}</span>,{" "}
            <br className="hidden sm:inline" />
            <span className="font-normal italic">{data.line2ItalicWord2}</span>
            {data.line2Connector}
            <span className="font-normal italic">{data.line2ItalicWord3}</span>
            {data.line2Suffix}{" "}
            <br className="hidden sm:inline" />
            {data.line3}
          </h1>
        </div>
      </div>
    </section>
  );
}
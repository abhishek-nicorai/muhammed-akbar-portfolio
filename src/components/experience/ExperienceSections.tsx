import type { ReactNode } from "react";
import { EXPERIENCE_SECTIONS } from "@/constants/experiencePage/experienceSections";

// Turns *word* into italic text
function withEmphasis(text: string): ReactNode[] {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith("*") && part.endsWith("*") ? (
      <em key={i} className="italic">
        {part.slice(1, -1)}
      </em>
    ) : (
      part
    )
  );
}

export default function ExperienceSections() {
  return (
    <section className="border-t border-ink-100">
      {EXPERIENCE_SECTIONS.map((item, i) => (
        // Each row has a full-width line under it (except the last one)
        <article
          key={item.title}
          className="border-b border-ink-100 last:border-b-0"
        >
          <div className="site-container py-16 md:py-24">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[7fr_5fr] lg:gap-x-16">
              {/* Big faint number (decoration only) */}
              <div aria-hidden className="reveal lg:pt-10">
                <span className="block select-none font-sans text-[7rem] font-bold leading-none tracking-tighter text-ink-100/60 sm:text-[9rem] lg:text-[17rem]">
                  {String(i + 1).padStart(2, "0")}.
                </span>
              </div>

              {/* Text */}
              <div className="reveal">
                <h2 className="mb-8 font-serif text-3xl font-light leading-[1.2] tracking-tight text-ink-900 md:text-4xl">
                  <span className="block">{item.title}</span>
                  <span className="block">{item.subtitle}</span>
                </h2>

                <div className="space-y-5 font-sans text-sm font-light leading-relaxed text-ink-700 md:text-base md:text-justify md:hyphens-auto">
                  {item.paragraphs.map((paragraph, pi) => (
                    <p key={pi}>{withEmphasis(paragraph)}</p>
                  ))}
                </div>

                {/* Closing lines, each underlined */}
                <div className="mt-10 space-y-1 font-serif text-xl font-light leading-snug text-ink-900 md:text-2xl">
                  {item.closingLines.map((line, li) => (
                    <p key={li}>
                      <span className="underline decoration-1 underline-offset-[6px]">
                        {withEmphasis(line)}
                      </span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
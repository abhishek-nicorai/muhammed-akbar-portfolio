import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/constants/projects";

export default function PortfolioPreview() {
  return (
    <section className="section-y bg-paper">
      <div className="site-container">
        {/* Heading + link to all stories */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-sans text-[11px] uppercase tracking-[0.3em] text-ink-500">
              Portfolio
            </p>
            <h2 className="font-serif text-4xl font-light tracking-tight text-ink-900 md:text-5xl">
              Stories &amp; Nuptials
            </h2>
          </div>

          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-2 self-start border-b border-ink-900/40 pb-1 font-sans text-xs uppercase tracking-[0.25em] text-ink-900 transition-colors duration-300 hover:border-ink-900 md:self-auto"
          >
            View All Stories
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Grid: 1 column on mobile, 2 on tablet, 3 on desktop.
            On desktop the middle column sits lower for an editorial rhythm. */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
          {PROJECTS.slice(0, 6).map((project) => (
            <Link
              key={project.slug}
              href={`/portfolio/${project.slug}`}
              className="group block lg:[&:nth-child(3n+2)]:translate-y-16"
            >
              <div className="reveal relative aspect-[3/4] w-full overflow-hidden bg-ink-100">
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
              </div>

              <div className="pt-5">
                <p className="mb-2 font-sans text-[10px] uppercase tracking-[0.3em] text-ink-500">
                  {project.location}
                </p>
                <h3 className="font-serif text-2xl font-light text-ink-900 transition-opacity duration-300 group-hover:opacity-60">
                  {project.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
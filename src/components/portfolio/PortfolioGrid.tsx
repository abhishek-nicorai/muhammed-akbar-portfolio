import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/constants/projects";

export default function PortfolioGrid() {
  return (
    <section className="pb-24 md:pb-32">
      <div className="site-container">
        {/* Heading */}
        {/* <div className="about-rise mb-12 md:mb-16">
          <p className="mb-6 flex items-center gap-4 font-sans text-[11px] uppercase tracking-[0.3em] text-ink-500">
            <span className="h-px w-10 bg-ink-300" />
            Portfolio
          </p>
          <h1 className="font-serif text-4xl font-light leading-[1.1] tracking-tight text-ink-900 md:text-6xl">
            Stories, told in <span className="font-normal italic">color.</span>
          </h1>
        </div> */}

        {/* Project grid: 1 column on phones, 2 on tablets, 3 on desktop */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-14">
          {PROJECTS.map((project, index) => (
            <Link
              key={project.slug}
              href={`/portfolio/${project.slug}`}
              aria-label={`${project.title}, ${project.location}`}
              className="reveal group block outline-none"
            >
              {/* Cover photo */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-ink-100 group-focus-visible:ring-1 group-focus-visible:ring-ink-900 group-focus-visible:ring-offset-4 group-focus-visible:ring-offset-paper">
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  fill
                  priority={index < 3}
                  loading={index < 3 ? undefined : "lazy"}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />

                {/* Hover (and keyboard focus): darken + centred title */}
                <div
                  aria-hidden
                  className="absolute inset-0 flex flex-col items-center justify-center bg-ink-900/0 px-6 text-center transition-colors duration-500 group-hover:bg-ink-900/45 group-focus-visible:bg-ink-900/45"
                >
                  <span className="translate-y-2 font-sans text-sm uppercase tracking-[0.3em] text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    {project.title}
                  </span>
                  <span className="mt-3 translate-y-2 font-sans text-[10px] uppercase tracking-[0.3em] text-white/70 opacity-0 transition-all delay-75 duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    {project.location}
                  </span>
                </div>
              </div>

              {/* Caption: shown only on touch screens, where there is no hover */}
              <div aria-hidden className="pt-4 [@media(pointer:fine)]:hidden">
                <p className="mb-1 font-sans text-[10px] uppercase tracking-[0.3em] text-ink-500">
                  {project.location}
                </p>
                <p className="font-serif text-2xl font-light text-ink-900">
                  {project.title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
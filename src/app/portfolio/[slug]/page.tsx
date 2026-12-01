import { Suspense } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/constants/projects";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

// Repeating layout helper: [1, 2, 3, 2, 1, 2, 3, 2...]
function chunkImagesByPattern(images: string[]) {
  const pattern = [1, 2, 3, 2];
  const rows: { count: number; items: { url: string; index: number }[] }[] = [];
  let imgIndex = 0;
  let patternIndex = 0;

  while (imgIndex < images.length) {
    const count = pattern[patternIndex % pattern.length];
    const slice = images.slice(imgIndex, imgIndex + count);
    rows.push({
      count: slice.length,
      items: slice.map((url, i) => ({ url, index: imgIndex + i })),
    });
    imgIndex += count;
    patternIndex++;
  }
  return rows;
}

// One place that describes how each row type looks
const ROW_LAYOUT: Record<number, { grid: string; aspect: string; sizes: string }> = {
  1: {
    grid: "grid-cols-1",
    aspect: "aspect-[3/2] lg:aspect-[16/9]",
    sizes: "100vw",
  },
  2: {
    grid: "grid-cols-1 md:grid-cols-2",
    aspect: "aspect-[4/5]",
    sizes: "(max-width: 768px) 100vw, 50vw",
  },
  3: {
    grid: "grid-cols-1 md:grid-cols-3",
    aspect: "aspect-[3/4]",
    sizes: "(max-width: 768px) 100vw, 33vw",
  },
};

// The page Next.js loads. It does NOT read params itself;
// it only passes them down inside Suspense.
export default function GalleryPage({ params }: PageProps) {
  return (
    <Suspense fallback={<div className="h-svh bg-ink-900" />}>
      <GalleryContent params={params} />
    </Suspense>
  );
}

// Helper used only in this file (no export)
async function GalleryContent({ params }: PageProps) {
  const { slug } = await params;
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = PROJECTS[projectIndex];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];
  const imageRows = chunkImagesByPattern(project.images);

  return (
    <article className="min-h-screen bg-paper text-ink-900">
      {/* 1. Full-screen hero with film grain */}
      <section className="relative h-svh min-h-[560px] w-full overflow-hidden bg-ink-900 text-white">
        {/* Photo */}
        <div className="gallery-image absolute inset-0">
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-[0.85]"
          />
        </div>

        {/* Dark gradient so the title stays readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/30" />

        {/* Film grain: moving white specks over the photo */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="film-grain" />
        </div>

        {/* Title block */}
        <div className="site-container relative flex h-full flex-col items-center justify-end pb-12 text-center md:pb-16">
          <p className="gallery-rise mb-4 font-sans text-[11px] uppercase tracking-[0.35em] text-neutral-300">
            {project.location}
          </p>
          <h1 className="gallery-rise max-w-5xl text-balance font-serif text-5xl font-light leading-[1.05] tracking-tight [--d:0.12s] sm:text-6xl md:text-7xl lg:text-8xl">
            {project.title}
          </h1>

          <div className="gallery-rise mt-10 flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.2em] text-neutral-400 [--d:0.3s]">
            <span>Scroll</span>
            <span className="relative block h-10 w-px overflow-hidden bg-white/20">
              <span className="scroll-line absolute inset-0 bg-white" />
            </span>
          </div>
        </div>
      </section>

      {/* 2. Gallery with repeating [1, 2, 3, 2] rhythm */}
      <section className="site-container section-y">
        <div className="space-y-6 md:space-y-40">
          {imageRows.map((row, rowIndex) => {
            const layout = ROW_LAYOUT[row.count];
            return (
              <div key={rowIndex} className={`grid gap-6 md:gap-16 ${layout.grid}`}>
                {row.items.map((item) => (
                  <div
                    key={item.index}
                    className={`reveal relative w-full overflow-hidden bg-ink-100 ${layout.aspect}`}
                  >
                    <Image
                      src={item.url}
                      alt={`${project.title} - Photographic Story Frame ${item.index + 1}`}
                      fill
                      loading="lazy"
                      sizes={layout.sizes}
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        {/* Quote button */}
        <div className="mt-16 flex justify-center md:mt-24">
          <Link
            href="/contact"
            className="group relative inline-flex items-center gap-3 overflow-hidden border border-ink-900/70 px-8 py-4 font-sans text-xs font-medium uppercase tracking-[0.2em] text-ink-900 transition-colors duration-500 hover:text-paper"
          >
            {/* Fill that slides up on hover */}
            <span
              aria-hidden
              className="absolute inset-0 translate-y-full bg-ink-900 transition-transform duration-500 ease-out group-hover:translate-y-0"
            />
            <span className="relative">Contact Me for Quote</span>
            <ArrowUpRight
              size={14}
              className="relative transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </section>

      {/* 3. Next story: full-width, the whole block is the link */}
      <Link
        href={`/portfolio/${nextProject.slug}`}
        className="group relative block h-[60svh] min-h-[380px] w-full overflow-hidden bg-ink-900 text-white"
      >
        <Image
          src={nextProject.coverImage}
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover brightness-[0.5] transition-transform duration-[1500ms] ease-out group-hover:scale-105"
        />
        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
          <span className="mb-6 font-sans text-[11px] uppercase tracking-[0.35em] text-neutral-300">
            Next Story
          </span>
          <span className="inline-flex items-center gap-4 font-serif text-4xl font-light tracking-tight sm:text-6xl md:text-7xl">
            {nextProject.title}
            <ArrowRight
              size={28}
              className="shrink-0 transition-transform duration-500 group-hover:translate-x-2"
            />
          </span>
          <span className="mt-6 font-sans text-[11px] uppercase tracking-[0.3em] text-neutral-300">
            {nextProject.location}
          </span>
        </div>
      </Link>
    </article>
  );
}
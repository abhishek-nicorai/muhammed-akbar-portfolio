import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import { INSTAGRAM_FEED_DATA } from "@/constants/contactPage/instagram";

export default function InstagramFeed() {
  const data = INSTAGRAM_FEED_DATA;

  return (
    <section className="w-full overflow-hidden border-t border-ink-100 bg-paper pt-20 md:pt-28">
      {/* Heading (left) + follow link (right) */}
      <div className="site-container mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
        <h2 className="max-w-3xl text-balance font-serif text-4xl font-light leading-[1.15] tracking-tight text-ink-900 md:text-5xl">
          {data.heading}
          <span className="font-normal italic">{data.italicWord}</span>
        </h2>

        <a
          href={data.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 self-start border-b border-ink-900/40 pb-1 font-sans text-xs uppercase tracking-[0.25em] text-ink-900 transition-colors duration-300 hover:border-ink-900 md:self-auto"
        >
          Follow {data.handle}
          <ArrowUpRight
            size={14}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </div>

      {/* Photo strip: 2 columns on phones, 4 on desktop, edge to edge */}
      <div className="grid grid-cols-2 gap-1 md:grid-cols-4">
        {data.posts.map((post) => (
          <a
            key={post.id}
            href={post.link}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal group relative block aspect-square w-full overflow-hidden bg-ink-100"
          >
            <Image
              src={post.image}
              alt={post.alt}
              fill
              loading="lazy"
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-105"
            />

            {/* Hover: soft darkening with the Instagram icon */}
            <div className="absolute inset-0 flex items-center justify-center bg-ink-900/35 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-paper/90 text-ink-900 transition-transform duration-300 group-hover:translate-y-0">
                <FaInstagram size={18} />
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
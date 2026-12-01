import Image from "next/image";
import { EDITORIAL_COLLAGE_DATA } from "@/constants/editorial";

export default function EditorialCollage() {
  const data = EDITORIAL_COLLAGE_DATA;

  return (
    <section className="section-y bg-paper">
      <div className="site-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-0">
          {/* Text block: 2nd on mobile, centred; top-left on desktop */}
          <div className="order-2 mx-auto max-w-xl text-center lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:mx-0 lg:max-w-none lg:pt-4 lg:text-left">
            <span aria-hidden className="mx-auto mb-6 block h-px w-10 bg-ink-300 lg:mx-0" />

            <p className="mb-8 font-sans text-[11px] uppercase leading-relaxed tracking-[0.25em] text-ink-700">
              {data.subheadingLine1}
              <br />
              <span className="text-ink-500">{data.subheadingLine2}</span>
            </p>

            <h2 className="text-balance font-serif text-3xl font-light leading-[1.25] tracking-tight text-ink-900 sm:text-4xl lg:text-[2.5rem]">
              {data.headlinePart1}
              <span className="font-normal italic">{data.italicWord1}</span>
              {data.headlinePart2}
              <span className="font-normal italic">{data.italicWord2}</span>
              {data.headlinePart3}
              <span className="font-normal italic">{data.italicWord3}</span>
              {data.headlinePart4}
            </h2>
          </div>

          {/* Tall photo: 1st on mobile; right side on desktop */}
          <div className="order-1 reveal group relative aspect-[4/5] w-full overflow-hidden bg-ink-100 lg:order-none lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
            <Image
              src={data.rightImage}
              alt={data.rightImageAlt}
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 700px"
              className="object-cover object-center transition-transform duration-[1500ms] ease-out lg:group-hover:scale-105"
            />
          </div>

          {/* Small B&W photo: last on mobile, centred; bottom-left on desktop */}
          <div className="order-3 reveal relative mx-auto aspect-square w-1/2 max-w-xs overflow-hidden bg-ink-100 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:mx-0 lg:w-full lg:max-w-sm lg:self-end">
            <Image
              src={data.leftImage}
              alt={data.leftImageAlt}
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 50vw, 400px"
              className="object-cover grayscale contrast-[1.08] transition-[filter] duration-700 ease-in-out hover:grayscale-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
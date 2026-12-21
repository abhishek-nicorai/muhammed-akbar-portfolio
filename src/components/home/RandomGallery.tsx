import Image from "next/image";
import {
  RANDOM_GALLERY,
  type GalleryImage,
  type GalleryShape,
} from "@/constants/randomGallery";

// Each shape is one aspect ratio
const SHAPE_CLASS: Record<GalleryShape, string> = {
  wide: "aspect-[2/1]",
  landscape: "aspect-[3/2]",
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  tall: "aspect-[2/3]",
};

// One column: images stacked with an even gap
function GalleryColumn({ images }: { images: GalleryImage[] }) {
  return (
    <div className="flex flex-col gap-1 md:gap-4">
      {images.map((image) => (
        <div
          key={image.src}
          className={`reveal group relative w-full overflow-hidden bg-ink-100 ${SHAPE_CLASS[image.shape]}`}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            loading="lazy"
            sizes="(max-width: 768px) 50vw, 600px"
            className="object-cover object-center transition-transform duration-[1500ms] ease-out group-hover:scale-105"
          />
        </div>
      ))}
    </div>
  );
}

export default function RandomGallery() {
  return (
    <section className="section-y bg-paper">
      <div className="site-container">
        <div className="grid grid-cols-2 gap-1 md:gap-4">
          <GalleryColumn images={RANDOM_GALLERY.leftColumn} />
          <GalleryColumn images={RANDOM_GALLERY.rightColumn} />
        </div>
      </div>
    </section>
  );
}
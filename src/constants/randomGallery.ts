export type GalleryShape = "wide" | "landscape" | "square" | "portrait" | "tall";

export interface GalleryImage {
  src: string;
  alt: string;
  shape: GalleryShape;
}

// TODO: these are placeholders from your existing images.
// Replace them with detail shots (flowers, light on water, a suit, hands, etc.)
export const RANDOM_GALLERY = {
  leftColumn: [
    {
      src: "/images/featured-3.jpg",
      alt: "Ballroom motion blur romance",
      shape: "wide",
    },
    {
      src: "/images/featured-1.jpg",
      alt: "Bride veil through stone pillars",
      shape: "portrait",
    },
    {
      src: "/images/hero.jpg",
      alt: "Bridal portrait in architectural arch",
      shape: "landscape",
    },
     {
      src: "/images/featured-2.jpg",
      alt: "Couple under heritage statue monument",
      shape: "landscape",
    },
    {
      src: "/images/akbar-portrait.jpg",
      alt: "Standing portrait in nature",
      shape: "portrait",
    },
    {
      src: "/images/featured-3.jpg",
      alt: "Candid playful moment with friends",
      shape: "wide",
    },
    {
      src: "/images/featured-2.jpg",
      alt: "Couple under heritage statue monument",
      shape: "landscape",
    },
    {
      src: "/images/akbar-portrait.jpg",
      alt: "Standing portrait in nature",
      shape: "portrait",
    },
    {
      src: "/images/featured-3.jpg",
      alt: "Candid playful moment with friends",
      shape: "wide",
    },
     {
      src: "/images/featured-3.jpg",
      alt: "Ballroom motion blur romance",
      shape: "wide",
    },
    {
      src: "/images/featured-1.jpg",
      alt: "Bride veil through stone pillars",
      shape: "portrait",
    },
    {
      src: "/images/hero.jpg",
      alt: "Bridal portrait in architectural arch",
      shape: "landscape",
    },
  ] satisfies GalleryImage[],
  rightColumn: [
    {
      src: "/images/featured-2.jpg",
      alt: "Couple under heritage statue monument",
      shape: "landscape",
    },
    {
      src: "/images/akbar-portrait.jpg",
      alt: "Standing portrait in nature",
      shape: "portrait",
    },
    {
      src: "/images/featured-3.jpg",
      alt: "Candid playful moment with friends",
      shape: "wide",
    },
     {
      src: "/images/featured-3.jpg",
      alt: "Ballroom motion blur romance",
      shape: "wide",
    },
    {
      src: "/images/featured-1.jpg",
      alt: "Bride veil through stone pillars",
      shape: "portrait",
    },
    {
      src: "/images/hero.jpg",
      alt: "Bridal portrait in architectural arch",
      shape: "landscape",
    },
     {
      src: "/images/featured-3.jpg",
      alt: "Ballroom motion blur romance",
      shape: "wide",
    },
    {
      src: "/images/featured-1.jpg",
      alt: "Bride veil through stone pillars",
      shape: "portrait",
    },
    {
      src: "/images/hero.jpg",
      alt: "Bridal portrait in architectural arch",
      shape: "landscape",
    },
     {
      src: "/images/featured-2.jpg",
      alt: "Couple under heritage statue monument",
      shape: "landscape",
    },
    {
      src: "/images/akbar-portrait.jpg",
      alt: "Standing portrait in nature",
      shape: "portrait",
    },
    {
      src: "/images/featured-3.jpg",
      alt: "Candid playful moment with friends",
      shape: "wide",
    },
  ] satisfies GalleryImage[],
};
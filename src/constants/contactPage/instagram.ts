export interface InstagramPost {
  id: string;
  image: string;
  alt: string;
  link: string;
}

export interface InstagramFeedData {
  heading: string;
  italicWord: string;
  handle: string;
  instagramUrl: string;
  posts: InstagramPost[];
}

export const INSTAGRAM_FEED_DATA: InstagramFeedData = {
  heading: "Fresh from the grading suite, ",
  italicWord: "on Instagram.",
  handle: "@yourhandle", // TODO: replace with Akbar's real handle
  instagramUrl: "https://instagram.com", // TODO: replace with the profile URL
  posts: [
    {
      id: "1",
      image: "/images/hero.jpg",
      alt: "Bridal portrait in architectural arch",
      link: "https://instagram.com",
    },
    {
      id: "2",
      image: "/images/featured-1.jpg",
      alt: "Bride veil through stone pillars",
      link: "https://instagram.com",
    },
    {
      id: "3",
      image: "/images/featured-2.jpg",
      alt: "Couple under heritage statue monument",
      link: "https://instagram.com",
    },
    {
      id: "4",
      image: "/images/featured-3.jpg",
      alt: "Ballroom motion blur romance",
      link: "https://instagram.com",
    },
    {
      id: "5",
      image: "/images/featured-3.jpg",
      alt: "Minimalist architecture couple frame",
      link: "https://instagram.com",
    },
    {
      id: "6",
      image: "/images/featured-2.jpg",
      alt: "Outdoor ceremony vows in nature",
      link: "https://instagram.com",
    },
    {
      id: "7",
      image: "/images/featured-1.jpg",
      alt: "Traditional Indian bride and groom with umbrellas",
      link: "https://instagram.com",
    },
    {
      id: "8",
      image: "/images/hero.jpg",
      alt: "Joyful celebratory bridal party cheers",
      link: "https://instagram.com",
    },
  ],
};
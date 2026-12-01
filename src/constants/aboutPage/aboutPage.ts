export interface AboutHeroTextData {
  line1: string;
  line2: string;
  line3Prefix: string;
  underlinedPhrase: string;
  line3Suffix: string;
  linkHref: string;
}

export const ABOUT_HERO_TEXT: AboutHeroTextData = {
  line1: "Colour is how a memory feels.",
  line2: "I grade every frame to keep it true.",
  line3Prefix: "And I’ll show you",
  underlinedPhrase: "the difference",
  line3Suffix: " frame by frame.", // note the space at the start
  linkHref: "/portfolio",
};
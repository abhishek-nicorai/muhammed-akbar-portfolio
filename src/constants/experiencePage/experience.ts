export interface ExperienceHeroData {
  title: string;
  subheading: string;
  introParagraph: string;
  colorGradingParagraph: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export const EXPERIENCE_HERO_DATA: ExperienceHeroData = {
  title: "The Experience",
  subheading: "Documentary in spirit, cinematic in color.",
  introParagraph:
    "Relaxed, documentary storytelling meets bespoke color science. I photograph your day quietly, as it unfolds, and then give every frame the same care in the grading suite.",
  colorGradingParagraph:
    "I work as both a documentary photographer and a dedicated wedding colorist, so the look of your day is considered from the first frame to the last. I shape the golden backwater light of Kerala, keep skin tones true and glowing, and protect the texture of bridal silk. Every frame is graded individually, never with a trendy filter, so your photographs will still feel like you twenty years from now.",
  highlights: [
    "Skin Tone Fidelity",
    "Custom LUT Craft",
    "Unobtrusive Documentary",
  ],
  image: "/images/featured-2.jpg", // Replace with Akbar's tall vertical wedding banquet photo
  imageAlt: "Aerial view of a grand candlelit wedding banquet dinner",
};
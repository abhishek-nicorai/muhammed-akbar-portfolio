export interface EditorialCollageData {
  subheadingLine1: string;
  subheadingLine2: string;
  headlinePart1: string;
  italicWord1: string;
  headlinePart2: string;
  italicWord2: string;
  headlinePart3: string;
  italicWord3: string;
  headlinePart4: string;
  leftImage: string;
  leftImageAlt: string;
  rightImage: string;
  rightImageAlt: string;
}

export const EDITORIAL_COLLAGE_DATA: EditorialCollageData = {
  subheadingLine1: "AUTHENTIC & DOCUMENTARY",
  subheadingLine2: "KERALA WEDDING PHOTOGRAPHER & COLORIST",
  headlinePart1: "Crafting moments of ",
  italicWord1: "beauty",
  headlinePart2: ", ",
  italicWord2: "connection",
  headlinePart3: " & ",
  italicWord3: "emotion",
  headlinePart4: " that stay with you long after the day has passed.",
  // You can drop real photos in public/images/
  // Uses existing photos gracefully as defaults:
  leftImage: "/images/featured-1.jpg", 
  leftImageAlt: "Intimate wedding couple candid moment",
  rightImage: "/images/featured-2.jpg",
  rightImageAlt: "Editorial bridal portrait on heritage steps",
};
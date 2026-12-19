export interface AboutBioData {
  greeting: string;
  highlightedRole: string;
  paragraph1: string;
  paragraph2: string;
  portraitImage: string;
  portraitAlt: string;
}

export const ABOUT_BIO_DATA: AboutBioData = {
  greeting: "Hi there, I’m Akbar —",
  highlightedRole: "a wedding colorist & visual storyteller",
  paragraph1:
    "who’s been documenting love, laughter, and the fleeting nuances of human connection across Kerala and destination celebrations worldwide. Some call it work; I call it my life’s pursuit of sculpting light and preserving authentic emotion with cinematic grace.",
  paragraph2:
    "Weddings, to me, are all about the unsaid — those fleeting glances, secret smiles, and the profound depth of heritage traditions. Behind the lens and in the color grading suite, I craft tones that don’t just show how your day looked, but how deeply it felt.",
  portraitImage: "/images/akbar-portrait.jpg", // Uses his portrait photo
  portraitAlt: "Muhammed Akbar, smiling portrait",
};
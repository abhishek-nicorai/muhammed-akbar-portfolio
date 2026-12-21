export interface ExperienceSection {
  title: string;
  subtitle: string;
  paragraphs: string[]; // *word* = italic
  closingLines: string[]; // *word* = italic
}

export const EXPERIENCE_SECTIONS: ExperienceSection[] = [
  {
    title: "Color Is Half the Story.",
    subtitle: "(You Only Notice It When It’s Wrong)",
    paragraphs: [
      "A photograph is made of light, and light carries a mood. The warm glow of a candle, the cool blue of early morning, the flush on a bride’s cheek: these are what you *felt*, and they are exactly what a camera tends to flatten. Grading is how I give them back.",
      "Done well, you never notice it. You simply feel the day again, the way it felt. Done badly, everything looks like a filter, and you notice that every time you open the album.",
      "That is why I treat color as part of the storytelling, not a finishing touch added at the end.",
    ],
    closingLines: ["Light sets the *mood*,", "Color keeps the *memory*."],
  },
  {
    title: "Skin Tones Come First.",
    subtitle: "(Because People Matter More Than Presets)",
    paragraphs: [
      "A wedding is a mix of difficult light: warm lamps, bright windows, saturated silks, colorful décor. Each one tints skin differently, and a camera is not very diplomatic about it.",
      "I grade with skin as the anchor. Once faces look healthy, warm and true to the person, everything else (the red of bridal silk, the green of the backwaters, the gold of the lamps) is built around them, so it all feels *natural*.",
      "Everyone should recognize themselves, only on their best day.",
    ],
    closingLines: ["Everyone should look like *themselves*."],
  },
  {
    title: "No Presets. No Shortcuts.",
    subtitle: "(Every Frame Gets Its Own Attention)",
    paragraphs: [
      "A preset treats every photograph the same, and a wedding day never is. The same ceremony moves from shade to sunlight to candlelight within an hour, and each moment needs its own decision.",
      "I grade your frames one at a time. I begin with a custom look (a LUT, in colorist language) built for your day, then keep adjusting by eye until each picture sits *naturally* beside the next.",
      "It takes longer. It is also why your gallery feels like one story, not a collection of filters.",
    ],
    closingLines: ["Not a *filter*, but a *decision*."],
  },
  {
    title: "Timeless, Not Trendy.",
    subtitle: "(Your Album Should Outlast the Aesthetic)",
    paragraphs: [
      "Every few years a new look arrives: faded blacks, orange skin, heavy teal shadows. A few years later, those photographs date themselves in a single glance.",
      "I keep the palette honest, with natural contrast, gentle color and a quiet cinematic depth. The aim is simple: your photographs should look as good in twenty years as they do the day they arrive.",
    ],
    closingLines: ["Trends *fade*,", "Honest color *stays*."],
  },
  {
    title: "Tell Me How It Should Feel.",
    subtitle: "(Then Leave the Color to Me)",
    paragraphs: [
      "Some couples arrive with a mood board. Others bring a single photograph they love, or only a feeling: warm and golden, soft and airy, deep and *quiet*. All of it helps.",
      "Share it with me before the day, and I will hold it in mind while I photograph and while I grade. You don’t need the technical words. A feeling is enough.",
    ],
    closingLines: ["You bring the *feeling*,", "I bring the *color*."],
  },
];
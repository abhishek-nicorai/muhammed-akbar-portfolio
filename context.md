# Project Context: Muhammed Akbar Portfolio

## 1. Project Status
- Phase: Setup & Foundation
- Active Task: Initial Setup
- Status: Project created and running locally

## 2. Implementation Checklist
- [x] Project created with Next.js and Tailwind CSS
- [ ] Setup Luxury Editorial Fonts & Theme
- [ ] Create Navigation Bar & Footer
- [ ] Build Editorial Case Study Page (like nikhilshastri.com)
- [ ] Build Before/After Color Grading Slider
- [ ] Deploy to Vercel (Preview Link)
- [ ] Connect custom domain (muhammedakbar.com)



# Project Context: Muhammed Akbar Portfolio

## 1. Project Status
- Phase: Phase 1 - Layout Architecture
- Active Task: Global Header & Footer Completed
- Status: Ready to build Project Data Architecture

## 2. Implementation Checklist
- [x] Project created with Next.js and Tailwind CSS
- [x] Setup Luxury Editorial Fonts & Theme
- [x] Task 3: Create Global Editorial Navigation Bar & Footer
- [ ] Task 4: Setup Types & Curated Story Data (Constants)
- [ ] Task 5: Build Editorial Story Page (`/portfolio/[slug]`) matching nikhilshastri.com
- [ ] Task 6: Build Interactive Before/After Color Grading Comparison Slider
- [ ] Task 7: Homepage Narrative Hero & Story Grid
- [ ] Task 8: Deploy to Vercel (Staging Preview Link)
- [ ] Task 9: Switch DNS records on muhammedakbar.com

## 3. Latest Update
- Established modular navigation types (`src/types/navigation.ts`) and data (`src/constants/navigation.ts`).
- Created responsive sticky editorial Header with mobile drawer navigation.
- Created minimal editorial Footer with branding, location, and social links.


# Project Context: Muhammed Akbar Portfolio

## 1. Project Status
- Phase: Phase 1 - Layout Architecture
- Active Task: Global Header & Footer Completed
- Status: Ready to build Project Data Architecture

## 2. Implementation Checklist
- [x] Project created with Next.js and Tailwind CSS
- [x] Setup Luxury Editorial Fonts & Theme
- [x] Task 3: Create Global Editorial Navigation Bar & Footer
- [ ] Task 4: Setup Types & Curated Story Data (Constants)
- [ ] Task 5: Build Editorial Story Page (`/portfolio/[slug]`) matching nikhilshastri.com
- [ ] Task 6: Build Interactive Before/After Color Grading Comparison Slider
- [ ] Task 7: Homepage Narrative Hero & Story Grid
- [ ] Task 8: Deploy to Vercel (Staging Preview Link)
- [ ] Task 9: Switch DNS records on muhammedakbar.com

## 3. Latest Update
- Established modular navigation types (`src/types/navigation.ts`) and data (`src/constants/navigation.ts`).
- Created responsive sticky editorial Header with mobile drawer navigation.
- Created minimal editorial Footer with branding, location, and social links.


# Project Context: Muhammed Akbar Portfolio

## 1. Project Status
- Phase: Phase 2 - Homepage Construction
- Active Task: Homepage Component 1 Updated with Client's Real Works
- Status: Ready for Homepage Component 2 (Featured Stories Grid)

## 2. Implementation Checklist
### Homepage Components:
- [x] 1. Editorial Hero Section with Real Client Photography (`src/components/home/Hero.tsx`)
- [ ] 2. Featured Stories Editorial Showcase (`src/components/home/FeaturedStories.tsx`)
- [ ] 3. Color Grading Before/After Interactive Teaser (`src/components/home/ColorGradingTeaser.tsx`)
- [ ] 4. Artist Statement & Philosophy (`src/components/home/ArtistStatement.tsx`)
- [ ] 5. Inquiry & Booking CTA Banner (`src/components/home/InquiryCTA.tsx`)

## 3. Latest Update
- Established local media pipeline inside `public/images/`.
- Replaced third-party placeholders with Muhammed Akbar's authentic photography in the Hero section.

## 3. Latest Update
- Established local media pipeline inside `public/images/`.
- Replaced third-party placeholders with Muhammed Akbar's authentic photography in the Hero section.
- Added a CSS-only loader to the Hero (name, tagline and progress line) that dissolves smoothly instead of a curtain slide, followed by a staggered text entrance and a slow image zoom-out. It respects `prefers-reduced-motion`, and the animation styles live in `global.css`.
- Fixed the Hero height to `h-svh` so it fills the full viewport under the floating navbar.
- Rebuilt the Header: transparent with white text over the Hero, then a frosted cream bar with dark text after scrolling. It also has hover underlines, an active-page indicator, and a full-screen dark mobile menu with staggered links and an animated hamburger.
- Header is now `fixed`, so inner pages (not home) get a `h-24` spacer to stop content sitting under it.
- Removed the Inquire button from both desktop and mobile navigation.

## 3. Latest Update
- Built modular `FeaturedSlider.tsx` with slide counter, keyboard support, progress indicators, and editorial metadata overlays.
- Defined strong types (`src/types/featured.ts`) and curated works (`src/constants/featured.ts`).



# Project Context: Muhammed Akbar Portfolio

## 1. Project Status
- Phase: Phase 2 - Homepage Construction
- Active Task: Homepage Component 4 Complete (About Preview Block)
- Status: Ready for Homepage Component 5 (Booking / Inquiry CTA Banner)

## 2. Implementation Checklist
### Homepage Components:
- [x] 1. Editorial Hero Section (`src/components/home/Hero.tsx`)
- [x] 2. Featured Stories Full-Width Slider (`src/components/home/FeaturedSlider.tsx`)
- [x] 3. Color Grading Before/After Interactive Comparison (`src/components/home/ColorGradingTeaser.tsx`)
- [x] 4. About Preview Block & Artist Statement (`src/components/home/AboutPreview.tsx`)
- [ ] 5. Inquiry & Booking CTA Banner (`src/components/home/InquiryCTA.tsx`)

### Subsequent Pages:
- [ ] Dynamic Case Study Route (`/portfolio/[slug]`)
- [ ] Full Color Grading Showcase (`/color-grading`)
- [ ] Editorial About & Experience Page (`/about`)
- [ ] Client Booking & Inquiry Page (`/contact`)
- [ ] Deployment to Vercel & Domain Switch

## 3. Latest Update
- Created `src/constants/about.ts` holding artist intro statements and location stamps.
- Built responsive 2-column `AboutPreview.tsx` featuring portrait image hover states and 3-line editorial narrative.



# Project Context: Muhammed Akbar Portfolio

## 1. Project Status
- Phase: Phase 3 - Dedicated Pages (About Page Construction)
- Active Task: About Page Initialized with Full Black Minimalist Hero Text
- Status: Ready for Next About Page Component

## 2. Implementation Checklist
### About Page Components:
- [x] 1. Minimalist Editorial Quote Hero on Pure Black (`AboutHeroText.tsx`)
- [ ] 2. Bio & Portrait Section
- [ ] 3. Philosophy & Colorist Approach
- [ ] 4. Gear & Camera Setup List
- [ ] 5. About Page Booking CTA

## 3. Latest Update
- Created `/about` page route wrapped in pure black background styling.
- Built `AboutHeroText.tsx` matching the reference minimalist typography and underlined link.
- Updated `Header.tsx` with dynamic path detection to render seamlessly in dark mode on `/about`.


# Project Context: Muhammed Akbar Portfolio

## 1. Project Status
- Phase: Phase 3 - Dedicated Pages (About Page Construction)
- Active Task: AboutQuoteBanner Personal Banner Block Completed
- Status: Ready for Next About Page Component

## 2. Implementation Checklist
### About Page Components:
- [x] 1. Minimalist Editorial Quote Hero on Pure Black (`AboutHeroText.tsx`)
- [x] 2. Personal Bio & Joyful Monochrome Portrait (`AboutBio.tsx`)
- [x] 3. Alternating Standing Portrait & Witty Philosophy (`AboutApproach.tsx`)
- [x] 4. Personal Candid Quote Banner (`AboutQuoteBanner.tsx`)
- [ ] 5. Accolades / Experience / Services Block
- [ ] 6. About Page Booking CTA

## 3. Latest Update
- Implemented `AboutQuoteBanner.tsx` featuring a darkened framed candid background photo with centered editorial quote overlay.
- Added italicized, underlined emphasis on the highlighted daughter/personal quote.


# Project Context: Muhammed Akbar Portfolio

## 1. Project Status
- Phase: Phase 3 - Dedicated Pages (Experience Page Construction)
- Active Task: ExperienceHero Block Completed with Colorist Craft Narrative
- Status: Ready for Next Experience Page Component

## 2. Implementation Checklist
### Pages Completed:
- [x] Homepage (Hero, Editorial Collage, Featured Slider, Portfolio Grid, Color Grading Slider, About Preview, Inquiry CTA)
- [x] Dynamic Story Gallery Route (`/portfolio/[slug]`)
- [x] Full Black About Page (Quote Hero, Conversational Bio, Standing Portrait, Framed Quote Banner)
- [x] Contact Page (Inquiry Form & 8-Photo Instagram Grid)
- [x] Experience Page:
  - [x] Opening Editorial Narrative with Color Grading Craft (`ExperienceHero.tsx`)

## 3. Latest Update
- Created `/experience` page route.
- Implemented `ExperienceHero.tsx` pairing towering vertical photography with bespoke storytelling on colorist care and skin tone fidelity.
- Added "Experience" to the global navigation bar.
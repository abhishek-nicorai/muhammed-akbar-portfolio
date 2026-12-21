import ExperienceHero from "@/components/experience/ExperienceHero";
import ExperienceSections from "@/components/experience/ExperienceSections";

export default function ExperiencePage() {
  return (
    <main className="w-full bg-[#FAF9F6] text-ink-900 min-h-screen">
      {/* 1. Opening Experience & Colorist Craft Hero */}
      <ExperienceHero />
      <ExperienceSections />
      
      {/* We will add the next blocks (e.g., FAQ, what to expect, pricing philosophy) here */}
    </main>
  );
}
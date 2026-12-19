import AboutHeroText from "@/components/about/AboutHeroText";
import AboutBio from "@/components/about/AboutBio";
import AboutApproach from "@/components/about/AboutApproach";
import AboutQuoteBanner from "@/components/about/AboutQuoteBanner";

export default function AboutPage() {
  return (
    <main className="w-full bg-black text-[#FAF9F6] min-h-screen">
      <AboutHeroText />
      <AboutBio />
      <AboutApproach />
      <AboutQuoteBanner />
      {/* We will add Akbar's portrait, bio, philosophy, and gear list here */}
    </main>
  );
}
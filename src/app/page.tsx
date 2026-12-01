// import Hero from "@/components/home/Hero";
import FeaturedSlider from "@/components/home/FeaturedSlider";
// import ColorGradingTeaser from "@/components/home/ColorGradingTeaser";
import AboutPreview from "@/components/home/AboutPreview";
import InquiryCTA from "@/components/home/InquiryCTA";
import PortfolioPreview from "@/components/home/PortfolioPreview";
import EditorialCollage from "@/components/home/EditorialCollage";


export default function Home() {
  return (
    <main className="w-full">
      {/* <Hero /> */}
      <EditorialCollage />
      <PortfolioPreview />
      <FeaturedSlider />
      {/* <ColorGradingTeaser /> */}
      <AboutPreview />
      <InquiryCTA />
    </main>
  );
}
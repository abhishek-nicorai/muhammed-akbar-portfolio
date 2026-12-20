import PortfolioGrid from "@/components/portfolio/PortfolioGrid";
import PortfolioHero from "@/components/portfolio/PortfolioHero";

export default function PortfolioPage() {
  return (
    <main className="w-full bg-paper text-ink-900">

      <PortfolioHero />
      <PortfolioGrid />
      
      {/* More portfolio blocks will be added here */}
    </main>
  );
}
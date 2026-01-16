import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { SocialProof } from "@/components/home/SocialProof";
import { ActivityFeed } from "@/components/home/ActivityFeed";
import { FilterBar } from "@/components/home/FilterBar";
import { CityGrid } from "@/components/home/CityGrid";
import { ReviewSlider } from "@/components/home/ReviewSlider";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <SocialProof />
        <ActivityFeed />
        <FilterBar />
        <CityGrid />
        <ReviewSlider />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

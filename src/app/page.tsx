import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { SocialProof } from "@/components/home/SocialProof";
import { ActivityFeed } from "@/components/home/ActivityFeed";
import { HomeContent } from "@/components/home/HomeContent";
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
        <HomeContent />
        <ReviewSlider />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

import { Hero } from "@/components/home/Hero";
import { TrendingDestinations } from "@/components/home/TrendingDestinations";
import { DealsCarousel } from "@/components/home/DealsCarousel";
import { TrustSection } from "@/components/home/TrustSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrendingDestinations />
      <DealsCarousel />
      <TrustSection />
    </>
  );
}

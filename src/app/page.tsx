"use client";

import { ViewProvider } from "@/context/ViewContext";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PainGrid from "@/components/PainGrid";
import FeatureSuite from "@/components/FeatureSuite";
import MarketScale from "@/components/MarketScale";
import ComparisonTable from "@/components/ComparisonTable";
import CVPreview from "@/components/CVPreview";
import Roadmap from "@/components/Roadmap";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <ViewProvider>
      <Navbar />
      <main className="flex flex-col gap-16 md:gap-32">
        <Hero />
        <PainGrid />
        <FeatureSuite />
        <CVPreview />
        <MarketScale />
        <ComparisonTable />
        <Roadmap />
      </main>
      <Footer />
    </ViewProvider>
  );
}

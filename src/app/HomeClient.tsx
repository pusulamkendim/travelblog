"use client";

import dynamic from "next/dynamic";
import type { TravelPlace } from "@/data/travels";
import { ThemeProvider, useTheme } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/i18n";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DestinationGrid from "@/components/DestinationGrid";
import Timeline from "@/components/Timeline";
import Footer from "@/components/Footer";
import About from "@/components/About";
import Mascot from "@/components/Mascot";

const MapPreview = dynamic(() => import("@/components/MapPreview"), {
  ssr: false,
  loading: () => (
    <div className="py-24 px-6">
      <div className="max-w-6xl mx-auto h-[450px] rounded-2xl bg-card border border-card-border animate-pulse" />
    </div>
  ),
});

function LandingContent({ travels }: { travels: TravelPlace[] }) {
  const { isDark, toggle } = useTheme();
  const countryCount = new Set(travels.map((p) => p.country.tr)).size;

  return (
    <>
      <Navbar isDark={isDark} onToggleTheme={toggle} />
      <Hero places={travels} placeCount={travels.length} countryCount={countryCount} isDark={isDark} />
      <About />
      <MapPreview places={travels} isDark={isDark} />
      <DestinationGrid places={travels} />
      <Timeline places={travels} />
      <Footer />
      <Mascot />
    </>
  );
}

export default function HomeClient({ travels }: { travels: TravelPlace[] }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <LandingContent travels={travels} />
      </LanguageProvider>
    </ThemeProvider>
  );
}

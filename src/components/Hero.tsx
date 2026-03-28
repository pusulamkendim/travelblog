"use client";

import dynamic from "next/dynamic";
import { Globe as GlobeIcon, MapPin } from "lucide-react";
import Link from "next/link";
import type { TravelPlace } from "@/data/travels";
import { useLanguage } from "@/i18n";
import ScrollReveal from "@/components/ScrollReveal";

const Globe3D = dynamic(() => import("@/components/Globe"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-48 h-48 rounded-full border border-card-border/30 animate-pulse" />
    </div>
  ),
});

interface HeroProps {
  places: TravelPlace[];
  placeCount: number;
  countryCount: number;
  isDark: boolean;
}

export default function Hero({ places, placeCount, countryCount, isDark }: HeroProps) {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-x-hidden">
      {/* Background: gradient + grid + blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-background to-cta/5" />
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-cta/8 rounded-full blur-3xl animate-pulse [animation-delay:2s]" />
      </div>
      <div
        className="absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 w-full pt-24 pb-16">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-0">
          {/* Left: Text */}
          <div className="flex-1 text-center lg:text-left">
            <ScrollReveal variant="fadeUp" delay={0}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
                {t.hero.heading1}
                <br />
                <span className="text-cta">{t.hero.heading2}</span>{" "}
                <span className="text-accent">{t.hero.heading3}</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal variant="fadeUp" delay={0.15}>
              <p className="text-base sm:text-lg text-muted max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed font-light">
                {t.hero.description}
              </p>
            </ScrollReveal>

            {/* CTA buttons */}
            <ScrollReveal variant="fadeUp" delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center lg:items-start gap-3 mb-10">
              <Link
                href="/map"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cta text-white font-medium text-sm hover:bg-cta-hover transition-colors shadow-lg shadow-cta/20 cursor-pointer"
              >
                <MapPin className="w-4 h-4" />
                {t.hero.ctaMap}
              </Link>
              <a
                href="#destinations"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-card-border text-sm font-medium hover:bg-card transition-colors cursor-pointer"
              >
                <GlobeIcon className="w-4 h-4" />
                {t.hero.ctaBlog}
              </a>
            </div>
            </ScrollReveal>

            {/* Stats */}
            <div className="flex items-center justify-center lg:justify-start gap-8">
              <div>
                <span className="text-2xl font-bold text-accent">{placeCount}</span>
                <span className="text-xs text-muted ml-1.5">{t.hero.statCities}</span>
              </div>
              <div className="w-px h-6 bg-card-border" />
              <div>
                <span className="text-2xl font-bold text-accent">{countryCount}</span>
                <span className="text-xs text-muted ml-1.5">{t.hero.statCountries}</span>
              </div>
              <div className="w-px h-6 bg-card-border" />
              <div>
                <span className="text-2xl font-bold text-cta">∞</span>
                <span className="text-xs text-muted ml-1.5">{t.hero.statStories}</span>
              </div>
            </div>
          </div>

          {/* Right: 3D Globe + floating photos */}
          <div className="flex-1 w-full h-[400px] sm:h-[480px] lg:h-[560px] relative">
            <Globe3D places={places} isDark={isDark} />

            {/* Floating photos with animation */}
            <div
              className="absolute top-4 right-2 sm:top-8 sm:right-6 w-24 sm:w-32 z-10 pointer-events-none"
              style={{ animation: "float-photo-1 6s ease-in-out infinite" }}
            >
              <div className="bg-card p-1.5 rounded-lg shadow-2xl shadow-black/30 border border-card-border/50 rotate-6">
                <img src="/images/travel1.jpg" alt="" className="w-full aspect-square object-cover rounded-md" />
              </div>
            </div>

            <div
              className="absolute bottom-8 left-0 sm:bottom-14 sm:left-4 w-22 sm:w-28 z-10 pointer-events-none"
              style={{ animation: "float-photo-2 7s ease-in-out infinite" }}
            >
              <div className="bg-card p-1.5 rounded-lg shadow-2xl shadow-black/30 border border-card-border/50 -rotate-6">
                <img src="/images/travel6.jpg" alt="" className="w-full aspect-[3/4] object-cover rounded-md" />
              </div>
            </div>

            <div
              className="absolute top-1/3 -left-2 sm:left-0 w-32 sm:w-40 z-10 pointer-events-none"
              style={{ animation: "float-photo-3 8s ease-in-out infinite" }}
            >
              <div className="bg-card p-1.5 rounded-lg shadow-2xl shadow-black/30 border border-card-border/50 rotate-3">
                <img src="/images/travel3.jpg" alt="" className="w-full aspect-[4/3] object-cover rounded-md" />
              </div>
            </div>

            <div
              className="absolute bottom-4 right-6 sm:bottom-8 sm:right-12 w-24 sm:w-30 z-10 pointer-events-none"
              style={{ animation: "float-photo-4 6.5s ease-in-out infinite" }}
            >
              <div className="bg-card p-1.5 rounded-lg shadow-2xl shadow-black/30 border border-card-border/50 -rotate-3">
                <img src="/images/travel4.jpg" alt="" className="w-full aspect-[3/4] object-cover rounded-md" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

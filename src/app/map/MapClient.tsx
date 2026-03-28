"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import type { TravelPlace } from "@/data/travels";
import { ThemeProvider, useTheme } from "@/components/ThemeProvider";
import { LanguageProvider, useLanguage } from "@/i18n";
import Sidebar from "@/components/Sidebar";
import { Sun, Moon, Home } from "lucide-react";
import Link from "next/link";

const MapView = dynamic(() => import("@/components/Map"), { ssr: false });

function MapPageContent({ travels }: { travels: TravelPlace[] }) {
  const { isDark, toggle } = useTheme();
  const { lang, t, setLang } = useLanguage();
  const [selectedPlace, setSelectedPlace] = useState<TravelPlace | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleSelectPlace(place: TravelPlace | null) {
    setSelectedPlace(place);
    if (place && window.innerWidth < 768) {
      setSidebarOpen(true);
    }
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        places={travels}
        selectedPlace={selectedPlace}
        onSelectPlace={handleSelectPlace}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />
      <main className="flex-1 relative">
        <MapView
          places={travels}
          selectedPlace={selectedPlace}
          onSelectPlace={handleSelectPlace}
          isDark={isDark}
        />
        {/* Top right controls */}
        <div className="fixed top-4 right-4 z-[1000] flex gap-2">
          <Link
            href="/"
            className="bg-card border border-card-border rounded-xl p-2.5 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
            aria-label={t.mapPage.goHome}
          >
            <Home className="w-5 h-5 text-muted" />
          </Link>
          <button
            onClick={() => setLang(lang === "tr" ? "en" : "tr")}
            className="bg-card border border-card-border rounded-xl px-3 py-2.5 shadow-lg hover:shadow-xl transition-shadow cursor-pointer text-xs font-medium text-muted"
            aria-label="Change language"
          >
            {lang === "tr" ? "EN" : "TR"}
          </button>
          <button
            onClick={toggle}
            className="bg-card border border-card-border rounded-xl p-2.5 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
            aria-label={t.nav.toggleTheme}
          >
            {isDark ? (
              <Sun className="w-5 h-5 text-amber-400" />
            ) : (
              <Moon className="w-5 h-5 text-slate-600" />
            )}
          </button>
        </div>
        {/* Stats */}
        <div className="fixed bottom-6 right-4 z-[1000]">
          <div className="bg-card/90 backdrop-blur-lg border border-card-border rounded-xl px-4 py-2.5 shadow-lg flex items-center gap-4 text-sm">
            <span className="font-medium">{travels.length}</span>
            <span className="text-xs text-muted">{t.mapPage.statPlaces}</span>
            <div className="w-px h-4 bg-card-border" />
            <span className="font-medium">
              {new Set(travels.map((p) => p.country.tr)).size}
            </span>
            <span className="text-xs text-muted">{t.mapPage.statCountries}</span>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function MapClient({ travels }: { travels: TravelPlace[] }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <MapPageContent travels={travels} />
      </LanguageProvider>
    </ThemeProvider>
  );
}

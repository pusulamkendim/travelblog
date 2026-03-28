"use client";

import { Globe, MapPin, Plane } from "lucide-react";
import type { TravelPlace } from "@/data/travels";
import { useLanguage } from "@/i18n";

interface StatsProps {
  places: TravelPlace[];
}

export default function Stats({ places }: StatsProps) {
  const { t } = useLanguage();
  const countries = new Set(places.map((p) => p.country.tr)).size;

  return (
    <div className="fixed bottom-6 right-4 z-[1000] flex gap-3">
      <div className="bg-card/90 backdrop-blur-lg border border-card-border rounded-xl px-4 py-2.5 shadow-lg flex items-center gap-6">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium">{places.length}</span>
          <span className="text-xs text-muted">{t.mapPage.statPlaces}</span>
        </div>
        <div className="w-px h-4 bg-card-border" />
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium">{countries}</span>
          <span className="text-xs text-muted">{t.mapPage.statCountries}</span>
        </div>
      </div>
    </div>
  );
}

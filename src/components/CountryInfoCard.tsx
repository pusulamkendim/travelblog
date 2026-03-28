"use client";

import { Stamp, Coins, Languages, Calendar, Lightbulb } from "lucide-react";
import { useLanguage } from "@/i18n";
import type { TravelPlace } from "@/data/travels";

export default function CountryInfoCard({ place }: { place: TravelPlace }) {
  const { lang, t } = useLanguage();
  const info = place.countryInfo;

  if (!info) return null;

  const rows = [
    { icon: Stamp, label: t.countryInfo.visa, value: info.visa[lang] },
    { icon: Coins, label: t.countryInfo.currency, value: info.currency },
    { icon: Languages, label: t.countryInfo.language, value: info.language },
    { icon: Calendar, label: t.countryInfo.bestTime, value: info.bestTime[lang] },
    { icon: Lightbulb, label: t.countryInfo.tip, value: info.tip[lang] },
  ];

  return (
    <div className="mt-12 bg-card border border-card-border rounded-2xl p-6">
      <h3 className="text-lg font-semibold mb-4">{t.countryInfo.title}</h3>
      <div className="space-y-3">
        {rows.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-start gap-3">
            <Icon className="w-5 h-5 text-accent mt-0.5 shrink-0" />
            <div>
              <span className="text-sm font-medium text-muted">{label}</span>
              <p className="text-sm text-foreground">{value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

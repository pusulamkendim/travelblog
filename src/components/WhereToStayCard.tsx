"use client";

import { Bed, MapPin } from "lucide-react";
import { useLanguage } from "@/i18n";
import type { TravelPlace } from "@/data/travels";

export default function WhereToStayCard({ place }: { place: TravelPlace }) {
  const { lang, t } = useLanguage();
  const items = place.whereToStay;

  if (!items || items.length === 0) return null;

  return (
    <div className="mt-12 bg-card border border-card-border rounded-2xl p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Bed className="w-5 h-5 text-accent" />
        {t.whereToStay.title}
      </h3>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.name} className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-cta mt-1 shrink-0" />
            <div>
              <a
                href={item.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold hover:text-accent transition-colors"
              >
                {item.name}
              </a>
              <span className="text-sm text-muted"> — {item.description[lang]}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { MapPin } from "lucide-react";
import { useLanguage } from "@/i18n";
import type { TravelPlace } from "@/data/travels";

export default function ViewAllOnMap({ place }: { place: TravelPlace }) {
  const { t } = useLanguage();

  const allPlaces: string[] = [];

  // Add city itself
  allPlaces.push(`${place.city}`);

  // Add must visit places
  if (place.mustVisit) {
    place.mustVisit.forEach((item) => {
      allPlaces.push(item.name);
    });
  }

  // Add where to stay places
  if (place.whereToStay) {
    place.whereToStay.forEach((item) => {
      allPlaces.push(item.name);
    });
  }

  // Build Google Maps directions URL with all places as waypoints
  const encodedPlaces = allPlaces.map((p) => encodeURIComponent(p));
  const directionsUrl = `https://www.google.com/maps/dir/${encodedPlaces.join("/")}`;

  return (
    <div className="mt-8">
      <a
        href={directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cta hover:bg-cta-hover text-white font-medium text-sm transition-colors"
      >
        <MapPin className="w-4 h-4" />
        {t.viewAllOnMap}
      </a>
    </div>
  );
}

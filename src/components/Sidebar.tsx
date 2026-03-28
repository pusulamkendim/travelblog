"use client";

import { MapPin, Calendar, Tag, ChevronLeft, X, BookOpen } from "lucide-react";
import Link from "next/link";
import type { TravelPlace } from "@/data/travels";
import { useLanguage } from "@/i18n";

interface SidebarProps {
  places: TravelPlace[];
  selectedPlace: TravelPlace | null;
  onSelectPlace: (place: TravelPlace | null) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const tagColors: Record<string, string> = {
  culture: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
  food: "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
  history: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  nature: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  beach: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300",
  spiritual: "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
  retreat: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300",
  yoga: "bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300",
  "digital-nomad": "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  home: "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300",
  university: "bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300",
};

export default function Sidebar({
  places,
  selectedPlace,
  onSelectPlace,
  isOpen,
  onToggle,
}: SidebarProps) {
  const { lang, t } = useLanguage();

  function formatDate(dateStr: string) {
    const [year, month] = dateStr.split("-");
    return `${t.date.monthsShort[parseInt(month) - 1]} ${year}`;
  }

  const sortedPlaces = [...places].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={onToggle}
        className="fixed top-4 left-4 z-[1000] md:hidden bg-card border border-card-border rounded-xl p-2.5 shadow-lg cursor-pointer"
        aria-label="Toggle sidebar"
      >
        <MapPin className="w-5 h-5 text-accent" />
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-[999] md:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-[1000] h-full w-[85vw] max-w-[420px]
          bg-card/95 backdrop-blur-xl border-r border-card-border
          transform transition-transform duration-300 ease-out
          md:relative md:translate-x-0 md:w-[420px] md:max-w-none
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-card-border">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold tracking-tight">{t.sidebar.title}</h1>
              <p className="text-sm text-muted mt-0.5">
                {places.length} {t.sidebar.placesVisited}
              </p>
            </div>
            <button
              onClick={onToggle}
              className="md:hidden p-1.5 rounded-lg hover:bg-card-border/50 cursor-pointer"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5 text-muted" />
            </button>
          </div>
        </div>

        {/* Place detail */}
        {selectedPlace && (
          <div className="px-6 py-5 border-b border-card-border bg-accent-light/30">
            <button
              onClick={() => onSelectPlace(null)}
              className="flex items-center gap-1 text-sm text-muted hover:text-foreground mb-3 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              {t.sidebar.allPlaces}
            </button>
            <h2 className="text-lg font-semibold">{selectedPlace.city}</h2>
            <p className="text-sm text-muted">{selectedPlace.country[lang]}</p>
            <p className="text-sm mt-3 leading-relaxed">
              {selectedPlace.description[lang]}
            </p>
            <div className="flex items-center gap-4 mt-4 text-xs text-muted">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {formatDate(selectedPlace.date)}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {selectedPlace.tags.map((tag) => (
                <span
                  key={tag}
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${tagColors[tag] || "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"}`}
                >
                  {tag}
                </span>
              ))}
            </div>
            {selectedPlace.blog && (
              <Link
                href={`/blog/${selectedPlace.id}`}
                className="inline-flex items-center gap-1.5 mt-4 text-sm text-accent hover:underline cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                {t.sidebar.readBlog}
              </Link>
            )}
          </div>
        )}

        {/* Place list */}
        <div className="overflow-y-auto custom-scrollbar" style={{ height: selectedPlace ? "calc(100% - 280px)" : "calc(100% - 88px)" }}>
          {sortedPlaces.map((place) => (
            <button
              key={place.id}
              onClick={() => onSelectPlace(place)}
              className={`
                w-full text-left px-6 py-4 border-b border-card-border/50
                hover:bg-accent-light/20 transition-colors duration-150 cursor-pointer
                ${selectedPlace?.id === place.id ? "bg-accent-light/30" : ""}
              `}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                    <h3 className="font-medium text-sm truncate">{place.city}</h3>
                  </div>
                  <p className="text-xs text-muted mt-0.5 ml-4">{place.country[lang]}</p>
                </div>
                <span className="text-xs text-muted shrink-0 ml-2">
                  {formatDate(place.date)}
                </span>
              </div>
            </button>
          ))}
        </div>
      </aside>
    </>
  );
}

"use client";

import Link from "next/link";
import { Calendar, ArrowUpRight, Tag } from "lucide-react";
import type { TravelPlace } from "@/data/travels";
import { useLanguage } from "@/i18n";
import ScrollReveal from "@/components/ScrollReveal";

interface DestinationGridProps {
  places: TravelPlace[];
}

const tagColors: Record<string, string> = {
  culture:
    "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
  food: "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
  history:
    "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  nature:
    "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  beach: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300",
  spiritual:
    "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
  retreat:
    "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300",
  yoga: "bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300",
  "digital-nomad":
    "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  home: "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300",
  university:
    "bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300",
};

export default function DestinationGrid({ places }: DestinationGridProps) {
  const { lang, t } = useLanguage();

  function formatDate(dateStr: string) {
    const [year, month] = dateStr.split("-");
    return `${t.date.monthsShort[parseInt(month) - 1]} ${year}`;
  }

  const sorted = [...places].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <section id="destinations" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-xs text-accent font-medium tracking-widest uppercase">
            {t.destinations.subtitle}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3 tracking-tight">
            {t.destinations.title}
          </h2>
          <p className="text-muted mt-3 max-w-md mx-auto text-sm">
            {t.destinations.description}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sorted.map((place, index) => (
            <ScrollReveal key={place.id} variant="fadeUp" delay={index % 3 * 0.1} className="h-full">
            <Link
              href={`/blog/${place.id}`}
              className="group relative block h-full bg-card border border-card-border rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-accent/5 transition-all duration-300 cursor-pointer"
            >
              {/* Cover image */}
              {place.blog?.coverImage && (
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={place.blog.coverImage}
                    alt={place.city}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              )}

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5 text-xs text-muted">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatDate(place.date)}
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-accent transition-colors" />
                </div>

                <h3 className="font-semibold text-lg mb-1 group-hover:text-accent transition-colors">
                  {place.city}
                </h3>
                <p className="text-xs text-muted mb-3">{place.country[lang]}</p>

                {place.blog && (
                  <p className="text-sm text-muted leading-relaxed line-clamp-2 mb-4">
                    {place.blog.excerpt[lang]}
                  </p>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {place.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                        tagColors[tag] ||
                        "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

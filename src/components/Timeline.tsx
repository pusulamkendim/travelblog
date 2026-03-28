"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { TravelPlace } from "@/data/travels";
import { useLanguage } from "@/i18n";

interface TimelineProps {
  places: TravelPlace[];
}

export default function Timeline({ places }: TimelineProps) {
  const { lang, t } = useLanguage();

  function formatDate(dateStr: string) {
    const [year, month] = dateStr.split("-");
    return `${t.date.monthsShort[parseInt(month) - 1]} ${year}`;
  }

  const sorted = [...places].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  return (
    <section id="timeline" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="text-xs text-accent font-medium tracking-widest uppercase">
            {t.timeline.subtitle}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3 tracking-tight">
            {t.timeline.title}
          </h2>
        </div>

        {/* Compact timeline */}
        <div className="relative ml-4 sm:ml-8">
          {/* Vertical line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-accent/30" />

          <div className="flex flex-col">
            {sorted.map((place, index) => (
              <Link
                key={place.id}
                href={`/blog/${place.id}`}
                className="group relative flex items-center gap-4 py-3 pl-8 -ml-px hover:bg-accent-light/20 rounded-r-xl transition-colors cursor-pointer"
              >
                {/* Dot on line */}
                <div className="absolute left-0 -translate-x-1/2 w-3 h-3 rounded-full bg-cta border-2 border-background group-hover:scale-125 transition-transform" />

                {/* Date */}
                <span className="text-xs text-muted w-16 shrink-0 font-medium">
                  {formatDate(place.date)}
                </span>

                {/* City + Country */}
                <div className="flex-1 min-w-0 flex items-center gap-2">
                  <span className="font-medium text-sm group-hover:text-accent transition-colors truncate">
                    {place.city}
                  </span>
                  <span className="text-xs text-muted hidden sm:inline">
                    {place.country[lang]}
                  </span>
                </div>

                {/* Tags (first 2) */}
                <div className="hidden sm:flex gap-1.5">
                  {place.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-2 py-0.5 rounded-full bg-card border border-card-border text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <ArrowUpRight className="w-3.5 h-3.5 text-muted opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, MapPin, Clock, Share2 } from "lucide-react";
import { ThemeProvider, useTheme } from "@/components/ThemeProvider";
import { LanguageProvider, useLanguage } from "@/i18n";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { TravelPlace } from "@/data/travels";
import Mascot from "@/components/Mascot";
import CountryInfoCard from "@/components/CountryInfoCard";
import MustVisitCard from "@/components/MustVisitCard";
import WhereToStayCard from "@/components/WhereToStayCard";
import ViewAllOnMap from "@/components/ViewAllOnMap";
import MusicEmbed from "@/components/SpotifyEmbed";

function readingTime(text: string) {
  const words = text.split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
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

function renderInlineLinks(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    parts.push(
      <a
        key={match.index}
        href={match[2]}
        target="_blank"
        rel="noopener noreferrer"
        className="text-accent hover:underline"
      >
        {match[1]}
      </a>,
    );
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

function BlogInner({ place, allTravels }: { place: TravelPlace; allTravels: TravelPlace[] }) {
  const { isDark, toggle } = useTheme();
  const { lang, t } = useLanguage();
  const blog = place.blog!;
  const minutes = readingTime(blog.content[lang]);

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [place.id]);

  function formatDate(dateStr: string) {
    const [year, month] = dateStr.split("-");
    return `${t.date.monthsLong[parseInt(month) - 1]} ${year}`;
  }

  // Get related places (same country or overlapping tags)
  const related = allTravels
    .filter(
      (p) =>
        p.id !== place.id &&
        p.blog &&
        (p.country.tr === place.country.tr ||
          p.tags.some((t) => place.tags.includes(t)))
    )
    .slice(0, 3);

  return (
    <>
      <Navbar isDark={isDark} onToggleTheme={toggle} />

      {/* Hero image */}
      <div className="relative h-[50vh] sm:h-[60vh]">
        <img
          src={blog.coverImage}
          alt={place.city}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
      </div>

      {/* Content */}
      <article className="relative -mt-32 max-w-2xl mx-auto px-6 pb-16">
        {/* Back link */}
        <Link
          href="/#destinations"
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.blog.backToAll}
        </Link>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {place.tags.map((tag) => (
            <span
              key={tag}
              className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                tagColors[tag] || "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-4">
          {blog.title[lang]}
        </h1>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted mb-8 pb-8 border-b border-card-border">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-accent" />
            {place.city}, {place.country[lang]}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            {formatDate(place.date)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {minutes} {t.blog.readingTime}
          </span>
        </div>

        {/* Body */}
        <div className="prose text-foreground text-base leading-[1.85]">
          {blog.content[lang].split(/\n\n/).map((block, i) => {
            const imgMatch = block.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
            if (imgMatch) {
              return (
                <img
                  key={i}
                  src={imgMatch[2]}
                  alt={imgMatch[1]}
                  className="w-full rounded-xl my-8 shadow-lg"
                  loading="lazy"
                />
              );
            }
            if (!block.trim()) return null;
            return (
              <p key={i} className="mb-5 whitespace-pre-line">
                {renderInlineLinks(block)}
              </p>
            );
          })}
        </div>

        {/* Must Visit Card */}
        {place.mustVisit && place.mustVisit.length > 0 && <MustVisitCard place={place} />}

        {/* Where to Stay Card */}
        {place.whereToStay && place.whereToStay.length > 0 && <WhereToStayCard place={place} />}

        {/* View All on Map */}
        {((place.mustVisit && place.mustVisit.length > 0) || (place.whereToStay && place.whereToStay.length > 0)) && (
          <ViewAllOnMap place={place} />
        )}

        {/* Country Info Card */}
        {place.countryInfo && <CountryInfoCard place={place} />}

        {/* Spotify Embed */}
        {place.spotifyPlaylist && <MusicEmbed url={place.spotifyPlaylist} />}

        {/* Share */}
        <div className="mt-12 pt-8 border-t border-card-border flex items-center justify-between">
          <Link
            href="/map"
            className="text-sm text-accent hover:underline cursor-pointer flex items-center gap-1.5"
          >
            <MapPin className="w-4 h-4" />
            {t.blog.viewOnMap}
          </Link>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16">
            <h3 className="text-lg font-semibold mb-6">{t.blog.relatedPlaces}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/blog/${r.id}`}
                  className="group bg-card border border-card-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                >
                  {r.blog?.coverImage && (
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={r.blog.coverImage}
                        alt={r.city}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="p-3">
                    <h4 className="font-medium text-sm group-hover:text-accent transition-colors">
                      {r.city}
                    </h4>
                    <p className="text-xs text-muted">{r.country[lang]}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>

      <Footer />
      <Mascot />
    </>
  );
}

export default function BlogContent({ place, allTravels }: { place: TravelPlace; allTravels: TravelPlace[] }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BlogInner place={place} allTravels={allTravels} />
      </LanguageProvider>
    </ThemeProvider>
  );
}

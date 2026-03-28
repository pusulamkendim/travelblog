"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/i18n";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-card-border py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-sm tracking-[0.15em] uppercase font-light">
          Pusulam Kendim
        </span>
        <p className="text-xs text-muted flex items-center gap-1">
          {t.footer.madeWith} <Heart className="w-3 h-3 text-red-500" /> {t.footer.whileTraveling}
        </p>
        <div className="flex items-center gap-4 text-xs text-muted">
          <Link href="/" className="hover:text-foreground transition-colors cursor-pointer">
            {t.nav.home}
          </Link>
          <Link href="/map" className="hover:text-foreground transition-colors cursor-pointer">
            {t.nav.map}
          </Link>
          <span className="text-card-border">|</span>
          <a
            href="https://instagram.com/pusulamkendim"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
            aria-label="Instagram"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a
            href="https://youtube.com/@pusulamkendim"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
            aria-label="YouTube"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.13C5.12 19.56 12 19.56 12 19.56s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43z" />
              <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}

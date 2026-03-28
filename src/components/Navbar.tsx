"use client";

import Link from "next/link";
import { Sun, Moon } from "lucide-react";
import { useLanguage, type Language } from "@/i18n";

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export default function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const { lang, t, setLang } = useLanguage();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 sm:px-12 py-6">
      {/* Logo / Site name - left */}
      <Link href="/" className="flex items-center gap-2.5 cursor-pointer">
        <img
          src="/images/logo-cropped.jpg"
          alt="Pusulam Kendim"
          className="w-12 h-12 rounded-full object-cover"
        />
        <span className="text-lg tracking-[0.25em] uppercase font-light text-foreground">
          Pusulam Kendim
        </span>
      </Link>

      {/* Nav links - right, pill shape */}
      <div className="hidden md:flex items-center gap-0 rounded-full border border-card-border/60 bg-card/30 backdrop-blur-md px-2 py-1.5">
        <Link
          href="/"
          className="px-4 py-1.5 text-xs tracking-widest uppercase text-foreground/80 hover:text-foreground transition-colors cursor-pointer"
        >
          {t.nav.home}
        </Link>
        <Link
          href="/map"
          className="px-4 py-1.5 text-xs tracking-widest uppercase text-foreground/80 hover:text-foreground transition-colors cursor-pointer"
        >
          {t.nav.map}
        </Link>
        <Link
          href="/#destinations"
          className="px-4 py-1.5 text-xs tracking-widest uppercase text-foreground/80 hover:text-foreground transition-colors cursor-pointer"
        >
          {t.nav.places}
        </Link>
        <button
          onClick={() => setLang(lang === "tr" ? "en" : "tr")}
          className="px-3 py-1.5 text-xs font-medium tracking-wide text-foreground/60 hover:text-foreground transition-colors cursor-pointer"
          aria-label="Change language"
        >
          {lang === "tr" ? "EN" : "TR"}
        </button>
        <button
          onClick={onToggleTheme}
          className="px-3 py-1.5 text-foreground/60 hover:text-foreground transition-colors cursor-pointer"
          aria-label={t.nav.toggleTheme}
        >
          {isDark ? (
            <Sun className="w-3.5 h-3.5" />
          ) : (
            <Moon className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      {/* Mobile - language toggle + theme toggle */}
      <div className="md:hidden flex items-center gap-2">
        <button
          onClick={() => setLang(lang === "tr" ? "en" : "tr")}
          className="p-2 rounded-full border border-card-border/60 bg-card/30 backdrop-blur-md cursor-pointer text-xs font-medium text-foreground/80"
          aria-label="Change language"
        >
          {lang === "tr" ? "EN" : "TR"}
        </button>
        <button
          onClick={onToggleTheme}
          className="p-2 rounded-full border border-card-border/60 bg-card/30 backdrop-blur-md cursor-pointer"
          aria-label={t.nav.toggleTheme}
        >
          {isDark ? (
            <Sun className="w-4 h-4 text-foreground/80" />
          ) : (
            <Moon className="w-4 h-4 text-foreground/80" />
          )}
        </button>
      </div>
    </nav>
  );
}

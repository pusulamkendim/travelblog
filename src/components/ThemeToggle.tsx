"use client";

import { Sun, Moon } from "lucide-react";

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

export default function ThemeToggle({ isDark, onToggle }: ThemeToggleProps) {
  return (
    <button
      onClick={onToggle}
      className="fixed top-4 right-4 z-[1000] bg-card border border-card-border rounded-xl p-2.5 shadow-lg hover:shadow-xl transition-shadow duration-200 cursor-pointer"
      aria-label={isDark ? "Acik temaya gec" : "Koyu temaya gec"}
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-amber-400" />
      ) : (
        <Moon className="w-5 h-5 text-slate-600" />
      )}
    </button>
  );
}

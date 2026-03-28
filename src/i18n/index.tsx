"use client";

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import tr, { type Translations } from "./tr";
import en from "./en";

export type Language = "tr" | "en";

interface LanguageContextType {
  lang: Language;
  t: Translations;
  setLang: (lang: Language) => void;
}

const translations: Record<Language, Translations> = { tr, en };

const LanguageContext = createContext<LanguageContextType>({
  lang: "tr",
  t: tr,
  setLang: () => {},
});

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("tr");

  useEffect(() => {
    const stored = localStorage.getItem("lang") as Language | null;
    if (stored && (stored === "tr" || stored === "en")) {
      setLangState(stored);
      return;
    }
    // Auto-detect: check timezone and browser language
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const browserLang = navigator.language?.toLowerCase() || "";
    const isTurkish = tz.startsWith("Europe/Istanbul") || browserLang.startsWith("tr");
    const detected: Language = isTurkish ? "tr" : "en";
    setLangState(detected);
    localStorage.setItem("lang", detected);
  }, []);

  const setLang = useCallback((newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem("lang", newLang);
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, t: translations[lang], setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

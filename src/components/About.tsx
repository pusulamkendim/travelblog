"use client";

import { useLanguage } from "@/i18n";

const photos = [
  { src: "/images/travel7.jpg", rotate: "-rotate-3" },
  { src: "/images/travel2.jpg", rotate: "rotate-2" },
  { src: "/images/travel6.jpg", rotate: "-rotate-2" },
  { src: "/images/travel1.jpg", rotate: "rotate-3" },
];

export default function About() {
  const { lang } = useLanguage();

  const content = {
    tr: {
      subtitle: "Merhaba, Ben Necip",
      title: "Pusulam Kendim",
      p1: "ODTÜ mezunu bir mühendis, dijital göçebe ve gezgin. Yazılım, video prodüksiyon ve içsel dönüşüm alanlarında çalışıyorum.",
      p2: "Hindistan'da yoga öğrendim, Tayland'da meditasyon yaptım, Vietnam'da sokak yemekleri yedim, Kamboçya'da tapınakları gezdim. Her yolculukta biraz daha kendimi buldum.",
      p3: "Bu site, gezdiğim yerlerin haritası ve yaşadığım deneyimlerin günlüğü. Pusulam hep kendim oldu — ve olmaya devam edecek.",
    },
    en: {
      subtitle: "Hello, I'm Necip",
      title: "My Compass Is Myself",
      p1: "An engineer from METU, digital nomad and traveler. I work in software, video production and inner transformation.",
      p2: "I learned yoga in India, meditated in Thailand, ate street food in Vietnam, explored temples in Cambodia. With every journey, I found a bit more of myself.",
      p3: "This site is the map of places I've been and a journal of my experiences. My compass has always been myself — and it will continue to be.",
    },
  };

  const t = content[lang];

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Photo collage */}
          <div className="flex-1 grid grid-cols-2 gap-3 max-w-md">
            {photos.map((photo, i) => (
              <div
                key={i}
                className={`${photo.rotate} hover:rotate-0 transition-transform duration-500 cursor-pointer`}
              >
                <div className="bg-card p-1.5 rounded-xl shadow-xl border border-card-border/50">
                  <img
                    src={photo.src}
                    alt=""
                    className="w-full aspect-square object-cover rounded-lg"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Text */}
          <div className="flex-1">
            <span className="text-xs text-accent font-medium tracking-widest uppercase">
              {t.subtitle}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-6 tracking-tight">
              {t.title}
            </h2>
            <div className="space-y-4 text-muted leading-relaxed">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
              <p>{t.p3}</p>
            </div>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://instagram.com/pusulamkendim"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-card-border text-sm text-muted hover:text-foreground hover:border-foreground/30 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                </svg>
                Instagram
              </a>
              <a
                href="https://youtube.com/@pusulamkendim"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-card-border text-sm text-muted hover:text-foreground hover:border-foreground/30 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.13C5.12 19.56 12 19.56 12 19.56s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" stroke="none" />
                </svg>
                YouTube
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

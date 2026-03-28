const tr = {
  // Navbar
  nav: {
    home: "Ana Sayfa",
    map: "Harita",
    places: "Yerler",
    toggleTheme: "Tema değiştir",
  },

  // Hero
  hero: {
    heading1: "Dünyayı Keşfedip,",
    heading2: "Hikayeleri",
    heading3: "Paylaşıyorum.",
    description:
      "Her yolculuk bir hikaye, her şehir bir ders. Gezdiğim yerlerin haritası, yaşadığım deneyimlerin günlüğü.",
    ctaMap: "Haritayı Keşfet",
    ctaBlog: "Yazıları Oku",
    statCities: "şehir",
    statCountries: "ülke",
    statStories: "hikaye",
  },

  // DestinationGrid
  destinations: {
    subtitle: "Keşfedilen Yerler",
    title: "Seyahat Günlüğü",
    description: "Her şehirde bir hikaye bıraktım, her hikayede bir parça ben var.",
  },

  // Sidebar
  sidebar: {
    title: "Seyahatlerim",
    placesVisited: "yer gezildi",
    allPlaces: "Tüm yerler",
    readBlog: "Blog yazısını oku",
  },

  // Footer
  footer: {
    madeWith: "Made with",
    whileTraveling: "while traveling the world",
  },

  // MapPreview
  mapPreview: {
    cta: "İnteraktif Haritayı Aç",
  },

  // Map page
  mapPage: {
    goHome: "Ana sayfaya dön",
    statPlaces: "yer",
    statCountries: "ülke",
  },

  // Blog
  blog: {
    backToAll: "Tüm Yerler",
    readingTime: "dk okuma",
    viewOnMap: "Haritada gör",
    relatedPlaces: "Benzer Yerler",
  },

  // Country Info
  countryInfo: {
    title: "Ulke Bilgisi",
    visa: "Vize",
    currency: "Para Birimi",
    language: "Dil",
    bestTime: "En Iyi Zaman",
    tip: "Ipucu",
  },

  // Must Visit
  mustVisit: {
    title: "Mutlaka G\u00F6r\u00FClmeli",
  },

  // Where to Stay
  whereToStay: {
    title: "Kalacak Yerler",
  },

  // View All on Map
  viewAllOnMap: "T\u00FCm\u00FCn\u00FC Haritada G\u00F6r",

  // Timeline
  timeline: {
    title: "Zaman \u00C7izelgesi",
    subtitle: "Kronolojik Yolculuk",
  },

  // Date formatting
  date: {
    monthsShort: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"],
    monthsLong: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
  },
};

export default tr;

export type Translations = {
  nav: { home: string; map: string; places: string; toggleTheme: string };
  hero: {
    heading1: string; heading2: string; heading3: string;
    description: string; ctaMap: string; ctaBlog: string;
    statCities: string; statCountries: string; statStories: string;
  };
  destinations: { subtitle: string; title: string; description: string };
  sidebar: { title: string; placesVisited: string; allPlaces: string; readBlog: string };
  footer: { madeWith: string; whileTraveling: string };
  mapPreview: { cta: string };
  mapPage: { goHome: string; statPlaces: string; statCountries: string };
  blog: { backToAll: string; readingTime: string; viewOnMap: string; relatedPlaces: string };
  countryInfo: { title: string; visa: string; currency: string; language: string; bestTime: string; tip: string };
  mustVisit: { title: string };
  whereToStay: { title: string };
  viewAllOnMap: string;
  timeline: { title: string; subtitle: string };
  date: { monthsShort: string[]; monthsLong: string[] };
};

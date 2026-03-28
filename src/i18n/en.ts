import type { Translations } from "./tr";

const en: Translations = {
  // Navbar
  nav: {
    home: "Home",
    map: "Map",
    places: "Places",
    toggleTheme: "Toggle theme",
  },

  // Hero
  hero: {
    heading1: "Exploring the World,",
    heading2: "Sharing",
    heading3: "Stories.",
    description:
      "Every journey is a story, every city a lesson. A map of places I've been, a journal of experiences I've lived.",
    ctaMap: "Explore the Map",
    ctaBlog: "Read the Blog",
    statCities: "cities",
    statCountries: "countries",
    statStories: "stories",
  },

  // DestinationGrid
  destinations: {
    subtitle: "Explored Places",
    title: "Travel Journal",
    description: "A story left in every city, a piece of me in every story.",
  },

  // Sidebar
  sidebar: {
    title: "My Travels",
    placesVisited: "places visited",
    allPlaces: "All places",
    readBlog: "Read blog post",
  },

  // Footer
  footer: {
    madeWith: "Made with",
    whileTraveling: "while traveling the world",
  },

  // MapPreview
  mapPreview: {
    cta: "Open Interactive Map",
  },

  // Map page
  mapPage: {
    goHome: "Go to homepage",
    statPlaces: "places",
    statCountries: "countries",
  },

  // Blog
  blog: {
    backToAll: "All Places",
    readingTime: "min read",
    viewOnMap: "View on map",
    relatedPlaces: "Related Places",
  },

  // Country Info
  countryInfo: {
    title: "Country Info",
    visa: "Visa",
    currency: "Currency",
    language: "Language",
    bestTime: "Best Time",
    tip: "Tip",
  },

  // Must Visit
  mustVisit: {
    title: "Must Visit",
  },

  // Where to Stay
  whereToStay: {
    title: "Where to Stay",
  },

  // View All on Map
  viewAllOnMap: "Save to Google Maps",

  // Timeline
  timeline: {
    title: "Timeline",
    subtitle: "Chronological Journey",
  },

  // Date formatting
  date: {
    monthsShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    monthsLong: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  },
} as const;

export default en;

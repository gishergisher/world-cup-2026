export const locales = ["en", "he"] as const;

export type Locale = (typeof locales)[number];

export const dictionaries = {
  en: {
    appName: "World Cup 2026",
    schedule: "Schedule",
    standings: "Standings",
    bracket: "Bracket",
    teams: "Teams",
    search: "Search",
    all: "All",
    group: "Group",
    knockout: "Knockout",
    live: "Live",
    finished: "Finished",
    upcoming: "Upcoming",
    noMatches: "No matches found",
    points: "Pts",
    played: "P",
    won: "W",
    draw: "D",
    lost: "L",
    goalDiff: "GD",
    form: "Form",
    venue: "Venue",
    referee: "Referee",
    squad: "Squad",
    coach: "Coach",
    founded: "Founded",
    country: "Country",
    matchDetails: "Match details",
    liveNotice: "Live data refreshes automatically.",
    apiMissing: "Add API_FOOTBALL_KEY to .env.local to load live provider data.",
    roundOf32: "Round of 32",
    roundOf16: "Round of 16",
    quarterFinal: "Quarter-final",
    semiFinal: "Semi-final",
    final: "Final"
  },
  he: {
    appName: "מונדיאל 2026",
    schedule: "לוח משחקים",
    standings: "טבלאות",
    bracket: "נוקאאוט",
    teams: "נבחרות",
    search: "חיפוש",
    all: "הכל",
    group: "בית",
    knockout: "נוקאאוט",
    live: "חי",
    finished: "הסתיים",
    upcoming: "עתידי",
    noMatches: "לא נמצאו משחקים",
    points: "נק׳",
    played: "ש",
    won: "נ",
    draw: "ת",
    lost: "ה",
    goalDiff: "הפ",
    form: "כושר",
    venue: "אצטדיון",
    referee: "שופט",
    squad: "סגל",
    coach: "מאמן",
    founded: "נוסדה",
    country: "מדינה",
    matchDetails: "פרטי המשחק",
    liveNotice: "נתונים חיים מתעדכנים אוטומטית.",
    apiMissing: "יש להוסיף API_FOOTBALL_KEY אל .env.local כדי לטעון נתונים חיים.",
    roundOf32: "שלב 32",
    roundOf16: "שמינית גמר",
    quarterFinal: "רבע גמר",
    semiFinal: "חצי גמר",
    final: "גמר"
  }
} as const;

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}

export function getDirection(locale: Locale) {
  return locale === "he" ? "rtl" : "ltr";
}

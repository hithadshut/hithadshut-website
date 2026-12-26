export const site = {
  name: "התחדשות",
  nameEn: "Hithadshut",
  legalName: "התחדשות בינוי ויזמות",
  tagline: "בינוי ויזמות",
  headline: "חברת התחדשות עירונית ופינוי בינוי לבעלי דירות, למוכרים וליזמים",
  homeTitle: "חברת התחדשות עירונית ופינוי בינוי | התחדשות בינוי ויזמות",
  description:
    "בודקים אם הבניין שלכם מתאים לפינוי בינוי, מחברים נציגויות ליזמים, וקונים או מוכרים דירות ובניינים במתחמים. שיחה ראשונה ללא עלות, וגילוי מלא על מי משלם לנו.",
  /** The one sentence that says who the company is. Same words on the homepage, on /about, in the footer, in llms.txt and in the Organization markup. */
  entity:
    "התחדשות בינוי ויזמות היא חברת התחדשות עירונית ופינוי בינוי. היא מחברת נציגויות דיירים ליזמים, קונה ומתווכת דירות, בניינים וקרקעות, ואומרת מראש ובכתב מי משלם לה.",
  domain: "hithadshut.co.il",
  url: "https://hithadshut.co.il",
  phone: "08-300-6068",
  phoneE164: "+97283006068",
  phoneDial: "083006068",
  whatsapp: "+97283006068",
  whatsappUrl:
    "https://wa.me/97283006068?text=%D7%94%D7%99%D7%99%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%9E%D7%94%D7%90%D7%AA%D7%A8%20%D7%A9%D7%9C%20%D7%94%D7%AA%D7%97%D7%93%D7%A9%D7%95%D7%AA%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A4%D7%A8%D7%98%D7%99%D7%9D",
  email: "hithadshutyazmut@gmail.com",
  serviceArea: "כל הארץ",
  hours: "א׳-ה׳ 08:00-19:00, ו׳ 08:00-13:00",
  locale: "he_IL",
  ogImage: "/og-image.jpg",
  twitter: "",
  links: {
    privacy: "/privacy",
    terms: "/terms",
    contact: "/contact",
    about: "/about",
  },
};

/**
 * Inbox for site leads. Read only by src/app/api/lead/route.ts, and can be
 * overridden with LEAD_TO_EMAIL. The same address as `site.email` today, and a
 * separate constant so that one can change without the other.
 */
export const leadsEmail = "hithadshutyazmut@gmail.com";

export const services = [
  {
    slug: "building-mamad",
    title: "בניית ממ״ד",
    shortTitle: "בניית ממ״ד",
    summary:
      "ממ״ד חדש צמוד לבית או בתוך המבנה, בהתאם לתקן פיקוד העורף. מהתכנון ועד האישור הסופי.",
    icon: "shield",
    category: "protection",
  },
  {
    slug: "room-reinforcement",
    title: "מיגון חדר קיים",
    shortTitle: "מיגון חדר",
    summary:
      "הפיכת חדר קיים לחדר מוגן. פתרון מהיר ומשתלם לדירות ובתים קיימים.",
    icon: "wall",
    category: "protection",
  },
  {
    slug: "prefab-mamad",
    title: "ממ״ד מוכן / יחידה ממוגנת",
    shortTitle: "ממ״ד מוכן",
    summary:
      "יחידה ממוגנת המגיעה מוכנה מהמפעל. חשוב להבדיל בין יחידה ממוגנת גנרית לבין ממ״ד תקני מאושר פקע״ר.",
    icon: "module",
    category: "protection",
  },
  {
    slug: "private-construction",
    title: "בנייה פרטית ווילות",
    shortTitle: "בנייה פרטית",
    summary:
      "ליווי וביצוע מלא של פרויקטי בנייה פרטית: מגרש, תכנון, רישוי ובנייה עד מסירה.",
    icon: "villa",
    category: "construction",
  },
  {
    slug: "renovations",
    title: "שיפוצים",
    shortTitle: "שיפוצים",
    summary:
      "שיפוצים מקיפים לבתים ודירות: מטבחים, חדרי רחצה, רצפות, קירות, חשמל ואינסטלציה.",
    icon: "hammer",
    category: "construction",
  },
  {
    slug: "extensions",
    title: "הרחבות ותוספות בנייה",
    shortTitle: "הרחבות ותוספות",
    summary:
      "תוספות בנייה לבתים קיימים: חדרים, קומות, מרפסות, יחידות דיור ועוד.",
    icon: "expand",
    category: "construction",
  },
] as const;

export const guides = [
  {
    slug: "mamad-cost",
    title: "כמה עולה ממ״ד? מחיר ועלויות בנייה",
    short: "מחיר ממ״ד",
  },
  {
    slug: "mamad-process",
    title: "איך בונים ממ״ד: תהליך שלב אחר שלב",
    short: "תהליך בניית ממ״ד",
  },
  {
    slug: "home-front-command-approval",
    title: "אישורי פיקוד העורף לממ״ד",
    short: "אישורי פקע״ר",
  },
  {
    slug: "choosing-mamad-contractor",
    title: "איך בוחרים קבלן ממ״ד",
    short: "בחירת קבלן ממ״ד",
  },
  {
    slug: "mamad-mistakes",
    title: "10 טעויות נפוצות בבניית ממ״ד",
    short: "טעויות בבניית ממ״ד",
  },
  {
    slug: "mamad-permit-exemption-2026",
    title: "פטור מהיתר לממ״ד: מה בודקים היום",
    short: "פטור מהיתר לממ״ד",
  },
  {
    slug: "mamad-vs-shelter",
    title: "ממ״ד מול מקלט בבניין",
    short: "ממ״ד vs מקלט",
  },
  {
    slug: "mamad-air-filter-system",
    title: "מערכת אוורור וסינון לממ״ד",
    short: "מערכת אוורור וסינון",
  },
  {
    slug: "mamad-specifications-2026",
    title: "מפרט ודרישות ממ״ד תקני 2026",
    short: "מפרט ודרישות ממ״ד",
  },
  {
    slug: "migun-solutions",
    title: "פתרונות מיגון: ממ״ד, מיגונית, מקלט או שיפור מיגון",
    short: "פתרונות מיגון",
  },
] as const;

export const compare = {
  slug: "mamad-vs-miggun-vs-migunit",
  title: "ממ״ד מול מיגון חדר קיים מול מיגונית: מה מתאים לכם?",
};

export const compares = [
  {
    slug: "mamad-vs-miggun-vs-migunit",
    short: "ממ״ד vs מיגון vs מיגונית",
  },
  {
    slug: "mamad-tzamud-vs-hitzoni",
    short: "ממ״ד צמוד vs חיצוני",
  },
  {
    slug: "katlan-rashum-vs-hafer",
    short: "קבלן רשום vs חאפר",
  },
  {
    slug: "mamad-vs-hamad",
    short: "ממ״ד vs חמ״ד",
  },
] as const;

export const protectionServices = services.filter((s) => s.category === "protection");
export const constructionServices = services.filter((s) => s.category === "construction");

export type ServiceSlug = (typeof services)[number]["slug"];
export type GuideSlug = (typeof guides)[number]["slug"];

/**
 * Photos of works by ADRK (ע.ד.ר.כ בנייה), the sister business.
 *
 * Every entry is a work ADRK built, and every place that shows a photo
 * credits ADRK (`PHOTO_CREDIT`). Hithadshut did not build them. The image
 * files live in `public/projects/`.
 *
 * Do not invent projects. Write only what the photo shows. Anonymized location is fine
 * (city + neighborhood); precise street address is not published.
 */
export const PHOTO_CREDIT = "ביצוע: ע.ד.ר.כ בנייה";

/** The creator of every work and photo here, for schema. */
export const ADRK_ORGANIZATION = {
  "@type": "Organization",
  name: "ע.ד.ר.כ בנייה",
  url: "https://adrk.co.il",
} as const;

export type ProjectStage =
  | "foundation"     // יסודות וזיון
  | "structure"      // שלד ויציקת קונסטרוקציה
  | "slab"           // יציקת תקרה
  | "walls"          // יציקת קירות ממ״ד / חיזוקים
  | "finished"       // גמר ומסירה
  | "before";        // לפני התחלת העבודה

export type Project = {
  slug: string;
  /** Short title shown on cards. */
  title: string;
  /** What was actually built - service category. */
  serviceType:
    | "ממ״ד"
    | "מיגון חדר"
    | "מיגונית"
    | "מבנה מוכן"
    | "בנייה פרטית"
    | "תוספת בנייה"
    | "שיפוץ";
  /** City + neighborhood. No street address. */
  location: string;
  /** Month when the photo / stage shown. */
  capturedAt: string; // YYYY-MM
  /** Stage shown in the primary image. */
  stage: ProjectStage;
  /** 1-2 sentence factual description. No marketing fluff. */
  description: string;
  /** Path under /public/projects/. Use kebab-case English filenames. */
  image: string;
  /** Hebrew alt text. Required. */
  alt: string;
  /** Image actual rendered ratio (we render in a fixed-height card). */
  width: number;
  height: number;
  /**
   * Set true once an image (illustration OR real photograph) exists at
   * `image` path. While false, the gallery renders a "תמונה תיווסף"
   * placeholder card with the description.
   */
  hasRealImage: boolean;
  /**
   * Distinguishes a brand-built SVG illustration from a real
   * on-site photograph. AI engines and screen readers benefit from
   * knowing which one is shown - illustrations are not photographic
   * evidence. Default treatment: same UI, but caption + alt note that
   * a photograph is the next step. Replace `.svg` with `.jpg` and
   * flip this to "photograph" once the real images are provided.
   */
  imageType?: "illustration" | "photograph";
  /** The service page that explains this kind of work. */
  relatedService: "building-mamad" | "prefab-mamad" | "private-construction" | "extensions";
  /** Set only when the photo is also embedded on that service page. */
  showcaseOnService?:
    | "building-mamad"
    | "room-reinforcement"
    | "migunit"
    | "prefab-mamad"
    | "private-construction"
    | "renovations"
    | "extensions";
};

/** Helper: get the first project (with image) tagged for a given service. */
export function getProjectForService(slug: string): Project | undefined {
  return projects.find((p) => p.showcaseOnService === slug);
}

/** Helper: lookup project by slug for the dynamic /projects/[slug] route. */
export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/**
 * Five works of ADRK. Titles of four pages stay as they were indexed; the
 * backyard unit was renamed on 2026-12-25, because nothing in the photo proves
 * that it is an approved mamad.
 */
export const projects: Project[] = [
  {
    slug: "private-villa-structure",
    title: "וילה דו-קומתית בשלב שלד",
    serviceType: "בנייה פרטית",
    location: "אזור המרכז",
    capturedAt: "2026-04",
    stage: "structure",
    description:
      "וילה בת שתי קומות בשלב השלד. רואים את קירות הבטון, את הפתחים לחלונות ואת הפיגום של הבניין הסמוך. עבודה של ע.ד.ר.כ בנייה.",
    image: "/projects/private-villa-structure.jpg",
    alt: "שלד בטון של וילה בת שתי קומות באתר בנייה, ומשמאל פיגום. ביצוע: ע.ד.ר.כ בנייה",
    width: 2000,
    height: 1500,
    hasRealImage: true,
    imageType: "photograph",
    relatedService: "private-construction",
    showcaseOnService: "private-construction",
  },
  {
    slug: "migunit-backyard-finished",
    title: "מבנה מוכן בחצר של בית פרטי",
    serviceType: "מבנה מוכן",
    location: "אזור המרכז",
    capturedAt: "2026-03",
    stage: "finished",
    description:
      "מבנה שהגיע מוכן והוצב בחצר של בית פרטי, עם דלת, חלון ומדרגת כניסה. לפני שמזמינים ממ״ד יביל בודקים שיש אישור של פיקוד העורף לדגם וגם לכתובת.",
    image: "/projects/migunit-backyard-finished.jpg",
    alt: "מבנה מוכן בחצר של בית פרטי, עם דלת לבנה, חלון, מדרגת כניסה ודשא סינתטי. ביצוע: ע.ד.ר.כ בנייה",
    width: 1600,
    height: 1200,
    hasRealImage: true,
    imageType: "photograph",
    relatedService: "prefab-mamad",
  },
  {
    slug: "extension-roof-pour",
    title: "יציקת תקרה בתוספת בנייה",
    serviceType: "תוספת בנייה",
    location: "אזור המרכז",
    capturedAt: "2026-04",
    stage: "slab",
    description:
      "יציקת תקרת בטון בתוספת בנייה לבית פרטי באזור המרכז. הבטון עוד רטוב, וקוצי הזיון בולטים ממנו. עבודה של ע.ד.ר.כ בנייה.",
    image: "/projects/extension-roof-pour.jpg",
    alt: "תקרת בטון רטוב אחרי יציקה בתוספת בנייה, עם קוצי זיון בולטים. ביצוע: ע.ד.ר.כ בנייה",
    width: 1152,
    height: 2048,
    hasRealImage: true,
    imageType: "photograph",
    relatedService: "extensions",
    showcaseOnService: "extensions",
  },
  {
    slug: "mamad-foundation-rebar",
    title: "יסודות וזיון לתוספת ממ״ד",
    serviceType: "ממ״ד",
    location: "אזור המרכז",
    capturedAt: "2026-04",
    stage: "foundation",
    description:
      "רשת הזיון של היסוד לתוספת ממ״ד, לפני היציקה, צמוד לבית פרטי קיים. מתחת לברזל רואים את היריעה. עבודה של ע.ד.ר.כ בנייה.",
    image: "/projects/mamad-foundation-rebar.jpg",
    alt: "רשת זיון של יסוד לתוספת ממ״ד לפני היציקה, צמוד לבית פרטי. ביצוע: ע.ד.ר.כ בנייה",
    width: 1200,
    height: 1600,
    hasRealImage: true,
    imageType: "photograph",
    relatedService: "building-mamad",
    showcaseOnService: "building-mamad",
  },
  {
    slug: "mamad-walls-cast",
    title: "ממ״ד צמוד: קירות בטון מזוין",
    serviceType: "ממ״ד",
    location: "אזור המרכז",
    capturedAt: "2026-04",
    stage: "walls",
    description:
      "קירות הבטון של תוספת ממ״ד, אחרי היציקה, צמוד לבית קיים. הזיון שבולט למעלה ממתין לתקרה. עבודה של ע.ד.ר.כ בנייה.",
    image: "/projects/mamad-walls-cast.jpg",
    alt: "קירות בטון של תוספת ממ״ד אחרי היציקה, עם זיון שממתין לתקרה. ביצוע: ע.ד.ר.כ בנייה",
    width: 1600,
    height: 747,
    hasRealImage: true,
    imageType: "photograph",
    relatedService: "building-mamad",
  },
];

export const featuredProjects = projects.slice(0, 3);

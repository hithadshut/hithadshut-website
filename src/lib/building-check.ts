/**
 * The building check: four answers in, one of six results out. The conditions
 * follow /hithadshut-ironit and /chalufat-shaked. First match wins.
 */
export const CHECK_PATH = "/hithadshut-ironit/bdikat-binyan";
export const OTHER_CITY = "אחרת";

export const UNITS = [
  { value: "ad-3", label: "עד 3" },
  { value: "4-23", label: "4 עד 23" },
  { value: "24", label: "24 או יותר" },
] as const;
export const NEIGHBOURS = [
  { value: "ken", label: "כן" },
  { value: "lo", label: "לא" },
  { value: "lo-yadua", label: "לא יודעים" },
] as const;
export const PERMIT = [
  { value: "lifnei-1980", label: "לפני 1980" },
  { value: "1980-1984", label: "1980 עד 1984" },
  { value: "acharei-1984", label: "אחרי 1984" },
  { value: "lo-yadua", label: "לא יודעים" },
] as const;

export const QUESTIONS = {
  ir: "באיזו עיר הבניין?",
  dirot: "כמה דירות יש בבניין?",
  shchenim: "יש לידכם עוד בניינים ישנים שיכולים להצטרף?",
  heter: "מתי ניתן היתר הבנייה?",
} as const;

export type CheckKey = keyof typeof QUESTIONS;
export type CheckAnswers = Record<CheckKey, string>;
export const CHECK_KEYS = Object.keys(QUESTIONS) as CheckKey[];

export type CheckResult = {
  id: "pinui" | "small" | "shaked" | "shaked-engineer" | "city-plan" | "unknown-year";
  /** The condition in words, for the table under the tool. */
  when: string;
  title: string;
  text: string;
  links: { href: string; label: string }[];
};

const pinui = { href: "/pinui-binui", label: "איך עובד פינוי בינוי, שלב אחרי שלב" };
const shaked = { href: "/chalufat-shaked", label: "חלופת שקד: התנאים לבניין אחד" };
const tracks = { href: "/hithadshut-ironit", label: "כל המסלולים של התחדשות עירונית" };

export const RESULTS: readonly CheckResult[] = [
  {
    id: "pinui",
    when: "24 דירות או יותר, או שיש בניינים ישנים ליד שיכולים להצטרף",
    title: "כדאי לבדוק פינוי בינוי",
    text: "יש מספיק דירות, או בניינים שיכולים להשלים ל-24. קודם מבררים אם הרחוב כבר נמצא בתוך מתחם רשום.",
    links: [pinui, { href: "/pinui-binui/chok-67", label: "כמה חתימות צריך" }],
  },
  {
    id: "small",
    when: "עד 3 דירות, בלי בניינים שיכולים להצטרף",
    title: "הבניין קטן מדי למסלולים האלה",
    text: "פינוי בינוי דורש 24 דירות במתחם, וחלופת שקד דורשת 4 דירות בבניין. אפשר לבדוק מכירה של הבניין, או תוספת של ממ״ד.",
    links: [
      { href: "/mechira/binyan-shalem", label: "מכירה של בניין שלם" },
      { href: "/memad", label: "ממ״ד: הפתרונות והמחירים" },
    ],
  },
  {
    id: "shaked",
    when: "4 עד 23 דירות, היתר מלפני 1980",
    title: "כדאי לבדוק חלופת שקד",
    text: "בניין אחד עם 4 דירות לפחות והיתר מלפני 1980 יכול להתאים. צריך גם יותר משני בעלי דירות, ותוכנית של הוועדה המקומית.",
    links: [shaked, tracks],
  },
  {
    id: "shaked-engineer",
    when: "4 עד 23 דירות, היתר מ-1980 עד 1984",
    title: "חלופת שקד, אחרי בדיקה של מהנדס",
    text: "להיתר מהשנים האלה צריך חוות דעת של מהנדס מבנים. בלעדיה הבקשה לא מתקדמת.",
    links: [shaked, tracks],
  },
  {
    id: "city-plan",
    when: "4 עד 23 דירות, היתר מאחרי 1984",
    title: "שואלים על תוכנית עירונית",
    text: "במחלקת ההנדסה בודקים אם העירייה הכינה תוכנית לרחוב. בודקים גם אם בניינים סמוכים יכולים להצטרף ולהגיע יחד ל-24 דירות.",
    links: [tracks, pinui],
  },
  {
    id: "unknown-year",
    when: "4 עד 23 דירות, ולא יודעים מתי ניתן ההיתר",
    title: "חסרה שנת ההיתר",
    text: "היא כתובה בתיק הבניין בעירייה. היתר מלפני 1980 מוביל לחלופת שקד. היתר מאוחר יותר מוביל לתוכנית עירונית או להצטרפות לבניינים סמוכים.",
    links: [shaked, tracks],
  },
];

const result = (id: CheckResult["id"]) => RESULTS.find((r) => r.id === id)!;

export function checkBuilding(a: Omit<CheckAnswers, "ir">): CheckResult {
  if (a.dirot === "24" || a.shchenim === "ken") return result("pinui");
  if (a.dirot === "ad-3") return result("small");
  if (a.heter === "lifnei-1980") return result("shaked");
  if (a.heter === "1980-1984") return result("shaked-engineer");
  if (a.heter === "acharei-1984") return result("city-plan");
  return result("unknown-year");
}

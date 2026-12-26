/** The scoring of the offer check on /pinui-binui/machshvon-temurot. The page explains every number here: change both together. */
export type RegionId = "merkaz-tzafuf" | "arei-livui" | "gush-dan-rachav" | "periferia-merkaz" | "periferia-rechoka";
export type Region = { id: RegionId; name: string; cities: string; min: number; max: number };

/** Market estimate for 2026, not official data. */
export const REGIONS: readonly Region[] = [
  { id: "merkaz-tzafuf", name: "מרכז הארץ צפוף", cities: "תל אביב, רמת גן, גבעתיים, גבעת שמואל", min: 20, max: 35 },
  { id: "arei-livui", name: "ערי לוויין מרכזיות", cities: "פתח תקווה, ראשון לציון, חולון, בת ים, רחובות, נס ציונה", min: 15, max: 25 },
  { id: "gush-dan-rachav", name: "גוש דן רחב", cities: "כפר סבא, רעננה, הרצליה, הוד השרון, רמת השרון", min: 18, max: 28 },
  { id: "periferia-merkaz", name: "ערים פריפריאליות-מרכזיות", cities: "נתניה, אשדוד, חדרה, מודיעין", min: 12, max: 22 },
  { id: "periferia-rechoka", name: "פריפריה רחוקה", cities: "באר שבע, קרית שמונה, אילת, אזורים אחרים", min: 8, max: 18 },
];

export type YesNo = "yes" | "no" | "unclear";
export type Age = "under-70" | "70-74" | "75+";
export type Offer = { region: RegionId; meters: number; parking: YesNo; storage: YesNo; age: Age; options?: YesNo; cash: number };
export type OfferResult = { score: number; level: 1 | 2 | 3 | 4; region: Region; good: string[]; ask: string[] };

export const LEVELS: Record<OfferResult["level"], { title: string; next: string }> = {
  1: { title: "ההצעה טובה ברוב הסעיפים", next: "עכשיו בודקים את מה שהמחשבון לא רואה: ערבויות, מועדים ופיצוי על איחור." },
  2: { title: "ההצעה סבירה, ויש בה סעיפים לבירור", next: "בקשו מהיזם תשובה בכתב על כל סעיף שמופיע ברשימה." },
  3: { title: "ההצעה מתחת למקובל בכמה סעיפים", next: "לפני שעונים ליזם, עברו על הרשימה עם עורך הדין והשמאי שלכם." },
  4: { title: "ההצעה נמוכה בהרבה מהמקובל", next: "לא חותמים בלי עורך דין ושמאי מטעם הדיירים." },
};

export function checkOffer(o: Offer): OfferResult {
  const region = REGIONS.find((r) => r.id === o.region)!;
  const good: string[] = [], ask: string[] = [];
  let score = 0;

  if (o.meters >= region.max) { score += 45; good.push("תוספת השטח בקצה העליון של הטווח באזור או מעליו"); }
  else if (o.meters >= region.min) { score += 35; good.push("תוספת השטח בתוך הטווח באזור"); }
  else if (o.meters >= region.min - 5) { score += 20; ask.push("תוספת השטח מעט מתחת לטווח באזור"); }
  else { score += 5; ask.push("תוספת השטח נמוכה בהרבה מהטווח באזור"); }

  if (o.parking === "yes") { score += 25; good.push("יש חניה תת-קרקעית בהצעה"); }
  else if (o.parking === "no") ask.push("אין חניה תת-קרקעית בהצעה");
  else { score += 10; ask.push("לא כתוב אם יש חניה תת-קרקעית"); }

  if (o.storage === "yes") { score += 20; good.push("יש מחסן בהצעה"); }
  else if (o.storage === "no") ask.push("אין מחסן בהצעה");
  else { score += 8; ask.push("לא כתוב אם יש מחסן"); }

  if (o.cash >= 100000) { score += 10; good.push("יש תשלום בכסף, מעל 100,000 ₪"); }
  else if (o.cash > 0) { score += 5; good.push("יש תשלום בכסף נוסף על הדירה"); }

  if (o.age !== "under-70") {
    if (o.options === "yes") good.push("החלופות לגיל כתובות בהסכם");
    else if (o.options === "no") {
      ask.push(o.age === "75+" ? "חסרה הבחירה שהחוק נותן מגיל 75: בית הורים, דירה אחרת או כסף לדירה" : "חסרה החלופה שהחוק מחייב להציע מגיל 70");
      score = Math.min(score, o.age === "75+" ? 40 : 60);
    } else {
      ask.push("לא ברור אם החלופות לגיל כתובות בהסכם");
      if (o.age === "75+") score = Math.max(0, score - 15);
    }
  }
  score = Math.min(100, score);
  return { score, level: score >= 75 ? 1 : score >= 55 ? 2 : score >= 35 ? 3 : 4, region, good, ask };
}

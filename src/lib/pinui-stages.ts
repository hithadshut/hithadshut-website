import type { TimelineStep } from "@/components/ProcessTimeline";

/**
 * The 11 stages of a pinui-binui project and how long each one takes. One
 * timeline for the whole site: /pinui-binui and the timeline guide render it.
 * Durations are market estimates, and some stages overlap.
 */
export type PinuiStage = TimelineStep & { time: string; text: string };

export const PINUI_STAGES: PinuiStage[] = [
  { title: "התארגנות", time: "3 עד 12 חודשים", text: "שניים עד ארבעה שכנים אוספים פרטים של בעלי הדירות ומזמנים אסיפה. לא חותמים על כלום בשלב הזה." },
  { title: "נציגות ועורך דין", time: "1 עד 3 חודשים", text: "כל בניין בוחר נציגים. עורך הדין מייצג רק את הדיירים. היזם משלם לו בסוף, אבל אתם בוחרים אותו." },
  { title: "שמאי מטעם הדיירים", time: "כחודשיים", text: "בודק כמה שווה הדירה היום ומה סביר לקבל. בלי שמאי אין דרך לדעת אם ההצעה טובה." },
  { title: "הצעות מיזמים", time: "3 עד 6 חודשים", text: "שלוש הצעות לפחות, על אותה טבלה: שטח, חניה, ערבויות, מועדים ופרויקטים שנמסרו." },
  { title: "הסכם וחתימות", time: "6 עד 18 חודשים", text: "ההסכם כולל מועדים לכל שלב, זכות ביטול, מפרט ומי משלם כל מס. עורך הדין מסביר אותו לכל בעל דירה." },
  { title: "תוכנית בוועדה", time: "18 עד 36 חודשים", text: "היזם מגיש תוכנית מפורטת. הציבור רשאי להתנגד. בסוף השלב ידוע כמה דירות מותר לבנות." },
  { title: "היתר בנייה", time: "12 עד 24 חודשים", text: "מתכננים את הבניינים לפרטים. זה הזמן לבחור קומה וכיוון, אם ההסכם נותן את הזכות הזאת." },
  { title: "ערבויות", time: "לפני הפינוי", text: "ערבות על שווי הדירה החדשה, ערבות לשכר הדירה וערבות למיסים. בלי המסמכים האלה לא מוסרים מפתח." },
  { title: "פינוי", time: "2 עד 4 חודשים", text: "עוברים לדירה שכורה. היזם משלם שכר דירה והובלה לפי ההסכם." },
  { title: "הריסה ובנייה", time: "24 עד 60 חודשים", text: "מפקח מטעם הדיירים בודק את העבודה. מתחם גדול נבנה בשלבים." },
  { title: "מסירה ורישום", time: "עד שנה אחרי הבנייה", text: "בודקים את הדירה עם מהנדס, רושמים ליקויים בפרוטוקול, ומוודאים שהדירה נרשמת על שמכם בטאבו." },
];

/** From the first meeting of the owners to the key. Market estimate. */
export const PINUI_TOTAL = "7 עד 12 שנים";

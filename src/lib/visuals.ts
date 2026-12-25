import { national, renewalCities, renewalCity } from "@/content/renewal-cities";
import { fmt } from "@/lib/urban-renewal";
import { homesBuildings } from "@/lib/window-grid";
import { totals } from "@/lib/urban-renewal-stats";

/**
 * Image files in /public/visuals, 1200x675, written by scripts/render-visuals.mjs
 * from the same data. After a data refresh run that script again.
 * `alt` states the information in the picture, `caption` is shown under it.
 */
export type Visual = { src: string; alt: string; caption: string };

export const VISUAL_WIDTH = 1200;
export const VISUAL_HEIGHT = 675;

const file = (name: string) => `/visuals/${name}.webp`;
const DATA = "הנתונים: משרד הבינוי והשיכון, data.gov.il.";

export const VISUALS = {
  home: {
    src: file("dirot-hayom-mul-tochnit"),
    alt: `דירות במתחמי פינוי בינוי בישראל: ${fmt(national.homes.today)} דירות היום מול ${fmt(national.homes.planned)} דירות לפי התוכניות`,
    caption: `כל חלון הוא כ-${fmt(homesBuildings(national.homes.today, national.homes.planned).per)} דירות. הדירות הקיימות בזהב, והדירות שנוספות בלבן. החישוב לפי ${national.homes.compounds} מתחמים שבהם רשומים שני המספרים. ${DATA}`,
  },
  ironit: {
    src: file("mitchamim-lefi-shalav"),
    alt: `${totals.compounds} מתחמי התחדשות עירונית בישראל לפי שלב, מתכנון ראשוני ועד מימוש, ל-${totals.approved} מהם תוכנית מאושרת`,
    caption: `כל חלון הוא כ-10 מתחמים. ${DATA}`,
  },
  mapa: {
    src: file("mapat-pinui-binui"),
    alt: "מפת מתחמי פינוי בינוי בישראל לפי עיר, גודל העיגול לפי מספר המתחמים",
    caption: `${totals.compounds} מתחמים ב-${totals.cities} יישובים. ככל שהצבע כהה יותר, חלק גדול יותר מהתוכניות אושר. ${DATA}`,
  },
  check: {
    src: file("eize-maslul-lefi-dirot"),
    alt: "איזה מסלול בודקים לפי מספר הדירות: עד 3 דירות מצטרפים לשכנים, 4 עד 23 חלופת שקד, 24 ומעלה פינוי בינוי",
    caption: "מספר הדירות הוא השאלה הראשונה. שנת ההיתר והבניינים הסמוכים יכולים לשנות את התשובה.",
  },
  pinui: {
    src: file("11-shlavim-pinui-binui"),
    alt: "11 השלבים של פינוי בינוי על ציר זמן, מההתארגנות ועד מסירת המפתח",
    caption: "11 השלבים לפי הסדר, עם הזמן של כל שלב לפי הערכת שוק. חלק מהשלבים חופפים, ולכן לא מחברים את הזמנים.",
  },
  temurot: {
    src: file("tosefet-shetach"),
    alt: "תוספת השטח המקובלת לדירה בפינוי בינוי: 15 עד 35 מ״ר, לפי הערכת שוק",
    caption: "כל ריבוע הוא מ״ר אחד. אלה מספרים מקובלים במרכז הארץ, לפי הערכת שוק, והחוק לא קובע תמורה.",
  },
  chok67: {
    src: file("40-mitoch-60"),
    alt: "מתחם של 60 דירות בשלושה בניינים: צריך בעלים של 40 דירות, ובכל בניין 12 מתוך 20",
    caption: "דוגמה פשוטה: שלושה בניינים של 20 דירות. בטבלה שמתחת הבניינים בגדלים שונים. נוסף לזה נדרשת יותר ממחצית הרכוש המשותף בכל בניין.",
  },
  sarvan: {
    src: file("7-matzavim-siruv-savir"),
    alt: "שבעה מצבים שבהם סירוב לחתום על פינוי בינוי לא נחשב בלתי סביר, ובהם עסקה לא כדאית, אין ערבויות ואין דיור חלופי",
    caption: "שבעת המצבים בקצרה. ההסבר המלא של כל אחד מופיע ברשימה שמתחת.",
  },
  yazam: {
    src: file("3-hatzaot-al-oto-daf"),
    alt: "דוגמה: שלוש הצעות של יזמים על אותו דף. ליזם ג׳ תוספת השטח הגדולה ביותר, 30 מ״ר, אבל אין ערבות על הדירה",
    caption: "חלון מלא הוא כן, חצי חלון הוא חלקי, וחלון ריק הוא לא. אותה דוגמה, בפירוט, בטבלה שמתחת. המספרים להמחשה.",
  },
  kshishim: {
    src: file("gil-70-gil-75"),
    alt: "זכויות בפינוי בינוי לפי גיל: מגיל 70 היזם מציע חלופה אחת נוספת לפחות, ומגיל 75 בעל הדירה בוחר בין בית הורים, דירה או כסף",
    caption: "הגיל נבדק ביום שנחתמה העסקה הראשונה בבניין, ורק אם גרתם בדירה שנתיים לפחות.",
  },
  mechiratDira: {
    src: file("vadaut-lefi-shalav"),
    alt: "מכירת דירה לפני פינוי בינוי: הוודאות עולה כשיש יזם שנבחר, עולה שוב כשהתוכנית מאושרת, ועולה עוד כשיש היתר בנייה",
    caption: "ככל שהפרויקט מתקדם הוודאות עולה, וזה יכול להשפיע על המחיר. ההמתנה לוקחת שנים.",
  },
  shaked: {
    src: file("chalufat-shaked-400"),
    alt: "חלופת שקד: בהריסה ובנייה מחדש השטח הכולל מעל הקרקע יכול להגיע עד 400% מהשטח הקיים, פי ארבעה",
    caption: "400% הם התקרה בחוק. התוכנית של הוועדה המקומית יכולה לתת פחות.",
  },
  memad: {
    src: file("5-chalakim-shel-mamad"),
    alt: "חמשת החלקים של ממ״ד: קירות בטון מזוין, חלון הדף, דלת הדף, מערכת סינון ושטח פנימי של 9 מ״ר לפחות",
    caption: "תוכנית של ממ״ד מלמעלה. תרשים להמחשה, לא תוכנית לביצוע.",
  },
} satisfies Record<string, Visual>;

/** Picture of a city page: its compounds by stage. */
export function cityVisual(slug: string): Visual {
  const c = renewalCity(slug);
  if (!c) throw new Error(`visuals: no city page for ${slug}`);
  return {
    src: file(`pinui-binui-${slug}`),
    alt: `פינוי בינוי ב${c.name}: ${c.f.n} מתחמים לפי שלב, מתכנון ראשוני ועד מימוש`,
    caption: `כל חלון הוא מתחם אחד ב${c.name}. חלון זהב הוא מתחם שהתוכנית שלו אושרה. ${DATA}`,
  };
}

export const visualCities = renewalCities.map((c) => c.slug);

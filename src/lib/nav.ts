/** Main navigation, urban renewal first. The header and the footer read it. */
export type NavItem = { href: string; label: string };
export type NavGroup = { label: string } & (
  | { items: readonly NavItem[]; href?: undefined }
  | { href: string; items?: undefined }
);

export const URBAN_LINKS: readonly NavItem[] = [
  { href: "/pinui-binui", label: "פינוי בינוי: המדריך המלא" },
  { href: "/pinui-binui/temurot", label: "מה מקבלים: תמורות" },
  { href: "/pinui-binui/machshvon-temurot", label: "מחשבון תמורות" },
  { href: "/pinui-binui/yazam", label: "איך בוחרים יזם" },
  { href: "/pinui-binui/sarvan", label: "דייר סרבן" },
  { href: "/pinui-binui/chok-67", label: "חוק 67%: הרוב הדרוש" },
  { href: "/pinui-binui/kshishim", label: "זכויות מגיל 70" },
  { href: "/pinui-binui/eravut", label: "ערבויות" },
];

export const RENEWAL_LINKS: readonly NavItem[] = [
  { href: "/hithadshut-ironit", label: "התחדשות עירונית: המסלולים" },
  { href: "/hithadshut-ironit/bdikat-binyan", label: "בדיקת הבניין: 4 שאלות" },
  { href: "/hithadshut-ironit/mapa", label: "מפת המתחמים" },
  { href: "/hithadshut-ironit/mapa#tavla", label: "פינוי בינוי לפי עיר" },
  { href: "/chalufat-shaked", label: "חלופת שקד" },
  { href: "/tama-38", label: "אחרי תמ״א 38" },
  { href: "/yazamim", label: "ליזמים ולקבלנים" },
];

export const SELL_LINKS: readonly NavItem[] = [
  { href: "/pinui-binui/mechirat-dira", label: "דירה לפני פינוי בינוי" },
  { href: "/mechira/binyan-shalem", label: "בניין שלם" },
  { href: "/mechira/karka-im-heter", label: "קרקע עם היתר" },
  { href: "/mechira/nachla", label: "נחלה" },
  { href: "/mechira/yerusha", label: "נכס בירושה" },
  { href: "/mechira", label: "כל אפשרויות המכירה" },
];

export const MAMAD_LINKS: readonly NavItem[] = [
  { href: "/memad", label: "ממ״ד: סוגים, מחירים ואישורים" },
  { href: "/guides/mamad-cost", label: "מחיר ממ״ד" },
  { href: "/services/building-mamad", label: "בניית ממ״ד" },
  { href: "/services/room-reinforcement", label: "שיפור מיגון" },
  { href: "/services/prefab-mamad", label: "ממ״ד יביל" },
  { href: "/guides/home-front-command-approval", label: "אישור פיקוד העורף" },
  { href: "/areas", label: "ממ״ד לפי עיר" },
];

export const GUIDE_LINKS: readonly NavItem[] = [
  { href: "/madrichim", label: "כל המדריכים" },
  { href: "/madrichim/10-shealot-le-yazam", label: "10 שאלות ליזם" },
  { href: "/madrichim/heskem-pinui-binui-shel-2-amudim", label: "ההסכם בשני עמודים" },
  { href: "/madrichim/luach-zmanim-pinui-binui-2026", label: "לוח זמנים" },
  { href: "/hashvaa", label: "השוואות" },
];

export const NAV: readonly NavGroup[] = [
  { label: "פינוי בינוי", items: URBAN_LINKS },
  { label: "התחדשות עירונית", items: RENEWAL_LINKS },
  { label: "מכירת נכס", items: SELL_LINKS },
  { label: "ממ״ד", items: MAMAD_LINKS },
  { label: "מדריכים", items: GUIDE_LINKS },
  { label: "אודות", href: "/about" },
  { label: "צור קשר", href: "/contact" },
];

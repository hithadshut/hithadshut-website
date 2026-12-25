/**
 * Official and press sources cited on the urban-renewal pages, one entry per
 * source so a moved URL is fixed once. All opened and read on 2026-12-25.
 */
const CHECKED = "נבדק 25.12.2026";

export const SOURCES = {
  pinuiLaw: {
    name: "חוק פינוי ובינוי (עידוד מיזמי פינוי ובינוי), כל-זכות",
    href: "https://www.kolzchut.org.il/he/%D7%97%D7%95%D7%A7_%D7%A4%D7%99%D7%A0%D7%95%D7%99_%D7%95%D7%91%D7%99%D7%A0%D7%95%D7%99_(%D7%A2%D7%99%D7%93%D7%95%D7%93_%D7%9E%D7%99%D7%96%D7%9E%D7%99_%D7%A4%D7%99%D7%A0%D7%95%D7%99_%D7%95%D7%91%D7%99%D7%A0%D7%95%D7%99)",
    date: CHECKED,
  },
  pinuiLawText: {
    name: "נוסח חוק פינוי ובינוי, סעיפים 1 ו-2, ויקיטקסט",
    href: "https://he.wikisource.org/wiki/%D7%97%D7%95%D7%A7_%D7%A4%D7%99%D7%A0%D7%95%D7%99_%D7%95%D7%91%D7%99%D7%A0%D7%95%D7%99_(%D7%A4%D7%99%D7%A6%D7%95%D7%99%D7%99%D7%9D)",
    date: CHECKED,
  },
  pinuiKolzchut: {
    name: "פינוי-בינוי, כל-זכות",
    href: "https://www.kolzchut.org.il/he/%D7%A4%D7%99%D7%A0%D7%95%D7%99-%D7%91%D7%99%D7%A0%D7%95%D7%99",
    date: CHECKED,
  },
  renewalGuide: {
    name: "מדריך לתהליך התחדשות עירונית, כל-זכות",
    href: "https://www.kolzchut.org.il/he/%D7%9E%D7%93%D7%A8%D7%99%D7%9A_%D7%9C%D7%AA%D7%94%D7%9C%D7%99%D7%9A_%D7%94%D7%AA%D7%97%D7%93%D7%A9%D7%95%D7%AA_%D7%A2%D7%99%D7%A8%D7%95%D7%A0%D7%99%D7%AA",
    date: CHECKED,
  },
  strengtheningLaw: {
    name: "חוק המקרקעין (חיזוק בתים משותפים מפני רעידות אדמה), סעיפים 5 ו-5א, ויקיטקסט",
    href: "https://he.wikisource.org/wiki/%D7%97%D7%95%D7%A7_%D7%94%D7%9E%D7%A7%D7%A8%D7%A7%D7%A2%D7%99%D7%9F_(%D7%97%D7%99%D7%96%D7%95%D7%A7_%D7%91%D7%AA%D7%99%D7%9D_%D7%9E%D7%A9%D7%95%D7%AA%D7%A4%D7%99%D7%9D_%D7%9E%D7%A4%D7%A0%D7%99_%D7%A8%D7%A2%D7%99%D7%93%D7%95%D7%AA_%D7%90%D7%93%D7%9E%D7%94)",
    date: CHECKED,
  },
  amendment139: {
    name: "דברי הסבר לתיקון 139, מינהל התכנון",
    href: "https://www.gov.il/BlobFolder/legalinfo/tama38_amendment139/he/explanatory_notes_amendment_139-TMA38.pdf",
    date: CHECKED,
  },
  tamaExpiry: {
    name: "תמ״א 38: מה קרה לתוכנית, מרכז הנדל״ן",
    href: "https://www.nadlancenter.co.il/article/489",
    date: "עודכן 13.12.2026",
  },
  tamaKolzchut: {
    name: "תמ״א 38, כל-זכות",
    href: "https://www.kolzchut.org.il/he/%D7%AA%D7%9E%22%D7%90_38",
    date: "עודכן 8.11.2026",
  },
  refuserGlobes: {
    name: "גלובס, על הרוב הנדרש מול דייר סרבן",
    href: "https://www.globes.co.il/news/article.aspx?did=1001488864",
    date: CHECKED,
  },
  mamadExemption: {
    name: "הוספת מרחב מוגן, מינהל התכנון",
    href: "https://www.gov.il/he/pages/adding_protected_space?chapterIndex=3",
    date: CHECKED,
  },
} as const;

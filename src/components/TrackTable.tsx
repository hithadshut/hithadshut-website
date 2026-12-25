import ComparisonTable from "@/components/ComparisonTable";
import TextLink from "@/components/TextLink";

const columns = [
  { key: "fits", header: "למי זה מתאים" },
  { key: "majority", header: "רוב לתביעה נגד דייר סרבן" },
  { key: "approves", header: "מי מאשר" },
  { key: "today", header: "המצב היום" },
];

/**
 * The renewal tracks side by side. One source for the homepage and
 * /hithadshut-ironit, so the majorities can never differ between pages.
 */
export default function TrackTable({ caption }: { caption?: string }) {
  return (
    <ComparisonTable
      caption={caption}
      columns={columns}
      rows={[
        {
          label: "פינוי בינוי",
          cells: {
            fits: "מתחם של 24 דירות קיימות לפחות, בדרך כלל כמה בניינים.",
            majority:
              "בעלים של שני שלישים מהדירות במתחם, של 60% מהדירות בכל בניין, ויותר ממחצית הרכוש המשותף בכל בניין.",
            approves: "ועדה מקומית או מחוזית, לפי התוכנית.",
            today: <>פעיל. <TextLink href="/pinui-binui">איך זה עובד</TextLink></>,
          },
        },
        {
          label: "חלופת שקד",
          cells: {
            fits: "בניין בודד, עם 4 דירות לפחות ויותר משני בעלים.",
            majority: "בעלים של שני שלישים מהדירות ושני שלישים מהרכוש המשותף, בהריסה ובנייה מחדש.",
            approves: "הוועדה המקומית.",
            today: <>פעיל. <TextLink href="/chalufat-shaked">התנאים המלאים</TextLink></>,
          },
        },
        {
          label: "תוכנית של הרשות המקומית",
          cells: {
            fits: "בניינים ברחוב או בשכונה שהעירייה הכינה להם תוכנית.",
            majority: "תלוי אם הפרויקט הוא פינוי בינוי או הריסה של בניין בודד.",
            approves: "הוועדה המקומית.",
            today: "תלוי ברשות. שואלים במחלקת ההנדסה.",
          },
        },
        {
          label: "תמ״א 38",
          cells: {
            fits: "בניין בודד שהיה צריך חיזוק מפני רעידות אדמה.",
            majority: "שני שלישים, לפרויקטים שממשיכים לפי הוראות המעבר.",
            approves: "מי שכבר קיבל היתר ממשיך מול הוועדה המקומית.",
            today: <>פקעה. <TextLink href="/tama-38">מה קורה לבניין בלי היתר</TextLink></>,
          },
        },
      ]}
    />
  );
}

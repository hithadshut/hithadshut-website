import Link from "next/link";
import { SPOT_VIEW, spots, type SpotName } from "@/lib/street-scene";

const CARDS = [
  {
    href: "/pinui-binui",
    spot: "old",
    title: "יש לי דירה בבניין ישן",
    text: "איך עובד פינוי בינוי, כמה שכנים צריכים להסכים, ומה בודקים לפני שחותמים ליזם.",
    action: "המסלול לבעלי דירות",
  },
  {
    href: "/pinui-binui/mechirat-dira",
    spot: "sale",
    title: "אני רוצה למכור דירה במתחם",
    text: "מה מעלה את מחיר הדירה ומה מוריד אותו, לפי השלב שבו הפרויקט נמצא.",
    action: "מכירת דירה במתחם",
  },
  {
    href: "/mechira",
    spot: "land",
    title: "בבעלותי בניין או קרקע",
    text: "מכירה של בניין שלם, נחלה או קרקע עם היתר. אנחנו קונים או מתווכים, ואומרים מראש מה מהשניים.",
    action: "מכירת נכס",
  },
  {
    href: "/yazamim",
    spot: "crane",
    title: "אני יזם או קבלן",
    text: "אילו בניינים ומתחמים אנחנו מביאים, מה אנחנו מבקשים לראות, ואיך נקבעת העמלה.",
    action: "עבודה עם יזמים",
  },
] satisfies { href: string; spot: SpotName; title: string; text: string; action: string }[];

/** Four ways in, one per audience. */
export default function AudienceCards() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {CARDS.map((c) => (
        <li key={c.href}>
          <Link
            href={c.href}
            className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)]"
          >
            <svg viewBox={SPOT_VIEW} width="300" height="214" aria-hidden className="block h-auto w-full bg-[#DCE9F2]" dangerouslySetInnerHTML={{ __html: spots[c.spot]() }} />
            <div className="flex flex-1 flex-col p-5">
            <h3 className="text-xl font-black leading-snug text-[var(--color-primary)]">{c.title}</h3>
            <p className="mt-2 flex-1 text-base leading-7 text-[var(--color-ink)]">{c.text}</p>
            <span className="mt-4 text-base font-bold text-[var(--color-accent-text)] underline-offset-4 group-hover:underline">
              {c.action}
            </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

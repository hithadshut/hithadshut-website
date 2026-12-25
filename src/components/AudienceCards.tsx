import Link from "next/link";

const CARDS = [
  {
    href: "/pinui-binui",
    title: "יש לי דירה בבניין ישן",
    text: "איך עובד פינוי בינוי, כמה שכנים צריכים להסכים, ומה בודקים לפני שחותמים ליזם.",
    action: "המסלול לבעלי דירות",
  },
  {
    href: "/pinui-binui/mechirat-dira",
    title: "אני רוצה למכור דירה במתחם",
    text: "מה מעלה את מחיר הדירה ומה מוריד אותו, לפי השלב שבו הפרויקט נמצא.",
    action: "מכירת דירה במתחם",
  },
  {
    href: "/mechira",
    title: "בבעלותי בניין או קרקע",
    text: "מכירה של בניין שלם, נחלה או קרקע עם היתר. אנחנו קונים או מתווכים, ואומרים מראש מה מהשניים.",
    action: "מכירת נכס",
  },
  {
    href: "/yazamim",
    title: "אני יזם או קבלן",
    text: "אילו בניינים ומתחמים אנחנו מביאים, מה אנחנו מבקשים לראות, ואיך נקבעת העמלה.",
    action: "עבודה עם יזמים",
  },
] as const;

/** Four ways in, one per audience. */
export default function AudienceCards() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {CARDS.map((c) => (
        <li key={c.href}>
          <Link
            href={c.href}
            className="group flex h-full flex-col rounded-2xl border border-[var(--color-border)] border-t-4 border-t-[var(--color-accent)] bg-white p-5 shadow-[var(--shadow-card)] hover:border-[var(--color-accent)] hover:shadow-[var(--shadow-card-hover)] md:p-6"
          >
            <h3 className="text-xl font-black leading-snug text-[var(--color-primary)]">{c.title}</h3>
            <p className="mt-2 flex-1 text-base leading-7 text-[var(--color-ink)]">{c.text}</p>
            <span className="mt-4 text-base font-bold text-[var(--color-accent-text)] underline-offset-4 group-hover:underline">
              {c.action} ←
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

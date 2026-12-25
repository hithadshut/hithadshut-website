import Link from "next/link";
import Logo from "./Logo";
import { getArea } from "@/content/areas";
import { DISCLOSURE_HREF } from "./RevenueNote";
import { GUIDE_LINKS, MAMAD_LINKS, RENEWAL_LINKS, SELL_LINKS, URBAN_LINKS, type NavItem } from "@/lib/nav";
import { compares, constructionServices, guides, site } from "@/lib/site";

const AREA_SLUGS = [
  "tel-aviv",
  "jerusalem",
  "haifa",
  "rishon-lezion",
  "petah-tikva",
  "ramat-gan",
  "herzliya",
  "raanana",
  "netanya",
  "beer-sheva",
];

const areaLinks: NavItem[] = AREA_SLUGS.flatMap((slug) => {
  const a = getArea(slug);
  return a ? [{ href: `/areas/${slug}`, label: a.name }] : [];
});

const known = new Set(MAMAD_LINKS.map((l) => l.href));
const mamadMore: NavItem[] = guides
  .map((g) => ({ href: `/guides/${g.slug}`, label: g.short }))
  .filter((l) => !known.has(l.href));

const compareLinks: NavItem[] = compares.map((c) => ({
  href: `/compare/${c.slug}`,
  label: c.short.replaceAll(" vs ", " מול "),
}));

const company: NavItem[] = [
  { href: "/about", label: "אודות" },
  { href: DISCLOSURE_HREF, label: "איך אנחנו מרוויחים" },
  { href: "/contact", label: "צור קשר" },
  { href: "/projects", label: "עבודות בנייה" },
  { href: "/accessibility", label: "הצהרת נגישות" },
  { href: "/privacy", label: "מדיניות פרטיות" },
  { href: "/terms", label: "תנאי שימוש" },
];

function Column({ title, links }: { title: string; links: readonly NavItem[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-2 text-base font-extrabold text-[var(--color-accent)]">{title}</h2>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="block py-1.5 text-base text-white/85 underline-offset-4 hover:text-white hover:underline">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="no-print bg-[var(--color-primary)] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/15 pb-10 md:grid-cols-2">
          <div>
            <Logo variant="light" size="md" />
            <p className="mt-5 max-w-md text-base leading-7 text-white/85">{site.shortDescription}</p>
          </div>
          <address className="space-y-1 text-base not-italic text-white/85">
            <a href={`tel:${site.phoneDial}`} className="flex min-h-12 items-center text-2xl font-black text-white hover:underline">
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex min-h-12 items-center hover:underline">
              {site.email}
            </a>
            <p>{site.hours}</p>
            <p>אזור שירות: {site.serviceArea}</p>
          </address>
        </div>

        <div className="grid gap-x-8 gap-y-10 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <Column title="פינוי בינוי" links={URBAN_LINKS} />
          <Column title="התחדשות עירונית" links={RENEWAL_LINKS} />
          <div className="space-y-8">
            <Column title="מכירת נכס" links={SELL_LINKS} />
            <Column title="מדריכים" links={GUIDE_LINKS} />
          </div>
          <Column title="החברה" links={company} />
        </div>

        <div className="grid gap-x-8 gap-y-10 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <Column title="ממ״ד" links={MAMAD_LINKS} />
          <Column title="עוד על ממ״ד" links={mamadMore} />
          <div className="space-y-8">
            <Column title="השוואות מיגון" links={compareLinks} />
            <Column
              title="בנייה ושיפוצים"
              links={constructionServices.map((s) => ({ href: `/services/${s.slug}`, label: s.shortTitle }))}
            />
          </div>
          <Column title="ממ״ד לפי עיר" links={areaLinks} />
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto max-w-7xl space-y-1 px-4 py-6 text-sm leading-6 text-white/75 sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} התחדשות בינוי ויזמות. כל הזכויות שמורות.</p>
          <p>
            מידע זה אינו מהווה ייעוץ משפטי, פיננסי או הנדסי. מומלץ להתייעץ עם בעלי המקצוע הרלוונטיים
            לפני קבלת החלטות.
          </p>
        </div>
      </div>
    </footer>
  );
}

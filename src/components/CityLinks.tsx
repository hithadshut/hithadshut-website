import Link from "next/link";
import { renewalCities, renewalCity } from "@/content/renewal-cities";

const list = renewalCities.map((c) => {
  const { f } = renewalCity(c.slug)!;
  return { slug: c.slug, name: c.name, n: f.n, ok: f.ok };
});

/** The city pages with their compound count, most compounds first. */
export default function CityLinks() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {[...list].sort((a, b) => b.n - a.n).map((c) => (
        <li key={c.slug}>
          <Link
            href={`/pinui-binui/${c.slug}`}
            className="flex min-h-14 items-center justify-between gap-4 rounded-xl border border-[var(--color-border)] bg-white px-5 py-3 hover:border-[var(--color-accent-dark)] hover:shadow-[var(--shadow-card)]"
          >
            <span className="whitespace-nowrap text-lg font-extrabold text-[var(--color-primary)]">{c.name}</span>
            <span className="text-base text-[var(--color-ink)]">
              <strong className="tabular-nums">{c.n}</strong> מתחמים, {c.ok} מאושרים
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

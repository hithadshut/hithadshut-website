"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { track } from "@/lib/analytics";
import {
  LEAD_TOPIC_EVENT,
  STATUS_LABEL,
  fmt,
  siteCityName,
  type Compound,
  type LeadTopic,
  type UrbanRenewalData,
} from "@/lib/urban-renewal";

const PAGE = 20;
const cell = "text-base leading-7";

function units(n: number | null) {
  return n === null ? "לא נרשם" : fmt(n);
}

/** Finds the compounds of one city. The full list loads only when a city is chosen. */
export default function CompoundFinder({
  cities,
  cityPages = {},
}: {
  cities: string[];
  /** Dataset city name to the path of its own page, for cities that have one. */
  cityPages?: Record<string, string>;
}) {
  const [city, setCity] = useState("");
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(PAGE);
  const [all, setAll] = useState<Compound[] | null>(null);
  const [failed, setFailed] = useState(false);
  const statusRef = useRef<HTMLParagraphElement>(null);

  async function choose(next: string) {
    setCity(next);
    setQuery("");
    setShown(PAGE);
    if (all || !next) return;
    setFailed(false);
    try {
      const mod = await import("@/data/urban-renewal.json");
      setAll((mod.default as UrbanRenewalData).compounds);
    } catch {
      setFailed(true);
    }
  }

  // The homepage picker sends ?ir=<city>.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("ir");
    if (!wanted || !cities.includes(wanted)) return;
    const t = window.setTimeout(() => {
      void choose(wanted);
      statusRef.current?.closest("section")?.scrollIntoView();
    }, 0);
    return () => window.clearTimeout(t);
    // Once, on arrival.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const inCity = all && city ? all.filter((c) => c.city === city) : [];
  const q = query.trim();
  const found = q ? inCity.filter((c) => c.name.includes(q) || c.plan?.includes(q)) : inCity;

  function ask(c: Compound) {
    const detail: LeadTopic = { city: c.city, topic: `מתחם ${c.name}, ${c.city}` };
    track("compound_ask", { city: c.city });
    window.dispatchEvent(new CustomEvent<LeadTopic>(LEAD_TOPIC_EVENT, { detail }));
  }

  return (
    <div>
      <div className="grid max-w-3xl gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="finder-city" className="mb-2 block text-base font-bold text-[var(--color-primary)]">
            עיר
          </label>
          <select
            id="finder-city"
            value={city}
            onChange={(e) => void choose(e.target.value)}
            className="h-14 w-full rounded-xl border-2 border-[var(--color-muted-2)] bg-white px-4 text-lg"
          >
            <option value="">בחרו עיר</option>
            {cities.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        {inCity.length > 8 && (
          <div>
            <label htmlFor="finder-name" className="mb-2 block text-base font-bold text-[var(--color-primary)]">
              רחוב או שם מתחם
            </label>
            <input
              id="finder-name"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShown(PAGE);
              }}
              className="h-14 w-full rounded-xl border-2 border-[var(--color-muted-2)] bg-white px-4 text-lg"
            />
          </div>
        )}
      </div>

      <p ref={statusRef} role="status" className="mt-5 text-lg font-bold text-[var(--color-primary)]">
        {failed && "הרשימה לא נטענה. נסו שוב, או התקשרו ונבדוק בשבילכם."}
        {!failed && city && !all && "טוען את הרשימה."}
        {!failed && city && all && `${city}: ${found.length === 1 ? "מתחם אחד" : `${fmt(found.length)} מתחמים`}`}
      </p>

      {cityPages[city] && (
        <p className="mt-2 text-base leading-7">
          <Link href={cityPages[city]} className="inline-flex min-h-12 items-center font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]">
            לעמוד המלא: פינוי בינוי ב{siteCityName(city)}
          </Link>
        </p>
      )}

      {found.length > 0 && (
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {found.slice(0, shown).map((c) => (
            <li
              key={c.id}
              className="flex flex-col rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-card)]"
            >
              <h3 className="text-xl font-black leading-snug text-[var(--color-primary)]">{c.name}</h3>
              <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
                <div className="col-span-2">
                  <dt className="text-sm text-[var(--color-muted)]">שלב</dt>
                  <dd className={`${cell} font-bold`}>{STATUS_LABEL[c.status]}</dd>
                </div>
                <div>
                  <dt className="text-sm text-[var(--color-muted)]">דירות היום</dt>
                  <dd className={cell}>{units(c.units)}</dd>
                </div>
                <div>
                  <dt className="text-sm text-[var(--color-muted)]">תוספת דירות</dt>
                  <dd className={cell}>{c.conflict ? "הנתון במאגר סותר" : units(c.added)}</dd>
                </div>
                {c.declared && (
                  <div>
                    <dt className="text-sm text-[var(--color-muted)]">תאריך הכרזה</dt>
                    <dd className={cell}>{c.declared}</dd>
                  </div>
                )}
                {c.plan && (
                  <div>
                    <dt className="text-sm text-[var(--color-muted)]">מספר תוכנית</dt>
                    <dd className={cell} dir="auto">{c.plan}</dd>
                  </div>
                )}
              </dl>
              <div className="mt-3 flex flex-wrap gap-x-6">
                <a href={c.mapUrl} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center font-bold text-[var(--color-primary)] underline underline-offset-4">
                  המתחם במפה הממשלתית
                </a>
                {c.planUrl && (
                  <a href={c.planUrl} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center font-bold text-[var(--color-primary)] underline underline-offset-4">
                    מסמכי התוכנית
                  </a>
                )}
              </div>
              <a
                href="#lead"
                onClick={() => ask(c)}
                className="mt-3 inline-flex min-h-12 items-center justify-center rounded-xl bg-[var(--color-accent)] px-5 py-2 text-center font-bold text-[var(--color-primary)] hover:bg-[var(--color-accent-light)]"
              >
                יש לכם דירה במתחם? דברו איתנו
              </a>
            </li>
          ))}
        </ul>
      )}

      {found.length > shown && (
        <button
          type="button"
          onClick={() => setShown((n) => n + PAGE)}
          className="mt-6 min-h-12 rounded-xl border-2 border-[var(--color-primary)] px-6 font-bold text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
        >
          הציגו עוד {Math.min(PAGE, found.length - shown)} מתחמים
        </button>
      )}
    </div>
  );
}

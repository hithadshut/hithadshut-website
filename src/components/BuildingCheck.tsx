"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { ChoiceField, CityField } from "@/components/BuildingCheckFields";
import { track } from "@/lib/analytics";
import {
  CHECK_KEYS, CHECK_PATH, NEIGHBOURS, OTHER_CITY, PERMIT, QUESTIONS, UNITS, checkBuilding,
  type CheckAnswers, type CheckKey, type CheckResult,
} from "@/lib/building-check";
import { LEAD_TOPIC_EVENT, siteCityName, type LeadTopic } from "@/lib/urban-renewal";

export type CheckCity = { city: string; compounds: number; approved: number; path?: string };

const VALID: Record<Exclude<CheckKey, "ir">, readonly { value: string }[]> = { dirot: UNITS, shchenim: NEIGHBOURS, heter: PERMIT };

function read(form: HTMLFormElement): CheckAnswers {
  const fd = new FormData(form);
  return Object.fromEntries(CHECK_KEYS.map((k) => [k, String(fd.get(k) ?? "")])) as CheckAnswers;
}

function cityLine(c: CheckCity) {
  const name = siteCityName(c.city);
  if (c.compounds === 1) return `ב${name} רשום מתחם אחד, ${c.approved ? "ויש לו תוכנית מאושרת" : "ועדיין אין לו תוכנית מאושרת"}.`;
  if (c.approved === 0) return `ב${name} רשומים ${c.compounds} מתחמים, ועדיין אין לאף אחד מהם תוכנית מאושרת.`;
  return `ב${name} רשומים ${c.compounds} מתחמים, ${c.approved === 1 ? "לאחד" : `ל-${c.approved}`} מהם תוכנית מאושרת.`;
}

/**
 * Four questions and an answer on the spot, before any contact details. Reads
 * `ir`, `dirot`, `shchenim` and `heter` from the address on arrival.
 * `children` is the revenue note, rendered on the server.
 */
export default function BuildingCheck({ cities, children }: { cities: CheckCity[]; children: ReactNode }) {
  const formRef = useRef<HTMLFormElement>(null);
  const answerRef = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  const [missing, setMissing] = useState<CheckKey[]>([]);
  const [answer, setAnswer] = useState<{ result: CheckResult; city: string } | null>(null);

  function show(a: CheckAnswers) {
    const result = checkBuilding(a);
    const city = a.ir === OTHER_CITY ? "" : siteCityName(a.ir);
    setMissing([]);
    setAnswer({ result, city: a.ir });
    track("building_check_result", { result: result.id, city: city || "other" });
    const detail: LeadTopic = { city, topic: `בדיקת בניין${city ? ` ב${city}` : ""}: ${result.title}` };
    window.dispatchEvent(new CustomEvent<LeadTopic>(LEAD_TOPIC_EVENT, { detail }));
    window.setTimeout(() => answerRef.current?.focus(), 50);
  }

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const q = new URLSearchParams(window.location.search);
    let filled = false;
    const ir = q.get("ir");
    if (ir && (ir === OTHER_CITY || cities.some((c) => c.city === ir))) {
      (form.elements.namedItem("ir") as HTMLSelectElement).value = ir;
      filled = true;
    }
    for (const [name, options] of Object.entries(VALID)) {
      const v = q.get(name);
      if (!v || !options.some((o) => o.value === v)) continue;
      form.querySelector<HTMLInputElement>(`input[name="${name}"][value="${v}"]`)!.checked = true;
      filled = true;
    }
    if (!filled) return;
    // After the form at the bottom of the page is ready to receive the topic.
    const t = window.setTimeout(() => {
      const a = read(form);
      if (CHECK_KEYS.every((k) => a[k])) return show(a);
      form.scrollIntoView();
      const next = CHECK_KEYS.find((k) => !a[k])!;
      form.querySelector<HTMLElement>(`[name="${next}"]`)?.focus({ preventScroll: true });
    }, 0);
    return () => window.clearTimeout(t);
    // Once, on arrival.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onChange(e: FormEvent<HTMLFormElement>) {
    if (!started.current) {
      started.current = true;
      track("building_check_start");
    }
    const a = read(e.currentTarget);
    setMissing((m) => m.filter((k) => !a[k]));
    if (!answer) return;
    // An old answer must not stay next to new choices, or travel with the lead.
    setAnswer(null);
    window.dispatchEvent(new CustomEvent<LeadTopic | null>(LEAD_TOPIC_EVENT, { detail: null }));
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const a = read(e.currentTarget);
    const empty = CHECK_KEYS.filter((k) => !a[k]);
    if (empty.length) {
      setMissing(empty);
      e.currentTarget.querySelector<HTMLElement>(`[name="${empty[0]}"]`)?.focus();
      return;
    }
    window.history.replaceState(null, "", `${CHECK_PATH}?${new URLSearchParams(a)}`);
    show(a);
  }

  const place = answer && cities.find((c) => c.city === answer.city);
  const link = "inline-flex min-h-12 items-center font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]";

  return (
    <div className="max-w-3xl">
      <form
        ref={formRef}
        action={CHECK_PATH}
        method="get"
        noValidate
        onChange={onChange}
        onSubmit={onSubmit}
        className="scroll-mt-24 space-y-7 rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-card)] md:p-8"
      >
        <CityField id="check-city" cities={cities.map((c) => c.city)} errorId={missing.includes("ir") ? "check-missing" : undefined} />
        <ChoiceField name="dirot" errorId={missing.includes("dirot") ? "check-missing" : undefined} />
        <ChoiceField name="shchenim" options={NEIGHBOURS} errorId={missing.includes("shchenim") ? "check-missing" : undefined} />
        <ChoiceField name="heter" options={PERMIT} columns="grid-cols-2 sm:grid-cols-4" errorId={missing.includes("heter") ? "check-missing" : undefined} />
        {missing.length > 0 && (
          <p id="check-missing" role="alert" className="rounded-xl border-2 border-red-700 bg-red-50 px-4 py-3 text-base font-bold text-red-800">
            {missing.length === 1 ? "חסרה תשובה לשאלה: " : "חסרות תשובות לשאלות: "}
            {missing.map((k) => QUESTIONS[k]).join(" ")}
          </p>
        )}
        <button type="submit" className="min-h-14 w-full rounded-xl bg-[var(--color-accent)] px-7 text-lg font-extrabold text-[var(--color-primary)] hover:bg-[var(--color-accent-light)] sm:w-auto">
          לתשובה
        </button>
      </form>

      {answer && (
        <div data-check-result={answer.result.id} className="mt-6 rounded-2xl border-2 border-[var(--color-primary)] bg-white p-5 text-base leading-8 text-[var(--color-ink)] md:p-8 md:text-lg">
          <p className="text-base font-bold text-[var(--color-accent-text)]">התשובה לפי מה שסימנתם</p>
          <h3 ref={answerRef} tabIndex={-1} className="mt-1 scroll-mt-28 text-2xl font-black text-[var(--color-primary)] outline-none md:text-3xl">
            {answer.result.title}
          </h3>
          <p className="mt-3">{answer.result.text}</p>
          <p className="mt-4 rounded-xl bg-[var(--color-soft-2)] px-4 py-3">
            {place ? cityLine(place) : "העיר שלכם לא מופיעה ברשימת המתחמים הממשלתית."}{" "}
            <Link href={place?.path ?? (place ? `/hithadshut-ironit/mapa?ir=${encodeURIComponent(place.city)}` : "/hithadshut-ironit/mapa")} className={link}>
              {place ? "לרשימת המתחמים" : "למפה הארצית"}
            </Link>
          </p>
          <ul className="mt-3">
            {answer.result.links.map((l) => (
              <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>
            ))}
          </ul>
          <p className="mt-3">זו בדיקה ראשונית לפי מה שמסרתם. לפני החלטה מתייעצים עם עורך דין מקרקעין ועם מחלקת ההנדסה.</p>
          <div className="mt-5">{children}</div>
          <a href="#lead" className="mt-6 flex min-h-14 items-center justify-center rounded-xl bg-[var(--color-primary)] px-6 text-center text-lg font-bold text-white hover:bg-[var(--color-primary-2)]">
            דברו איתנו על התשובה
          </a>
        </div>
      )}
    </div>
  );
}

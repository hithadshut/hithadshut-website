"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { track } from "@/lib/analytics";
import { LEVELS, REGIONS, checkOffer, type Offer, type OfferResult } from "@/lib/offer-check";
import { LEAD_TOPIC_EVENT, type LeadTopic } from "@/lib/urban-renewal";

const KEY = "offer-check";
const YES_NO = [{ value: "yes", label: "כן" }, { value: "no", label: "לא" }, { value: "unclear", label: "לא כתוב" }] as const;
const AGES = [{ value: "under-70", label: "עד 69" }, { value: "70-74", label: "70 עד 74" }, { value: "75+", label: "75 ומעלה" }] as const;
const Q = {
  region: "באיזה אזור הדירה?",
  meters: "כמה מ״ר היזם מוסיף לדירה, מ-0 עד 120?",
  parking: "יש חניה תת-קרקעית בהצעה?",
  storage: "יש מחסן בהצעה?",
  age: "בן כמה בעל הדירה המבוגר ביותר?",
  options: "ההסכם מציע לו חלופות לדירה החדשה?",
  cash: "תשלום בכסף נוסף על הדירה, אם יש",
} as const;
type Key = keyof typeof Q;
type Answers = Partial<Record<Key, string>>;

const label = "mb-2 block text-lg font-bold text-[var(--color-primary)]";
const field = "h-14 w-full rounded-xl border-2 border-[var(--color-muted-2)] bg-white px-4 text-lg text-[var(--color-ink)]";

function Choice({ name, options, value }: { name: Key; options: readonly { value: string; label: string }[]; value?: string }) {
  return (
    <fieldset>
      <legend className={label}>{Q[name]}</legend>
      <div className="grid grid-cols-3 gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="flex min-h-14 cursor-pointer items-center justify-center rounded-xl border-2 border-[var(--color-muted-2)] bg-white px-2 text-center text-base font-bold text-[var(--color-primary)] hover:border-[var(--color-primary)] has-checked:border-[var(--color-primary)] has-checked:bg-[var(--color-primary)] has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[var(--color-accent-text)]"
          >
            <input type="radio" name={name} value={o.value} defaultChecked={value === o.value} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Where the offer stands on the range of the region. The strip runs from 0 to 45 square metres. */
function Range({ result, meters }: { result: OfferResult; meters: number }) {
  const at = (n: number) => `${(Math.min(45, Math.max(0, n)) / 45) * 100}%`;
  const { min, max } = result.region;
  return (
    <div className="mt-5">
      <div className="relative mx-3 h-4 rounded-full bg-[var(--color-soft)]" aria-hidden>
        <span className="absolute inset-y-0 rounded-full bg-[var(--color-accent)]" style={{ insetInlineStart: at(min), width: `calc(${at(max)} - ${at(min)})` }} />
        <span className="absolute -inset-y-2 w-1.5 rounded bg-[var(--color-primary)]" style={{ insetInlineStart: at(meters) }} />
      </div>
      <p className="mt-4 text-base leading-7">
        ההצעה שלכם: <strong>{meters} מ״ר</strong>. המקובל באזור: <strong>{min} עד {max} מ״ר</strong>, הערכת שוק.
      </p>
    </div>
  );
}

function List({ title, items, mark }: { title: string; items: string[]; mark: string }) {
  if (!items.length) return null;
  return (
    <div className="mt-5">
      <h4 className="text-lg font-extrabold text-[var(--color-primary)]">{title}</h4>
      <ul className="mt-1 space-y-1">
        {items.map((t) => (
          <li key={t} className="flex gap-2"><span aria-hidden className="font-black text-[var(--color-accent-text)]">{mark}</span>{t}</li>
        ))}
      </ul>
    </div>
  );
}

/** The offer of a developer against the range of the region. The answer comes first, contact details are optional. */
export default function OfferCheck({ children }: { children: ReactNode }) {
  const formRef = useRef<HTMLFormElement>(null);
  const answerRef = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  const [senior, setSenior] = useState(false);
  const [missing, setMissing] = useState<Key[]>([]);
  const [answer, setAnswer] = useState<{ result: OfferResult; meters: number } | null>(null);

  function read(): Answers {
    return Object.fromEntries(new FormData(formRef.current!).entries()) as Answers;
  }

  function onChange() {
    if (!started.current) {
      started.current = true;
      track("offer_check_start");
    }
    const a = read();
    setSenior(a.age === "70-74" || a.age === "75+");
    setMissing((m) => m.filter((k) => !a[k]));
    if (!answer) return;
    setAnswer(null);
    window.dispatchEvent(new CustomEvent<LeadTopic | null>(LEAD_TOPIC_EVENT, { detail: null }));
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const a = read();
    const needed: Key[] = ["region", "meters", "parking", "storage", "age", ...(senior ? ["options" as const] : [])];
    const inRange = Number(a.meters) >= 0 && Number(a.meters) <= 120;
    const empty = needed.filter((k) => !a[k] || (k === "meters" && !inRange));
    if (empty.length) {
      setMissing(empty);
      formRef.current?.querySelector<HTMLElement>(`[name="${empty[0]}"]`)?.focus();
      return;
    }
    const meters = Number(a.meters);
    const offer = { ...a, meters, cash: Math.max(0, Number(a.cash) || 0) } as unknown as Offer;
    const result = checkOffer(offer);
    setAnswer({ result, meters });
    track("offer_check_result", { level: result.level, region: result.region.id });
    const said = (v?: string) => YES_NO.find((o) => o.value === v)?.label ?? "";
    const topic = `מחשבון תמורות: ${result.score} מתוך 100. ${result.region.name}, תוספת ${meters} מ״ר, חניה: ${said(a.parking)}, מחסן: ${said(a.storage)}, גיל: ${AGES.find((o) => o.value === a.age)?.label}`;
    window.dispatchEvent(new CustomEvent<LeadTopic>(LEAD_TOPIC_EVENT, { detail: { city: "", topic } }));
    window.setTimeout(() => answerRef.current?.focus(), 50);
  }

  const level = answer && LEVELS[answer.result.level];
  return (
    <div className="rounded-2xl bg-white p-5 text-[var(--color-ink)] shadow-[var(--shadow-card-hover)] md:p-7">
      <form ref={formRef} id={KEY} noValidate onChange={onChange} onSubmit={onSubmit} className="space-y-6">
        <div>
          <label htmlFor="offer-region" className={label}>{Q.region}</label>
          <select id="offer-region" name="region" defaultValue="" className={field}>
            <option value="">בחרו אזור</option>
            {REGIONS.map((r) => <option key={r.id} value={r.id}>{`${r.name} (${r.cities})`}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="offer-meters" className={label}>{Q.meters}</label>
          <input id="offer-meters" name="meters" type="number" inputMode="numeric" min={0} max={120} placeholder="לדוגמה: 20" className={field} />
        </div>
        <Choice name="parking" options={YES_NO} />
        <Choice name="storage" options={YES_NO} />
        <Choice name="age" options={AGES} />
        {senior && <Choice name="options" options={YES_NO} />}
        <div>
          <label htmlFor="offer-cash" className={label}>{Q.cash}</label>
          <input id="offer-cash" name="cash" type="number" inputMode="numeric" min={0} step={1000} placeholder="בשקלים" className={field} />
        </div>
        {missing.length > 0 && (
          <p role="alert" className="rounded-xl border-2 border-red-700 bg-red-50 px-4 py-3 text-base font-bold text-red-800">
            {missing.length === 1 ? "חסרה תשובה לשאלה: " : "חסרות תשובות לשאלות: "}
            {missing.map((k) => Q[k]).join(" ")}
          </p>
        )}
        <button type="submit" className="min-h-14 w-full rounded-xl bg-[var(--color-accent)] px-7 text-lg font-extrabold text-[var(--color-primary)] hover:bg-[var(--color-accent-light)]">
          בדקו את ההצעה
        </button>
        <p className="text-center text-base">בלי להשאיר פרטים. התשובה מופיעה כאן.</p>
      </form>

      {answer && level && (
        <div data-offer-result={answer.result.level} className="mt-6 border-t-2 border-[var(--color-primary)] pt-6 text-base leading-7">
          <p className="text-6xl font-black leading-none text-[var(--color-primary)]">
            {answer.result.score}<span className="text-2xl font-bold"> מתוך 100</span>
          </p>
          <h3 ref={answerRef} tabIndex={-1} className="mt-3 scroll-mt-28 text-2xl font-black leading-snug text-[var(--color-primary)] outline-none">
            {level.title}
          </h3>
          <Range result={answer.result} meters={answer.meters} />
          <List title="מה טוב בהצעה" items={answer.result.good} mark="✓" />
          <List title="מה לשאול את היזם" items={answer.result.ask} mark="?" />
          <p className="mt-5 font-bold">{level.next}</p>
          <div className="mt-5">{children}</div>
          <a href="#lead" className="mt-6 flex min-h-14 items-center justify-center rounded-xl bg-[var(--color-primary)] px-6 text-center text-lg font-bold text-white hover:bg-[var(--color-primary-2)]">
            דברו איתנו על ההצעה
          </a>
          <p className="mt-4 text-base text-[var(--color-muted)]">ציון ראשוני לפי חמישה סעיפים. הוא לא מחליף עורך דין ושמאי מטעם הדיירים.</p>
        </div>
      )}
    </div>
  );
}

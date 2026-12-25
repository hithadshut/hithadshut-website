import { OTHER_CITY, QUESTIONS, UNITS } from "@/lib/building-check";
import { siteCityName } from "@/lib/urban-renewal";

const legend = "mb-2 block text-lg font-bold text-[var(--color-primary)]";

/** City select of the building check. Uncontrolled, so it also works in a plain GET form. */
export function CityField({ id, cities, errorId }: { id: string; cities: string[]; errorId?: string }) {
  return (
    <div>
      <label htmlFor={id} className={legend}>{QUESTIONS.ir}</label>
      <select
        id={id}
        name="ir"
        defaultValue=""
        aria-invalid={errorId ? true : undefined}
        aria-describedby={errorId}
        className="h-14 w-full rounded-xl border-2 border-[var(--color-muted-2)] bg-white px-4 text-lg text-[var(--color-ink)]"
      >
        <option value="">בחרו עיר</option>
        {cities.map((c) => <option key={c} value={c}>{siteCityName(c)}</option>)}
        <option value={OTHER_CITY}>עיר אחרת</option>
      </select>
    </div>
  );
}

/** One question with large buttons. Real radio inputs, so the keyboard and a plain GET form work. */
export function ChoiceField({
  name,
  options = UNITS,
  columns = "grid-cols-3",
  errorId,
}: {
  name: "dirot" | "shchenim" | "heter";
  options?: readonly { value: string; label: string }[];
  columns?: string;
  /** Id of the message that names this question as unanswered. */
  errorId?: string;
}) {
  return (
    <fieldset aria-describedby={errorId}>
      <legend className={legend}>{QUESTIONS[name]}</legend>
      <div className={`grid gap-2 ${columns}`}>
        {options.map((o) => (
          <label
            key={o.value}
            className="flex min-h-14 cursor-pointer items-center justify-center rounded-xl border-2 border-[var(--color-muted-2)] bg-white px-2 text-center text-base font-bold text-[var(--color-primary)] hover:border-[var(--color-primary)] has-checked:border-[var(--color-primary)] has-checked:bg-[var(--color-primary)] has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[var(--color-accent-text)]"
          >
            <input type="radio" name={name} value={o.value} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

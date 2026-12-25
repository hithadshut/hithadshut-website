import { cityNames } from "@/lib/urban-renewal-stats";

/**
 * City choice that works without JavaScript: a GET form to the map page, which
 * opens on the chosen city.
 */
export default function CityPicker() {
  return (
    <form action="/hithadshut-ironit/mapa" method="get" className="flex max-w-xl flex-col gap-3 sm:flex-row sm:items-end">
      <div className="flex-1">
        <label htmlFor="city-picker" className="mb-2 block text-base font-bold text-[var(--color-primary)]">
          באיזו עיר הבניין?
        </label>
        <select
          id="city-picker"
          name="ir"
          required
          defaultValue=""
          className="h-14 w-full rounded-xl border-2 border-[var(--color-muted-2)] bg-white px-4 text-lg text-[var(--color-ink)]"
        >
          <option value="" disabled>
            בחרו עיר
          </option>
          {cityNames.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        className="h-14 rounded-xl bg-[var(--color-primary)] px-7 text-lg font-bold text-white hover:bg-[var(--color-primary-2)]"
      >
        הציגו מתחמים
      </button>
    </form>
  );
}

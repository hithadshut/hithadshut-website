import { ChoiceField, CityField } from "@/components/BuildingCheckFields";
import { CHECK_PATH } from "@/lib/building-check";
import { cityNames } from "@/lib/urban-renewal-stats";

/** First two questions of the building check. A plain GET form, so it works without JavaScript. */
export default function BuildingCheckStart() {
  return (
    <form action={CHECK_PATH} method="get" className="max-w-[560px] space-y-4 rounded-2xl bg-white p-5 text-[var(--color-ink)] shadow-[var(--shadow-deep)] md:p-6">
      <h2 className="text-2xl font-black text-[var(--color-primary)]">בדקו את הבניין עכשיו</h2>
      <CityField id="home-check-city" cities={cityNames} />
      <ChoiceField name="dirot" />
      <div>
        <button type="submit" className="min-h-14 w-full rounded-xl bg-[var(--color-accent)] px-7 text-lg font-extrabold text-[var(--color-primary)] hover:bg-[var(--color-accent-light)]">
          לתשובה
        </button>
        <p className="mt-3 text-center text-base leading-7">בלי להשאיר פרטים. שתי שאלות נוספות בעמוד הבא.</p>
      </div>
    </form>
  );
}

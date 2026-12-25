"use client";

import { useMemo, useState } from "react";
import MamadPartnerCTA from "@/components/MamadPartnerCTA";
import { PRICING } from "@/lib/data/pricing";

/**
 * Mamad cost estimate for /guides/mamad-cost. The base ranges come from
 * PRICING and the regional factors are market estimates. The result leads to
 * ADRK, which gives the real quote after a visit.
 */

type BuildType = "standard" | "yavil-unit" | "yavil-allin" | "improvement";
type Region =
  | "merkaz"
  | "sharon"
  | "jerusalem"
  | "tzafon"
  | "tzafon-kav-rishon"
  | "darom";

const BUILD_TYPES: { value: BuildType; label: string; pricingKey: keyof typeof PRICING }[] = [
  { value: "standard", label: "ממ״ד תקני, 9 עד 12 מ״ר", pricingKey: "mamadStandard" },
  { value: "yavil-unit", label: "ממ״ד יביל, היחידה בלבד", pricingKey: "mamadYavilUnitOnly" },
  { value: "yavil-allin", label: "ממ״ד יביל מותקן, כולל יסוד, הובלה, חיבורים ואישור", pricingKey: "mamadYavilAllIn" },
  { value: "improvement", label: "שיפור מיגון לחדר קיים", pricingKey: "migunImprovement" },
];

const REGIONS: { value: Region; label: string; multiplier: number; subsidyHint?: string }[] = [
  { value: "merkaz", label: "מרכז / גוש דן", multiplier: 1.0 },
  { value: "sharon", label: "השרון", multiplier: 0.95 },
  { value: "jerusalem", label: "ירושלים", multiplier: 1.075 },
  { value: "tzafon", label: "צפון (מעל 5 ק״מ מהגבול)", multiplier: 1.2 },
  {
    value: "tzafon-kav-rishon",
    label: "צפון, קו ראשון (1 עד 5 ק״מ מהגבול)",
    multiplier: 1.2,
    subsidyHint: "ביישובי קו ראשון בצפון המדינה מסבסדת עד 132,000 ש״ח במסלול \"מימוש עצמי\". הסכום העצמי בפועל נמוך משמעותית.",
  },
  { value: "darom", label: "דרום", multiplier: 0.875 },
];

const fmt = (n: number) => n.toLocaleString("en-US");

export default function MamadCostCalculator() {
  const [buildType, setBuildType] = useState<BuildType>("standard");
  const [region, setRegion] = useState<Region>("merkaz");

  const { lo, hi, subsidyHint } = useMemo(() => {
    const bt = BUILD_TYPES.find((b) => b.value === buildType)!;
    const base = PRICING[bt.pricingKey];
    const rg = REGIONS.find((r) => r.value === region)!;
    const loVal = Math.round((base.min * rg.multiplier) / 1000) * 1000;
    const hiVal = Math.round((base.max * rg.multiplier) / 1000) * 1000;
    return {
      lo: loVal,
      hi: hiVal,
      subsidyHint: rg.subsidyHint,
    };
  }, [buildType, region]);

  return (
    <div
      className="rounded-2xl border-2 border-[var(--color-primary)] bg-white p-6 md:p-8 shadow-[var(--shadow-card)]"
      aria-labelledby="calc-heading"
    >
      <div className="text-base font-extrabold text-[var(--color-accent-text)] mb-2">
        מחשבון מחיר ממ״ד
      </div>
      <h2
        id="calc-heading"
        className="text-2xl md:text-3xl font-black text-[var(--color-primary)] mb-5"
      >
        כמה יעלה הממ״ד שלכם
      </h2>

      <div className="space-y-5">
        <fieldset>
          <legend className="block font-bold text-[var(--color-primary)] mb-2">
            סוג הפתרון
          </legend>
          <div className="space-y-2">
            {BUILD_TYPES.map((b) => (
              <label
                key={b.value}
                className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition ${
                  buildType === b.value
                    ? "border-[var(--color-primary)] bg-[var(--color-soft)]"
                    : "border-[var(--color-border)] hover:border-[var(--color-accent)]"
                }`}
              >
                <input
                  type="radio"
                  name="buildType"
                  value={b.value}
                  checked={buildType === b.value}
                  onChange={() => setBuildType(b.value)}
                  className="mt-1"
                />
                <span className="text-base leading-7 text-[var(--color-ink)]">{b.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="block font-bold text-[var(--color-primary)] mb-2">
            אזור גיאוגרפי
          </legend>
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value as Region)}
            className="w-full p-3 rounded-lg border border-[var(--color-border)] bg-white text-base focus:border-[var(--color-primary)] focus:outline-none"
          >
            {REGIONS.map((r) => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </select>
        </fieldset>
      </div>

      {/* Result block */}
      <div className="mt-6 rounded-xl border-2 border-[var(--color-accent)] bg-[var(--color-accent)]/10 p-5">
        <div className="text-sm font-bold text-[var(--color-accent-text)] mb-1">
          טווח מחיר משוער (לא כולל מע״מ)
        </div>
        <div className="text-3xl md:text-4xl font-black text-[var(--color-primary)] mb-2" >
          {fmt(lo)} עד {fmt(hi)} ₪
        </div>
        <p className="text-sm text-[var(--color-ink)] leading-relaxed mb-0">
          הערכת שוק. המחיר הסופי תלוי בגישה לאתר, בקרקע, בחיבורי התשתית ובגמר, ונקבע אחרי ביקור בבית.
        </p>
        {subsidyHint && (
          <p className="mt-3 text-sm text-[var(--color-primary)] font-bold leading-relaxed mb-0">
            {subsidyHint}
          </p>
        )}
      </div>

      <div className="mt-6">
        <MamadPartnerCTA compact title="רוצים מחיר לבית שלכם?" />
      </div>
    </div>
  );
}

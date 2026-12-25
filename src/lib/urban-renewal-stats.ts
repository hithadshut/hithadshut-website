import raw from "@/data/urban-renewal.json";
import type { Compound, CompoundStatus, UrbanRenewalData } from "./urban-renewal";

/** Server only: this pulls in the whole data file. */
const data = raw as UrbanRenewalData;

const sum = (list: Compound[], key: "units" | "added") =>
  list.reduce((total, c) => total + (c[key] ?? 0), 0);

export type CitySummary = {
  city: string;
  compounds: number;
  units: number;
  /** null when no compound in the city has a usable number. */
  added: number | null;
  /** Compounds whose plan is approved, including permitted and under way. */
  approved: number;
};

const isApproved = (c: Compound) =>
  c.status === "approved" || c.status === "permitted" || c.status === "building";

const byCity = new Map<string, Compound[]>();
for (const c of data.compounds) byCity.set(c.city, [...(byCity.get(c.city) ?? []), c]);

export const cities: CitySummary[] = [...byCity]
  .map(([city, list]) => ({
    city,
    compounds: list.length,
    units: sum(list, "units"),
    added: list.every((c) => c.added === null) ? null : sum(list, "added"),
    approved: list.filter(isApproved).length,
  }))
  .sort((a, b) => b.compounds - a.compounds || a.city.localeCompare(b.city, "he"));

export const cityNames = cities.map((c) => c.city).sort((a, b) => a.localeCompare(b, "he"));

export const largest = data.compounds
  .filter((c) => c.added !== null)
  .sort((a, b) => (b.added ?? 0) - (a.added ?? 0))
  .slice(0, 10);

export const byStatus = (status: CompoundStatus) =>
  data.compounds.filter((c) => c.status === status).length;

export const totals = {
  compounds: data.compounds.length,
  cities: cities.length,
  units: sum(data.compounds, "units"),
  added: sum(data.compounds, "added"),
  approved: data.compounds.filter(isApproved).length,
  dropped: data.dropped,
  unknownNumbers: data.unknownNumbers,
  conflicts: data.conflicts,
};

export const asOf = data.asOf;
export const sourceUrl = data.source;

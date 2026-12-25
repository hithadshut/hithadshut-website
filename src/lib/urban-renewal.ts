/**
 * Labels for the compounds in src/data/urban-renewal.json (written by
 * scripts/fetch-urban-renewal.mjs). Safe for client components: it does not
 * import the data itself.
 */
export type CompoundStatus = "initial" | "statutory" | "approved" | "permitted" | "building";

export type Compound = {
  id: number;
  city: string;
  name: string;
  /** Existing units. null = not recorded in the source. */
  units: number | null;
  /** Additional units. null = not recorded, or contradicted by the row's own total. */
  added: number | null;
  conflict?: boolean;
  status: CompoundStatus;
  track: string | null;
  declared: string | null;
  plan: string | null;
  planUrl: string | null;
  mapUrl: string;
};

export type UrbanRenewalData = {
  asOf: string;
  source: string;
  read: number;
  dropped: number;
  unknownNumbers: number;
  conflicts: number;
  compounds: Compound[];
};

export const STATUS_LABEL: Record<CompoundStatus, string> = {
  initial: "תכנון ראשוני",
  statutory: "תכנון סטטוטורי",
  approved: "תוכנית מאושרת, לפני מימוש",
  permitted: "תוכנית מאושרת, אחרי רישוי",
  building: "תוכנית מאושרת, במימוש",
};

export const fmt = (n: number) => n.toLocaleString("en-US");

/** The dataset spells a few names differently from the rest of the site. */
const SITE_NAME: Record<string, string> = { "תל אביב יפו": "תל אביב", "פתח תקוה": "פתח תקווה", "גבעתים": "גבעתיים" };
export const siteCityName = (dataName: string) => SITE_NAME[dataName] ?? dataName;

export function dateHe(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d}.${m}.${y}`;
}

/** Sent by the compound finder, picked up by the lead form on the same page. */
export const LEAD_TOPIC_EVENT = "hithadshut:lead-topic";
export type LeadTopic = { city: string; topic: string };

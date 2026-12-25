import Image from "next/image";
import { getProject } from "@/content/projects";

/** Photos of ADRK works, always with the credit. `hero`: small on a phone, so that the H1 stays the largest paint. */
const CAPTIONS = {
  "mamad-foundation-rebar": "יסוד וזיון לתוספת ממ״ד. ביצוע: ע.ד.ר.כ בנייה",
  "mamad-walls-cast": "קירות ממ״ד אחרי יציקה. ביצוע: ע.ד.ר.כ בנייה",
} as const;
type Slug = keyof typeof CAPTIONS;

export function MamadPhoto({ slug, dark = false, hero = false, className = "" }: { slug: Slug; dark?: boolean; hero?: boolean; className?: string }) {
  const p = getProject(slug);
  if (!p) throw new Error(`MamadPhoto: no project ${slug}`);
  return (
    <figure className={`${hero ? "max-lg:flex max-lg:items-center max-lg:gap-4" : ""} ${className}`}>
      <Image
        src={p.image}
        alt={p.alt}
        width={p.width}
        height={p.height}
        loading={hero ? "eager" : "lazy"}
        fetchPriority={hero ? "high" : undefined}
        sizes={hero ? "(min-width: 1024px) 430px, 144px" : "(min-width: 1024px) 430px, 100vw"}
        className={`aspect-[4/3] w-full rounded-2xl object-cover ${hero ? "max-lg:w-36 max-lg:shrink-0" : ""}`}
      />
      <figcaption className={`mt-2 text-base leading-7 ${dark ? "text-white/90" : "text-[var(--color-muted)]"}`}>{CAPTIONS[slug]}</figcaption>
    </figure>
  );
}

/** The foundation and the walls, side by side. */
export default function MamadPhotos({ className = "" }: { className?: string }) {
  return (
    <div className={`grid gap-6 sm:grid-cols-2 ${className}`}>
      <MamadPhoto slug="mamad-foundation-rebar" />
      <MamadPhoto slug="mamad-walls-cast" />
    </div>
  );
}

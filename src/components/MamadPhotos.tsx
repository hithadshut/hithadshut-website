import Image from "next/image";
import { getProject } from "@/content/projects";

/** Photos of ADRK works, always with the credit. */
const CAPTIONS = {
  "mamad-foundation-rebar": "יסוד וזיון לתוספת ממ״ד. ביצוע: ע.ד.ר.כ בנייה",
  "mamad-walls-cast": "קירות ממ״ד אחרי יציקה. ביצוע: ע.ד.ר.כ בנייה",
} as const;
type Slug = keyof typeof CAPTIONS;

export function MamadPhoto({ slug, dark = false, eager = false, className = "" }: { slug: Slug; dark?: boolean; eager?: boolean; className?: string }) {
  const p = getProject(slug);
  if (!p) throw new Error(`MamadPhoto: no project ${slug}`);
  return (
    <figure className={className}>
      <Image
        src={p.image}
        alt={p.alt}
        width={p.width}
        height={p.height}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        sizes="(min-width: 1024px) 430px, 100vw"
        className="aspect-[4/3] w-full rounded-2xl object-cover"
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

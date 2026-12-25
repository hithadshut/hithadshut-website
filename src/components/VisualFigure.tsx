import Image from "next/image";
import { VISUAL_HEIGHT, VISUAL_WIDTH, type Visual } from "@/lib/visuals";

/** An image file that search engines can index, with its information in the alt and a caption. */
export default function VisualFigure({ visual, className = "" }: { visual: Visual; className?: string }) {
  return (
    <figure className={`max-w-[860px] ${className}`}>
      <Image
        src={visual.src}
        alt={visual.alt}
        width={VISUAL_WIDTH}
        height={VISUAL_HEIGHT}
        sizes="(min-width: 1024px) 860px, 100vw"
        className="h-auto w-full rounded-2xl border border-[var(--color-border)]"
      />
      <figcaption className="mt-3 max-w-[720px] text-base leading-7 text-[var(--color-muted)]">{visual.caption}</figcaption>
    </figure>
  );
}

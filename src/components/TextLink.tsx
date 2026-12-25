import Link from "next/link";
import type { ReactNode } from "react";

const cls =
  "font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]";

/** Text link inside body copy. External links open in a new tab. */
export default function TextLink({ href, children }: { href: string; children: ReactNode }) {
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

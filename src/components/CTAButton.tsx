import Link from "next/link";
import type { ReactNode } from "react";
import { ADRK_BUTTON_REL } from "@/lib/adrk";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "outline" | "outline-light";
  size?: "md" | "lg";
  className?: string;
  "aria-label"?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl text-center font-bold transition-colors duration-200";

const variants: Record<NonNullable<Props["variant"]>, string> = {
  primary:
    "bg-[var(--color-accent)] hover:bg-[var(--color-accent-light)] text-[var(--color-primary)]",
  secondary:
    "bg-[var(--color-primary)] hover:bg-[var(--color-primary-2)] text-white",
  ghost:
    "bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur",
  outline:
    "border-2 border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white",
  "outline-light":
    "border-2 border-white/80 text-white hover:bg-white hover:text-[var(--color-primary)]",
};

const sizes: Record<NonNullable<Props["size"]>, string> = {
  md: "min-h-12 px-5 py-2.5 text-base",
  lg: "min-h-14 px-7 py-3 text-lg",
};

export default function CTAButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  "aria-label": ariaLabel,
}: Props) {
  const isExternal =
    href.startsWith("#") ||
    href.startsWith("http") ||
    href.startsWith("tel:") ||
    href.startsWith("mailto:");
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  if (isExternal) {
    const rel = href.startsWith("https://adrk.co.il")
      ? ADRK_BUTTON_REL
      : href.startsWith("http")
        ? "noopener"
        : undefined;
    return (
      <a href={href} className={cls} aria-label={ariaLabel} rel={rel}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

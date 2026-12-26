"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import CTAButton from "./CTAButton";
import { CHECK_PATH } from "@/lib/building-check";
import { hasFormFirst } from "@/lib/page-kind";
import { NAV } from "@/lib/nav";
import { site } from "@/lib/site";

const top =
  "inline-flex min-h-12 items-center whitespace-nowrap text-base font-semibold text-[var(--color-ink)] hover:text-[var(--color-primary)]";

export default function Header() {
  const action = hasFormFirst(usePathname() || "/")
    ? { href: "#lead", label: "השאירו פרטים" }
    : { href: CHECK_PATH, label: "בדקו את הבניין שלכם" };
  const [open, setOpen] = useState(false);
  // Which desktop dropdown is open, by its label. null = none.
  const [menu, setMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  // `click`, not `mousedown`: a click on a link inside the panel must finish
  // its navigation before this closes the panel.
  useEffect(() => {
    if (menu === null) return;
    const onClick = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setMenu(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(null);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[var(--color-border)] bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 py-2 md:py-3">
          <Link href="/" aria-label="דף הבית של התחדשות בינוי ויזמות">
            <Logo size="md" priority />
          </Link>

          <nav ref={navRef} className="hidden items-center gap-5 xl:flex" aria-label="ניווט ראשי">
            {NAV.map((g) =>
              g.items ? (
                <div key={g.label} className="group relative">
                  <button
                    type="button"
                    aria-expanded={menu === g.label}
                    onClick={() => setMenu((cur) => (cur === g.label ? null : g.label))}
                    className={top}
                  >
                    {g.label}
                    <span aria-hidden className="ms-1 text-xs">▾</span>
                  </button>
                  {/* pt-2 bridges the gap, so the pointer never leaves the hover area. */}
                  <div
                    className={`absolute start-0 top-full z-50 w-80 pt-2 ${
                      menu === g.label ? "visible" : "invisible group-hover:visible"
                    }`}
                  >
                    <ul className="rounded-xl border border-[var(--color-border)] bg-white p-2 shadow-[var(--shadow-deep)]">
                      {g.items.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            onClick={() => setMenu(null)}
                            className="flex min-h-12 items-center rounded-lg px-3 text-base font-semibold text-[var(--color-ink)] hover:bg-[var(--color-soft-2)]"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <Link key={g.label} href={g.href} className={top}>
                  {g.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${site.phoneDial}`}
              className="hidden min-h-12 items-center whitespace-nowrap text-lg font-extrabold text-[var(--color-primary)] hover:underline sm:inline-flex"
              aria-label={`התקשרו אלינו ${site.phone}`}
            >
              {site.phone}
            </a>
            <CTAButton href={action.href} variant="secondary" className="whitespace-nowrap max-md:hidden">
              {action.label}
            </CTAButton>
            <button
              type="button"
              className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-primary)] xl:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="תפריט ניווט"
              aria-expanded={open}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <nav aria-label="תפריט" className="border-t border-[var(--color-border)] bg-white xl:hidden">
          <div className="mx-auto max-h-[calc(100dvh-10rem)] max-w-7xl overflow-y-auto px-4 pb-4">
            {NAV.map((g) =>
              g.items ? (
                <details key={g.label} className="group border-b border-[var(--color-border)]">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between text-lg font-bold">
                    {g.label}
                    <span aria-hidden className="faq-chevron text-sm">▾</span>
                  </summary>
                  <ul className="pb-3 ps-4">
                    {g.items.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center text-base text-[var(--color-ink)]">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : (
                <Link
                  key={g.label}
                  href={g.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center border-b border-[var(--color-border)] text-lg font-bold"
                >
                  {g.label}
                </Link>
              ),
            )}
            <div onClick={() => setOpen(false)}>
              <CTAButton href={action.href} size="lg" className="mt-4 w-full md:hidden">
                {action.label}
              </CTAButton>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

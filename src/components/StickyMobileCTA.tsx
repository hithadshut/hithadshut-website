"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ADRK_BUTTON_REL, ADRK_BUTTON_URL } from "@/lib/adrk";
import { CHECK_PATH } from "@/lib/building-check";
import { hasFormFirst, opensBuildingCheck, pageKind } from "@/lib/page-kind";
import { site } from "@/lib/site";

const item =
  "flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3 text-base font-extrabold";

/** Call bar on mobile: phone, WhatsApp, and the action that fits the page. */
export default function StickyMobileCTA() {
  const path = usePathname() || "/";
  const kind = pageKind(path);
  const check = opensBuildingCheck(path);
  const main = `${item} flex-1 bg-[var(--color-accent)] text-[var(--color-primary)]`;
  return (
    <div
      data-ga-section="sticky-bar"
      className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-border)] bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(10,22,40,0.12)] lg:hidden"
    >
      <div className="flex h-16 items-center gap-2 px-3">
        <a
          href={`tel:${site.phoneDial}`}
          className={`${item} bg-[var(--color-primary)] text-white`}
          aria-label={`חייגו ${site.phone}`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.5 11.5 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.5 11.5 0 00.57 3.6 1 1 0 01-.25 1l-2.22 2.2z" />
          </svg>
          חייגו
        </a>
        <a
          href={site.whatsappUrl}
          target="_blank"
          rel="noopener"
          className={`${item} border-2 border-[var(--color-primary)] text-[var(--color-primary)]`}
          aria-label="שליחת הודעה בוואטסאפ"
        >
          וואטסאפ
        </a>
        {kind === "mamad" ? (
          <a href={ADRK_BUTTON_URL} rel={ADRK_BUTTON_REL} className={main}>
            בדיקת היתכנות
          </a>
        ) : hasFormFirst(path) ? (
          // A plain link: the answer that the check wrote into the address stays there.
          <a href="#lead" className={main}>השאירו פרטים</a>
        ) : (
          <Link href={check ? CHECK_PATH : "/contact"} className={main}>
            {check ? "בדקו את הבניין" : "השאירו פרטים"}
          </Link>
        )}
      </div>
    </div>
  );
}

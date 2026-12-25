"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { hasChosenConsent, setConsent, subscribeConsent } from "@/lib/consent";

/**
 * Cookie-consent banner - required for legal compliance (חוק הגנת הפרטיות,
 * תיקון 13). Appears on first visit, disappears once the user chooses, and
 * remembers the choice in localStorage (key: `cookie-consent`).
 *
 * A slim bar above the sticky call bar, so the call buttons stay reachable.
 * Accept and refuse look the same on purpose.
 *
 * Three actions: accept all / necessary only / settings (per-category).
 * Analytics cookies (Google Analytics) load ONLY after consent is granted.
 * See `Analytics` and `lib/consent`. The banner is keyboard-operable and
 * non-modal, so it never traps focus or blocks the page.
 */
export default function CookieConsent() {
  const [showSettings, setShowSettings] = useState(false);
  const [analytics, setAnalytics] = useState(true);

  // Show the banner only until the user makes a choice. The server snapshot
  // is `true` (already-chosen) so nothing renders during SSR/first paint,
  // avoiding a hydration mismatch and a flash before localStorage is read.
  const chosen = useSyncExternalStore(
    subscribeConsent,
    hasChosenConsent,
    () => true,
  );

  if (chosen) return null;

  function choose(opts: { analytics: boolean; marketing: boolean }) {
    // setConsent dispatches the consent event; the store update hides the
    // banner and lets Analytics react.
    setConsent(opts);
  }

  const button =
    "inline-flex min-h-12 flex-1 items-center justify-center whitespace-nowrap rounded-xl border-2 border-[var(--color-primary)] bg-white px-4 text-base font-bold text-[var(--color-primary)] hover:bg-[var(--color-soft)] sm:flex-none";

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="שימוש בעוגיות"
      aria-describedby="cookie-consent-desc"
      data-cookie-bar
      className="no-print fixed inset-x-0 bottom-[calc(var(--sticky-bar)+env(safe-area-inset-bottom))] z-[45] border-t border-[var(--color-border)] bg-white px-3 py-2 shadow-[0_-4px_16px_rgba(10,22,40,0.12)] lg:bottom-0"
    >
      <div className="mx-auto max-w-7xl">
        {showSettings && (
          <fieldset className="mb-3 space-y-2 border-b border-[var(--color-border)] pb-3 text-base">
            <legend className="font-bold text-[var(--color-primary)]">הגדרות עוגיות</legend>
            <label className="flex min-h-12 items-center gap-3">
              <input
                type="checkbox"
                checked
                disabled
                className="h-6 w-6 shrink-0 accent-[var(--color-primary)]"
              />
              <span>
                <strong>הכרחיות.</strong> דרושות להפעלת האתר ותמיד פעילות.
              </span>
            </label>
            <label className="flex min-h-12 items-center gap-3">
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="h-6 w-6 shrink-0 accent-[var(--color-primary)]"
              />
              <span>
                <strong>ניתוח.</strong> מדידת תנועה באתר באמצעות Google Analytics.
              </span>
            </label>
          </fieldset>
        )}

        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
          <p id="cookie-consent-desc" className="text-sm leading-6 text-[var(--color-ink)] sm:flex-1">
            עוגיות ניתוח נטענות רק באישורכם.{" "}
            <Link href="/privacy" className="font-bold text-[var(--color-primary)] underline underline-offset-2">
              מדיניות פרטיות
            </Link>
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={() => choose({ analytics: true, marketing: false })} className={button}>
              אישור
            </button>
            {showSettings ? (
              <button type="button" onClick={() => choose({ analytics, marketing: false })} className={button}>
                שמירת הבחירה
              </button>
            ) : (
              <button type="button" onClick={() => choose({ analytics: false, marketing: false })} className={button}>
                סירוב
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowSettings((v) => !v)}
              aria-expanded={showSettings}
              className="min-h-12 px-3 text-base font-bold text-[var(--color-muted)] underline underline-offset-2"
            >
              {showSettings ? "סגירה" : "הגדרות"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

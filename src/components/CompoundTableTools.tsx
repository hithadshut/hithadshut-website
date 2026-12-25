"use client";

import { useEffect, useState } from "react";
import { track } from "@/lib/analytics";
import { LEAD_TOPIC_EVENT, type LeadTopic } from "@/lib/urban-renewal";

const plain = (s: string) => s.replace(/["'״׳`]/g, "").replace(/\s+/g, " ").trim();

/**
 * Search and "ask about this compound" for the list that the server rendered
 * under `listId`. It only hides rows, so without JavaScript the list is whole.
 */
export default function CompoundTableTools({ listId, city, total, search }: { listId: string; city: string; total: number; search: boolean }) {
  const [query, setQuery] = useState("");
  const [found, setFound] = useState(total);

  useEffect(() => {
    const list = document.getElementById(listId);
    const onClick = (e: MouseEvent) => {
      const name = (e.target as Element).closest<HTMLElement>("[data-ask]")?.dataset.ask;
      if (!name) return;
      const detail: LeadTopic = { city, topic: `מתחם ${name}, ${city}` };
      track("compound_ask", { city });
      window.dispatchEvent(new CustomEvent<LeadTopic>(LEAD_TOPIC_EVENT, { detail }));
    };
    list?.addEventListener("click", onClick);
    return () => list?.removeEventListener("click", onClick);
  }, [listId, city]);

  function filter(value: string) {
    setQuery(value);
    const q = plain(value);
    let n = 0;
    document.querySelectorAll<HTMLDetailsElement>(`#${listId} details`).forEach((group) => {
      group.dataset.wasOpen ??= String(group.open);
      let inGroup = 0;
      group.querySelectorAll<HTMLElement>("[data-search]").forEach((row) => {
        const match = !q || plain(row.dataset.search ?? "").includes(q);
        row.hidden = !match;
        if (match) inGroup++;
      });
      group.hidden = inGroup === 0;
      group.open = q ? inGroup > 0 : group.dataset.wasOpen === "true";
      n += inGroup;
    });
    setFound(n);
  }

  if (!search) return null;
  return (
    <div id={`${listId}-search`} className="mb-5">
      <noscript><style>{`#${listId}-search{display:none}`}</style></noscript>
      <label htmlFor={`${listId}-input`} className="mb-2 block text-base font-bold text-[var(--color-primary)]">
        רחוב, שם מתחם או מספר תוכנית
      </label>
      <input
        id={`${listId}-input`}
        type="search"
        value={query}
        onChange={(e) => filter(e.target.value)}
        className="h-14 w-full max-w-xl rounded-xl border-2 border-[var(--color-muted-2)] bg-white px-4 text-lg"
      />
      <p role="status" className="mt-2 min-h-7 text-base font-bold text-[var(--color-primary)]">
        {query.trim() && (found === 0 ? "לא מצאנו. נסו חלק מהשם, או פתחו את המפה הממשלתית." : found === 1 ? "נמצא מתחם אחד" : `נמצאו ${found} מתחמים`)}
      </p>
    </div>
  );
}

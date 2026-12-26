"use client";

import { useRef, type ReactNode } from "react";

type Props = {
  before: ReactNode;
  after: ReactNode;
  beforeLabel: string;
  afterLabel: string;
  /** Says what the picture shows, for a screen reader. */
  description: string;
};

/**
 * Two drawings of the same place, with a handle between them. The handle is a
 * range input, so arrows, touch and mouse all work. Without JavaScript the
 * picture stays half and half, and both labels are readable.
 */
export default function BeforeAfter({ before, after, beforeLabel, afterLabel, description }: Props) {
  const box = useRef<HTMLDivElement>(null);
  return (
    <div ref={box} className="before-after" dir="ltr" role="group" aria-label={description}>
      <div className="ba-before" aria-hidden>{before}</div>
      <div className="ba-after" aria-hidden>{after}</div>
      <span className="ba-label ba-label-after" dir="rtl">{afterLabel}</span>
      <span className="ba-label ba-label-before" dir="rtl">{beforeLabel}</span>
      <span className="ba-line" aria-hidden>
        <svg viewBox="0 0 44 44" width="44" height="44">
          <circle cx="22" cy="22" r="20" fill="#0A1628" stroke="#fff" strokeWidth="3" />
          <path d="M17 15l-7 7 7 7M27 15l7 7-7 7" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <input
        type="range" min="0" max="100" defaultValue="50" step="1" className="ba-range"
        aria-label={`הזיזו כדי להשוות: ${beforeLabel}, ${afterLabel}`}
        onInput={(e) => box.current?.style.setProperty("--cut", `${e.currentTarget.value}%`)}
      />
    </div>
  );
}

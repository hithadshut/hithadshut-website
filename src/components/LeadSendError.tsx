import { site } from "@/lib/site";

/** Shown when a lead was not sent, so the visitor can still reach us. */
export default function LeadSendError({
  id,
  message,
  onRetry,
  retrying = false,
}: {
  id?: string;
  message: string;
  onRetry?: () => void;
  retrying?: boolean;
}) {
  return (
    <div id={id} role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-3">
      <p>{message}</p>
      <div className="mt-2 flex flex-wrap gap-2 font-bold">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            disabled={retrying}
            className="inline-flex min-h-11 items-center rounded-lg bg-[var(--color-primary)] px-4 text-white disabled:opacity-60"
          >
            {retrying ? "שולח..." : "שלחו שוב"}
          </button>
        )}
        <a
          href={`tel:${site.phoneE164}`}
          className="inline-flex min-h-11 items-center rounded-lg border border-red-200 bg-white px-4 text-[var(--color-primary)]"
        >
          חייגו {site.phone}
        </a>
        <a
          href={site.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center rounded-lg border border-red-200 bg-white px-4 text-[var(--color-primary)]"
        >
          שלחו WhatsApp
        </a>
      </div>
    </div>
  );
}

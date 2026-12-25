import CompoundTableTools from "@/components/CompoundTableTools";
import { STATUS_LABEL, fmt, type Compound, type CompoundStatus } from "@/lib/urban-renewal";

const STAGES: CompoundStatus[] = ["building", "permitted", "approved", "statutory", "initial"];
const SEARCH_FROM = 21;
const HEADERS = ["מתחם", "דירות היום", "תוספת מתוכננת", "מפה", "תוכנית", "פנייה"];

const td = "block py-1 md:table-cell md:border-t md:border-[var(--color-border)] md:px-3 md:py-3 md:align-top";
const link = "inline-flex min-h-11 items-center font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)] md:min-h-0";
const mobileLabel = "block text-sm leading-6 text-[var(--color-muted)] md:hidden";

function Row({ c }: { c: Compound }) {
  return (
    <tr data-search={`${c.name} ${c.plan ?? ""}`} className="grid grid-cols-2 gap-x-4 border-t border-[var(--color-border)] py-4 md:table-row md:py-0">
      <th scope="row" className={`${td} col-span-2 text-start text-lg font-extrabold leading-snug text-[var(--color-primary)] md:text-base`}>{c.name}</th>
      <td className={`${td} tabular-nums`}><span className={mobileLabel}>דירות היום</span>{c.units ? fmt(c.units) : "לא נרשם"}</td>
      <td className={`${td} tabular-nums`}><span className={mobileLabel}>תוספת מתוכננת</span>{c.added ? fmt(c.added) : c.conflict ? "סותר במאגר" : "לא נרשם"}</td>
      <td className={td}>
        <span className={mobileLabel}>המתחם במפה</span>
        <a href={c.mapUrl} target="_blank" rel="noopener" className={link}>מפה<span className="sr-only"> של {c.name}</span></a>
      </td>
      <td className={td}>
        {c.plan ? (
          <>
            <span className={mobileLabel}>תוכנית</span>
            {c.planUrl
              ? <a href={c.planUrl} target="_blank" rel="noopener" className={link}><span className="sr-only">תוכנית </span><bdi dir="ltr">{c.plan}</bdi></a>
              : <bdi dir="ltr">{c.plan}</bdi>}
          </>
        ) : <><span className={mobileLabel}>תוכנית</span>לא נרשמה</>}
      </td>
      <td className={`${td} col-span-2`}>
        <a href="#lead" data-ask={c.name} className={link}>שאלו על המתחם<span className="sr-only"> {c.name}</span></a>
      </td>
    </tr>
  );
}

/**
 * All the compounds of one city, by stage. Everything is in the server HTML. A
 * small client part adds the search and passes the chosen compound to the form.
 */
export default function CompoundTable({ city, compounds }: { city: string; compounds: Compound[] }) {
  const id = "compound-list";
  return (
    <div>
      <CompoundTableTools listId={id} city={city} total={compounds.length} search={compounds.length >= SEARCH_FROM} />
      <div id={id} className="space-y-4">
        {STAGES.map((s, i) => {
          const list = compounds.filter((x) => x.status === s);
          if (list.length === 0) return null;
          return (
            <details key={s} open={i < 2 || list.length <= 10} className="rounded-2xl border border-[var(--color-border)] bg-white px-5 py-4">
              <summary className="cursor-pointer py-1 text-xl font-black text-[var(--color-primary)]">
                <h3 className="inline">{`${STATUS_LABEL[s]} (${list.length})`}</h3>
              </summary>
              <table className="mt-3 block w-full text-base leading-7 md:table">
                <thead className="hidden md:table-header-group">
                  <tr>
                    {HEADERS.map((h, k) => (
                      <th key={h} scope="col" className={`bg-[var(--color-soft-2)] px-3 py-2 text-start text-sm font-bold text-[var(--color-primary)] ${k === 0 ? "w-[32%]" : ""}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="block md:table-row-group">{list.map((x) => <Row key={x.id} c={x} />)}</tbody>
              </table>
            </details>
          );
        })}
      </div>
    </div>
  );
}

import CompoundTableTools from "@/components/CompoundTableTools";
import { STATUS_LABEL, fmt, type Compound, type CompoundStatus } from "@/lib/urban-renewal";

const STAGES: CompoundStatus[] = ["building", "permitted", "approved", "statutory", "initial"];
const SEARCH_FROM = 21;
const HEADERS = ["מתחם", "דירות היום", "תוספת מתוכננת", "מפה", "תוכנית", "פנייה"];

/** Plain cells: the look is in `.compound-table` (globals.css), because Jerusalem has 211 rows. */
function Row({ c }: { c: Compound }) {
  return (
    <tr data-search={c.plan ? `${c.name} ${c.plan}` : c.name}>
      <th scope="row">{c.name}</th>
      <td>{c.units ? fmt(c.units) : "לא נרשם"}</td>
      <td>{c.added ? fmt(c.added) : c.conflict ? "סותר במאגר" : "לא נרשם"}</td>
      <td><a href={c.mapUrl} target="_blank" aria-label={`מפה של ${c.name}`}>מפה</a></td>
      <td>{c.plan ? (c.planUrl ? <a href={c.planUrl} target="_blank" dir="ltr">{c.plan}</a> : <bdi dir="ltr">{c.plan}</bdi>) : "לא נרשמה"}</td>
      <td><a href="#lead" data-ask={c.name}>שאלו על המתחם</a></td>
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
              <table className="compound-table">
                <thead>
                  <tr>{HEADERS.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
                </thead>
                <tbody>{list.map((x) => <Row key={x.id} c={x} />)}</tbody>
              </table>
            </details>
          );
        })}
      </div>
    </div>
  );
}

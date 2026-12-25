import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import ContentSection from "@/components/ContentSection";
import CTAButton from "@/components/CTAButton";
import TableOfContents from "@/components/TableOfContents";
import { primaryAction } from "@/lib/primary-action";
import { site } from "@/lib/site";

type Item = { id: string; label: string };
type AnyProps = { id?: string; title?: string; className?: string; children?: ReactNode };

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  return isValidElement<AnyProps>(node) ? textOf(node.props.children) : "";
}

/** Finds the section headings of the page, and gives an id to a heading that has none. */
function collect(node: ReactNode, items: Item[]): ReactNode {
  return Children.map(node, (child) => {
    if (!isValidElement<AnyProps>(child)) return child;
    const el = child as ReactElement<AnyProps>;
    if (el.type === ContentSection || el.type === "h2") {
      const id = el.props.id ?? `sec-${items.length + 1}`;
      items.push({ id, label: (el.type === "h2" ? textOf(el.props.children) : el.props.title ?? "").trim() });
      return el.props.id ? el : cloneElement(el, { id });
    }
    return el.props.children ? cloneElement(el, undefined, collect(el.props.children, items)) : el;
  });
}

/** The page's main button and the phone. */
export function RailActions({ path }: { path: string }) {
  const action = primaryAction(path);
  return (
    <div className="mt-4 grid gap-2 border-t border-[var(--color-border)] pt-4" data-ga-section="rail">
      <CTAButton href={action.href} className="w-full">{action.label}</CTAButton>
      <CTAButton href={`tel:${site.phoneDial}`} variant="outline" className="w-full">חייגו {site.phone}</CTAButton>
    </div>
  );
}

/**
 * From 1024px, a side column that stays in view next to the sections of a long
 * page: what is on the page, the main button and the phone. Text keeps its
 * width. On a phone the bottom bar does this job, so the column is hidden.
 */
export default function WithRail({ path, items, children }: { path: string; items?: Item[]; children: ReactNode }) {
  const found: Item[] = [];
  const body = items ? children : collect(children, found);
  const list = items ?? found;
  return (
    <div className="with-rail">
      <aside className="rail">
        <div className="rail-card">
          {list.length > 1 && <TableOfContents items={list} title="בעמוד הזה" bare />}
          <RailActions path={path} />
        </div>
      </aside>
      {body}
    </div>
  );
}

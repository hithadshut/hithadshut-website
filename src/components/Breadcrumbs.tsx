import Link from "next/link";
import JsonLd from "./JsonLd";
import { breadcrumbJsonLd } from "@/lib/schema";

export type Crumb = { name: string; href: string };

/** Breadcrumb trail for the navy hero. */
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ name: "בית", href: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(all.map((c) => ({ name: c.name, url: c.href })))} />
      <nav aria-label="פירורי לחם" className="text-sm text-white/80">
        <ol className="flex flex-wrap items-center gap-x-1">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-1">
              {i < all.length - 1 ? (
                <>
                  <Link href={c.href} className="inline-block py-2 underline-offset-4 hover:text-white hover:underline">
                    {c.name}
                  </Link>
                  <span aria-hidden className="mx-1">›</span>
                </>
              ) : (
                <span aria-current="page" className="py-2 font-semibold text-white">
                  {c.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

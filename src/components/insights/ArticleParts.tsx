import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Building blocks used inside article bodies. All server components; styling lives in the
 * "Insights articles" block at the end of globals.css (`.article-jn …`).
 */

/** A data table that scrolls inside its own frame on small screens (never the page). */
export function ArticleTable({
  caption,
  head,
  rows,
  firstColHeader = true,
}: {
  caption: string;
  head: string[];
  rows: ReactNode[][];
  /** Render the first cell of each row as a row header. */
  firstColHeader?: boolean;
}) {
  return (
    <figure className="article-table">
      <div className="article-table-scroll" role="region" aria-label={caption} tabIndex={0}>
        <table>
          <caption>{caption}</caption>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) =>
                  j === 0 && firstColHeader ? (
                    <th key={j} scope="row">
                      {c}
                    </th>
                  ) : (
                    <td key={j}>{c}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

/** A tick-box style checklist (visual only — not a form). */
export function Checklist({ items }: { items: ReactNode[] }) {
  return (
    <ul className="article-checklist">
      {items.map((it, i) => (
        <li key={i}>{it}</li>
      ))}
    </ul>
  );
}

/** A short highlighted aside inside the body (a caution, a tip). */
export function Aside({ label, children }: { label: string; children: ReactNode }) {
  return (
    <aside className="article-aside" aria-label={label}>
      <p className="article-aside-label">{label}</p>
      <div>{children}</div>
    </aside>
  );
}

/** Contextual link to a service or industry page (descriptive anchor text is passed as children). */
export function SiteLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href}>{children}</Link>;
}

/** External link to a source (opens in a new tab). */
export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

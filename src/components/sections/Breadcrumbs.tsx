import Link from "next/link";

export type Crumb = { label: string; href?: string };

/**
 * Mono breadcrumb trail. The last item (no href) is the current page. Pair with breadcrumbSchema()
 * from lib/seo.ts for the JSON-LD. Used by PageHero's `crumbs` and usable on its own.
 */
export function Breadcrumbs({ crumbs, className = "" }: { crumbs: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-label text-[13px] text-muted">
        {crumbs.map((c, i) => (
          <li key={`${c.label}-${i}`} className="flex items-center gap-2">
            {i > 0 && (
              <span aria-hidden className="text-ink/30">
                /
              </span>
            )}
            {c.href ? (
              <Link href={c.href} className="-my-1.5 inline-flex min-h-11 items-center transition-colors hover:text-green">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-dark-green">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

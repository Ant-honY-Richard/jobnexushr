import Link from "next/link";
import { serviceBySlug } from "@/lib/services";
import { insightBySlug, insightHref } from "@/lib/insights";
import { IconBadge } from "@/components/icons/JNIcon";
import { Shell, type Tone } from "./Shell";

/**
 * Related services (and published insight articles) for internal linking. Anchor text is descriptive:
 * the service name plus what it covers, the article title. Unpublished articles are skipped.
 */
export function RelatedLinks({
  services = [],
  articles = [],
  heading = "Related services",
  tone = "light",
  id = "related",
}: {
  /** Service slugs from lib/services.ts. */
  services?: string[];
  /** Insight slugs from lib/insights.ts. */
  articles?: string[];
  heading?: string;
  tone?: Tone;
  id?: string;
}) {
  const svc = services.map(serviceBySlug).filter((s) => s !== undefined);
  const arts = articles.map(insightBySlug).filter((a): a is NonNullable<typeof a> => Boolean(a?.published));
  if (!svc.length && !arts.length) return null;
  const dark = tone === "dark";
  return (
    <Shell tone={tone} id={id} labelledBy={`${id}-title`} rule={tone === "light"} compact>
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 id={`${id}-title`} className={`font-label text-[13px] ${dark ? "text-off-white/60" : "text-muted"}`}>
          / {heading}
        </h2>
        <Link href="/staffing" className="group inline-flex min-h-11 items-center gap-2 font-label text-[13px] text-dark-green link-underline">
          All services <span className="btn-arrow">→</span>
        </Link>
      </div>

      {svc.length > 0 && (
        <ul className={`mt-6 grid grid-cols-1 border-t sm:grid-cols-2 ${svc.length >= 3 ? "lg:grid-cols-3" : ""} ${dark ? "border-off-white/15" : "border-rule"}`}>
          {svc.map((s) => (
            <li key={s.slug} className={`border-b ${dark ? "border-off-white/15" : "border-rule"}`}>
              <Link href={s.href} className="group flex items-center gap-4 py-5 pr-4 sm:pr-8">
                <IconBadge name={s.icon} size="sm" tone={dark ? "dark" : "light"} />
                <span className="min-w-0 flex-1">
                  <span className={`block text-[16px] font-semibold leading-snug transition-colors group-hover:text-green ${dark ? "text-off-white" : "text-ink"}`}>
                    {s.name}
                  </span>
                  <span className={`block text-[13px] leading-snug ${dark ? "text-off-white/60" : "text-muted"}`}>{s.short}</span>
                </span>
                <span aria-hidden className="btn-arrow font-label text-[14px] text-green">→</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {arts.length > 0 && (
        <>
          <p className={`mt-12 font-label text-[13px] ${dark ? "text-off-white/60" : "text-muted"}`}>Further reading</p>
          <ul className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {arts.map((a) => (
              <li key={a.slug}>
                <Link
                  href={insightHref(a.slug)}
                  className={`group flex h-full flex-col justify-between gap-6 border p-6 transition-colors hover:border-green ${
                    dark ? "border-off-white/15" : "border-rule bg-white"
                  }`}
                >
                  <span>
                    <span className="font-label text-[12px] text-dark-green">Insight</span>
                    <span className={`editorial mt-3 block text-[1.3rem] leading-[1.12] tracking-[-0.02em] ${dark ? "text-off-white" : "text-ink"}`}>{a.title}</span>
                    <span className={`mt-2 block text-[14px] leading-relaxed ${dark ? "text-off-white/60" : "text-muted"}`}>{a.short}</span>
                  </span>
                  <span className="font-label text-[13px] text-dark-green">
                    Read the article <span className="btn-arrow inline-block">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </Shell>
  );
}

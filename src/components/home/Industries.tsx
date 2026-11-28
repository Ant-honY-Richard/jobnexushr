import Image from "next/image";
import Link from "next/link";
import { INDUSTRY_PAGES } from "@/lib/industries";
import { Lead, SectionTitle, Shell } from "@/components/sections";

/** Home-only copy per deep industry page: the situation in one line. */
const DETAIL: Record<string, string> = {
  "warehousing-logistics": "For warehouses and distribution centres anywhere in India, where volumes move with orders.",
  "ecommerce-quick-commerce": "For dark stores and fulfilment centres that grow for sale days and come back down afterwards.",
  retail: "For store openings and festive seasons, in one city or across several.",
};

/** Home-only photos (owner images 2026-11-20). The Industries menu keeps its own people photos (lib/industries.ts). */
const PHOTO: Record<string, { src: string; alt: string; focus: string }> = {
  "warehousing-logistics": {
    src: "/visuals/home-industry-warehouse.webp",
    alt: "Warehouse staff in hi-vis vests scanning and checking stock while a forklift moves pallets between tall racks",
    focus: "50% 50%",
  },
  "ecommerce-quick-commerce": {
    src: "/visuals/home-industry-darkstore.webp",
    alt: "Dark-store staff packing online grocery orders into paper bags beside green picking baskets",
    focus: "62% 40%",
  },
  retail: {
    src: "/visuals/home-industry-retail.webp",
    alt: "A store associate in a blue polo stocking cereal boxes on a supermarket shelf",
    focus: "45% 35%",
  },
};

/**
 * The three industries with their own deep page (lib/industries.ts) as photo cards (home-only photos in PHOTO),
 * plus one line to the /industries hub for every other sector.
 */
export function Industries() {
  return (
    <Shell tone="tint" id="industries" labelledBy="industries-title">
      <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-8">
        <SectionTitle id="industries-title" className="lg:col-span-6">
          Built for sites where the shift can&apos;t wait.
        </SectionTitle>
        <Lead className="lg:col-span-5 lg:col-start-8 lg:self-end">
          We focus on frontline roles for operations teams across India: the people who keep a warehouse, a dark store
          or a shop floor running every shift.
        </Lead>
      </div>

      <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-14 lg:gap-8">
        {INDUSTRY_PAGES.map((ind) => (
          <li key={ind.slug}>
            <Link href={ind.href} className="group flex h-full flex-col">
              <span className="relative block aspect-[16/9] overflow-hidden md:aspect-[4/3] rounded-[14px] bg-green/10">
                <Image
                  src={PHOTO[ind.slug]?.src ?? ind.image.src}
                  alt={PHOTO[ind.slug]?.alt ?? ind.image.alt}
                  fill
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  style={{ objectPosition: PHOTO[ind.slug]?.focus }}
                />
              </span>
              <span className="mt-5 block text-[22px] font-semibold leading-snug tracking-[-0.02em] text-ink underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-green lg:text-[24px]">
                {ind.name}
              </span>
              <span className="mt-1.5 block font-label text-[14px] text-dark-green">{ind.short}</span>
              <span className="mt-3 block max-w-[46ch] text-[15px] leading-relaxed text-ink/70">{DETAIL[ind.slug]}</span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-10 flex flex-col gap-1 border-t border-rule pt-6 text-[15px] text-muted sm:flex-row sm:items-center sm:gap-3">
        <span>Hiring in manufacturing, IT, healthcare or another sector?</span>
        <Link href="/industries" className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-green/50 underline-offset-4 hover:text-dark-green">
          See all the industries we hire for
        </Link>
      </p>
    </Shell>
  );
}

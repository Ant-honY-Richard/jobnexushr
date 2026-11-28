import Image from "next/image";

/**
 * Direct clients — Pronto, Elastic Run and Paytm (added 2026-11-21) with the claim "direct client", in a compact
 * server-rendered row. Logos are official files supplied by the owner (/public/clients/). Grey-until-hover
 * applies only on devices that can hover (.client-logos in globals.css); touch screens show full colour.
 */
const CLIENTS = [
  { name: "Pronto", src: "/clients/pronto-tile.webp", width: 800, height: 800, className: "h-12 w-12 rounded-[12px] lg:h-14 lg:w-14" },
  { name: "Elastic Run", src: "/clients/elasticrun.svg", width: 169, height: 37, className: "h-8 w-auto lg:h-10" },
  { name: "Paytm", src: "/clients/paytm.webp", width: 640, height: 201, className: "h-7 w-auto lg:h-9" },
];

export function Clients() {
  return (
    <section aria-labelledby="clients-title" className="border-y border-rule bg-off-white py-10 lg:py-12">
      <div className="mx-auto flex flex-col gap-8 px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-10" style={{ maxWidth: "1480px" }}>
        <div className="max-w-md">
          <h2 id="clients-title" className="editorial text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.1] tracking-[-0.03em] text-ink">
            Direct clients, named openly.
          </h2>
        </div>
        <ul aria-label="Direct clients" className="client-logos grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:flex sm:gap-x-16 lg:gap-x-20">
          {CLIENTS.map((c) => (
            <li key={c.name} className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Image src={c.src} alt={`${c.name} logo`} width={c.width} height={c.height} className={`${c.className} object-contain`} />
              <span className="client-caption font-label text-[14px] text-muted">{c.name}, direct client</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

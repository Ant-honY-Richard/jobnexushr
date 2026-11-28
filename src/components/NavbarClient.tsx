"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { usePresence } from "@/lib/use-presence";
import { cn } from "@/lib/cn";
import { CONTACT } from "@/lib/site";
// Logo stays a client import: its vector then ships once in the cached JS, not in every page's RSC payload.
import { Logo } from "./Logo";

type Mega = "services" | "industries";
type NavItem = { label: string; short?: string; href: string; mega?: Mega };

/** Desktop bar (the logo is the link home). `short` is the label used between 1280 and 1535px. */
const NAV: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/staffing", mega: "services" },
  { label: "Industries", href: "/industries", mega: "industries" },
  { label: "Employers", href: "/employers" },
  { label: "Candidates", href: "/candidates" },
  { label: "Insights", href: "/insights" },
];

// Mobile / tablet menu: Home first, and the job board.
const MOBILE_NAV: NavItem[] = [{ label: "Home", href: "/" }, ...NAV, { label: "Jobs", href: "/jobs" }];

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
const servicesActive = (pathname: string, hrefs: string[]) => hrefs.some((h) => isActive(pathname, h)) || pathname === "/staffing";

export type NavbarSlots = {
  /** desktop mega panels (server-rendered, NavPanels.tsx) */
  panels: Record<Mega, ReactNode>;
  /** mobile menu group lists (server-rendered <li> items) */
  mobileLinks: Record<Mega, ReactNode>;
  /** service page hrefs, for the active state of "Services" */
  serviceHrefs: string[];
};

/** The interactive header (client). Content that never changes comes in as server-rendered props. */
export function NavbarClient({ panels, mobileLinks, serviceHrefs }: NavbarSlots) {
  const megaActive = (p: string, m: Mega) => (m === "services" ? servicesActive(p, serviceHrefs) : isActive(p, "/industries"));
  /** Delegated close: any internal link click inside a panel/menu closes it (the links have no handlers). */
  const onLink = (close: () => void) => (e: React.MouseEvent) => {
    const a = (e.target as Element).closest("a");
    if (a && a.getAttribute("href")?.startsWith("/")) close();
  };
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false); // mobile menu
  const [mega, setMega] = useState<Mega | null>(null); // open desktop panel
  const [mobileOpen, setMobileOpen] = useState<Mega | null>(null); // expanded group in the mobile menu
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  // CSS enter/exit (replaced motion's AnimatePresence): each layer stays mounted while it animates out.
  const megaP = usePresence(mega !== null, 280);
  const [shownMega, setShownMega] = useState<Mega | null>(mega);
  if (mega && mega !== shownMega) setShownMega(mega);
  const menuP = usePresence(open, 300);
  const groupP = usePresence(mobileOpen !== null, 300);
  const [shownGroup, setShownGroup] = useState<Mega | null>(mobileOpen);
  if (mobileOpen && mobileOpen !== shownGroup) setShownGroup(mobileOpen);

  // Close menus whenever the route changes (state adjusted during render).
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
    setMega(null);
  }

  const openMega = useCallback((m: Mega) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMega(m);
  }, []);
  const keepMega = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);
  const closeMegaSoon = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMega(null), 160);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Desktop panel: Esc and outside click close it.
  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMega(null);
    const onDown = (e: PointerEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) setMega(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [mega]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtnRef.current?.focus(); // return focus to the toggle (WCAG 2.4.3)
        return;
      }
      // Focus trap: Tab / Shift+Tab cycle through the menu button and the menu's own links and buttons.
      if (e.key !== "Tab" || !menuRef.current || !menuBtnRef.current) return;
      const items = [
        menuBtnRef.current,
        ...menuRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])"),
      ];
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      const inside = active !== null && items.includes(active);
      if (e.shiftKey && (active === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Visible in the server HTML (no JS-gated fade-in), so the navigation never waits for hydration. */}
      <header
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 lg:px-6 lg:pt-4"
      >
        <div ref={barRef} className="relative mx-auto" style={{ maxWidth: "1480px" }} onPointerLeave={(e) => e.pointerType === "mouse" && closeMegaSoon()}>
          {/* The bar */}
          <div
            className={cn(
              "flex h-16 items-center justify-between gap-4 rounded-2xl border px-3 transition-all duration-500 sm:px-4 lg:h-[72px] lg:px-5",
              scrolled || mega || open
                ? "border-rule bg-white/95 shadow-[0_18px_40px_-26px_rgba(4,46,39,0.45)] backdrop-blur-md"
                : "border-white/60 bg-white/70 shadow-[0_10px_30px_-24px_rgba(4,46,39,0.4)] backdrop-blur-md"
            )}
          >
            <Link href="/" aria-label="Job Nexus HR Home" className="group flex shrink-0 items-center" data-cursor="link">
              <div className="h-11 lg:h-12">
                <Logo priority />
              </div>
              {/* Wordmark beside the logo */}
              <span className="ml-3 text-[18px] font-medium leading-none tracking-[-0.02em] text-ink sm:text-[19px] lg:hidden xl:block 2xl:text-[21px]">
                Job Nexus HR
              </span>
            </Link>

            <nav className="hidden h-full items-stretch gap-0.5 lg:flex xl:gap-1" aria-label="Main">
              {NAV.map((item) => {
                const active = item.mega ? megaActive(pathname, item.mega) : isActive(pathname, item.href);
                const base = cn(
                  "relative flex items-center gap-1.5 rounded-lg px-3 text-[15px] font-medium transition-colors duration-300 hover:text-green",
                  active || (item.mega && mega === item.mega) ? "text-dark-green" : "text-ink/80"
                );
                const underline = active && (
                  <span className="absolute inset-x-3 bottom-0 h-[3px] rounded-t-full bg-green" aria-hidden />
                );
                const label = item.short ? (
                  <>
                    <span className="2xl:hidden">{item.short}</span>
                    <span className="hidden 2xl:inline">{item.label}</span>
                  </>
                ) : (
                  item.label
                );
                if (item.mega) {
                  // The label goes to the hub page; the chevron (or hovering) opens its panel.
                  const m = item.mega;
                  const isOpen = mega === m;
                  return (
                    <div
                      key={item.href}
                      className={cn(base, "gap-0 pr-1")}
                      onPointerEnter={(e) => e.pointerType === "mouse" && openMega(m)}
                    >
                      <Link
                        href={item.href}
                        aria-current={pathname === item.href ? "page" : undefined}
                        className="flex h-full items-center"
                        data-cursor="link"
                      >
                        {label}
                      </Link>
                      <button
                        type="button"
                        aria-label={`${isOpen ? "Hide" : "Show"} ${item.label.toLowerCase()} menu`}
                        aria-expanded={isOpen}
                        aria-controls={`${m}-panel`}
                        onClick={() => setMega((cur) => (cur === m ? null : m))}
                        className="ml-0.5 grid h-8 w-7 place-items-center rounded-md hover:bg-green/10"
                      >
                        <svg viewBox="0 0 12 12" className={cn("h-3 w-3 transition-transform duration-300", isOpen && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                          <path d="M2.5 4.5 6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      {underline}
                    </div>
                  );
                }
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onPointerEnter={(e) => e.pointerType === "mouse" && mega !== null && closeMegaSoon()}
                    data-cursor="link"
                    className={base}
                  >
                    {label}
                    {underline}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={`tel:${CONTACT.tel}`}
                className="group mr-1 hidden items-center gap-2.5 rounded-xl px-2 py-2 text-[15px] font-medium text-ink transition-colors hover:text-green xl:inline-flex"
                aria-label={`Call us on ${CONTACT.phone}`}
              >
                <span className="grid h-9 w-9 place-items-center rounded-full bg-green/10 text-[#0E956A] transition-colors group-hover:bg-green group-hover:text-white">
                  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M6.6 3.5h2.6l1.3 3.6-1.8 1.2a11 11 0 0 0 5 5l1.2-1.8 3.6 1.3v2.6a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />
                  </svg>
                </span>
                <span className="whitespace-nowrap">{CONTACT.phone}</span>
              </a>
              <Link
                href="/contact"
                className="group hidden items-center gap-2.5 rounded-xl bg-forest px-5 py-3 text-[15px] font-medium text-off-white transition-colors duration-500 hover:bg-green md:inline-flex"
                data-cursor="cta"
              >
                Tell us what you need
              </Link>

              <button
                ref={menuBtnRef}
                onClick={() => setOpen(!open)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="relative grid h-11 w-11 place-items-center rounded-xl transition-colors hover:bg-green/10 lg:hidden"
                data-cursor="link"
              >
                <span className={cn("absolute h-[1.5px] w-5 rounded bg-ink transition-transform duration-500", open ? "rotate-45" : "-translate-y-1.5")} />
                <span className={cn("absolute h-[1.5px] w-5 rounded bg-ink transition-opacity duration-300", open ? "opacity-0" : "opacity-100")} />
                <span className={cn("absolute h-[1.5px] w-5 rounded bg-ink transition-transform duration-500", open ? "-rotate-45" : "translate-y-1.5")} />
              </button>
            </div>
          </div>

          {/* Desktop mega panel */}
          {megaP.mounted && shownMega && (
            <div
              key={shownMega}
              id={`${shownMega}-panel`}
              data-closing={megaP.closing ? "" : undefined}
              onPointerEnter={(e) => e.pointerType === "mouse" && keepMega()}
              onClick={onLink(() => setMega(null))}
              className="jn-panel absolute inset-x-0 top-full hidden pt-2 lg:block"
            >
              {panels[shownMega]}
            </div>
          )}
        </div>
      </header>

      {/* Mobile / tablet menu */}
      {menuP.mounted && (
          <div
            ref={menuRef}
            data-closing={menuP.closing ? "" : undefined}
            className="jn-menu fixed inset-0 z-40 overflow-y-auto bg-off-white"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="flex min-h-full flex-col px-6 pb-10 pt-28">
              <nav className="space-y-0" aria-label="Mobile">
                {MOBILE_NAV.map((item, i) => {
                  const active = item.mega ? megaActive(pathname, item.mega) : isActive(pathname, item.href);
                  const group = item.mega;
                  const expanded = group !== undefined && mobileOpen === group;
                  // Rendered while open, and while it animates closed (unless another group took over).
                  const shown = expanded || (group !== undefined && groupP.closing && shownGroup === group);
                  return (
                    <div
                      key={item.href}
                      style={{ animationDelay: `${50 + i * 40}ms` }}
                      className="jn-menu-item border-b border-rule"
                    >
                      {group ? (
                        <>
                          <button
                            type="button"
                            aria-expanded={expanded}
                            aria-controls={`mobile-${group}`}
                            onClick={() => setMobileOpen((v) => (v === group ? null : group))}
                            className="flex w-full items-center justify-between py-4 text-left"
                          >
                            <span className={cn("text-[26px] font-medium tracking-[-0.02em]", active ? "text-green" : "text-ink")}>
                              {item.label}
                            </span>
                            <span className={cn("grid h-9 w-9 place-items-center rounded-full bg-green/10 text-green transition-transform duration-300", expanded && "rotate-180")}>
                              <svg viewBox="0 0 12 12" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                                <path d="M2.5 4.5 6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </span>
                          </button>
                          {shown && (
                            <div className="jn-accordion" data-closing={expanded ? undefined : ""}>
                              <ul id={`mobile-${group}`} onClick={onLink(() => setOpen(false))}>
                                {mobileLinks[group]}
                              </ul>
                            </div>
                          )}
                        </>
                      ) : (
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setOpen(false)}
                          className="flex items-center justify-between py-4"
                        >
                          <span className={cn("text-[26px] font-medium tracking-[-0.02em] transition-colors hover:text-green", active ? "text-green" : "text-ink")}>
                            {item.label}
                          </span>
                        </Link>
                      )}
                    </div>
                  );
                })}
              </nav>
              <div className="mt-auto flex flex-col gap-3 pt-10">
                <a
                  href={`tel:${CONTACT.tel}`}
                  className="flex items-center justify-center gap-2 rounded-xl border border-green/40 bg-white px-5 py-4 text-[15px] font-medium text-ink"
                >
                  Call {CONTACT.phone}
                </a>
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-forest px-5 py-4 text-[15px] font-medium text-off-white"
                >
                  Tell us what you need
                </Link>
                <p className="text-center font-label text-[13px] text-muted">
                  Better Talent · Brighter Futures
                </p>
              </div>
            </div>
          </div>
      )}
    </>
  );
}

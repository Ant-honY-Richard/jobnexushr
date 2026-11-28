import { NavbarClient } from "./NavbarClient";
import { IndustriesPanel, MobileGroupLinks, ServicesPanel } from "./NavPanels";
import { SERVICES } from "@/lib/services";

/**
 * Site header. Server wrapper (2026-11-17): renders the static parts — Services/Industries mega panels,
 * mobile group lists — on the server and passes them to the interactive `NavbarClient`, which keeps all the
 * behaviour (scroll state, hover/click panels, Esc/outside click, mobile menu with focus trap).
 */
export function Navbar() {
  return (
    <NavbarClient
      panels={{ services: <ServicesPanel />, industries: <IndustriesPanel /> }}
      mobileLinks={{ services: <MobileGroupLinks group="services" />, industries: <MobileGroupLinks group="industries" /> }}
      serviceHrefs={SERVICES.map((s) => s.href)}
    />
  );
}

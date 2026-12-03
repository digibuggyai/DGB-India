import { getSiteSettings } from "@/lib/content";
import { getIndustriesNav, getInfraNavTree } from "@/lib/nav-data";
import { HeaderClient } from "./HeaderClient";

export async function Header() {
  const [settings, industries, infraGroups] = await Promise.all([
    getSiteSettings(),
    getIndustriesNav(),
    getInfraNavTree(),
  ]);

  return (
    <>
      <div className="hidden bg-ink-900 text-ink-muted sm:block">
        <div className="container-page flex h-9 items-center justify-between text-xs">
          <span>Infrastructure solutions for demanding workloads &middot; India</span>
          <span className="flex items-center gap-4">
            {settings?.contact?.phone ? (
              <a href={`tel:${settings.contact.phone.replace(/[^+0-9]/g, "")}`} className="transition-colors hover:text-white">
                {settings.contact.phone}
              </a>
            ) : null}
            <a
              href={`mailto:${settings?.contact?.email || "sales@dgbindia.com"}`}
              className="transition-colors hover:text-white"
            >
              {settings?.contact?.email || "sales@dgbindia.com"}
            </a>
            <span className="uppercase tracking-[0.16em] text-[#b06f79]">Enterprise support 24&times;7</span>
          </span>
        </div>
      </div>
      <HeaderClient
        siteName={settings?.siteName || "Digibuggy Enterprise"}
        industries={industries}
        infraGroups={infraGroups}
      />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for doesn't exist. Browse our infrastructure, industries and resources instead.",
  robots: { index: false, follow: true },
};

const LINKS = [
  { href: "/infrastructure", label: "Infrastructure", desc: "NAS, storage, servers, workstations and networking." },
  { href: "/nas-config", label: "NAS Configurator", desc: "Size and price a NAS in two minutes." },
  { href: "/industries", label: "Industries", desc: "How we support AEC, VFX, AI and finance teams." },
  { href: "/resources/blog", label: "Blog", desc: "Guides on RAID, capacity planning and storage." },
];

export default function NotFound() {
  return (
    <section className="border-b border-border py-20 sm:py-28">
      <div className="container-page max-w-3xl">
        <Eyebrow>404</Eyebrow>
        <h1 className="font-display mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          We couldn&rsquo;t find that page.
        </h1>
        <p className="mt-4 max-w-xl text-muted">
          The address may be mistyped, or the page may have moved. Here are the places people usually want.
        </p>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="block h-full rounded-lg border border-border bg-background p-5 transition-colors hover:border-accent"
              >
                <span className="font-display block text-lg font-bold tracking-tight text-foreground">{l.label}</span>
                <span className="mt-1 block text-sm text-muted">{l.desc}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/request-a-solution" variant="secondary">
            Talk to an expert
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

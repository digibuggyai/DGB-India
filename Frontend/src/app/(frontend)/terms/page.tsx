import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { getSiteSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "The terms that apply to using the DGB India website, including how our published prices and configurator estimates should be treated.",
};

const UPDATED = "3 December 2026";

export default async function TermsPage() {
  const settings = await getSiteSettings();
  const email = settings?.contact?.email || "sales@dgbindia.com";

  return (
    <section className="border-b border-border py-16 sm:py-20">
      <div className="container-page max-w-3xl">
        <Eyebrow>Legal</Eyebrow>
        <h1 className="font-display mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Terms of Use</h1>
        <p className="mt-3 text-sm text-muted">Last updated {UPDATED}</p>

        <div className="prose prose-lg mt-10 max-w-none prose-headings:font-display prose-headings:tracking-tight prose-h2:mt-10 prose-h2:text-2xl prose-a:font-medium">
          <p>These terms apply when you use www.dgbindia.com. If you do not accept them, please do not use the site.</p>

          <h2>Estimates are not quotations</h2>
          <p>
            The NAS configurator produces an indicative estimate from our current price list. It is not an offer and not
            a formal quotation. Prices, availability and specifications are confirmed only in a written quotation issued
            by our sales team, and can change without notice.
          </p>

          <h2>Prices</h2>
          <p>
            Prices shown include GST unless stated otherwise, and apply to supply within India. Any discount code we
            issue is subject to the terms given with it and may be withdrawn.
          </p>

          <h2>Product information</h2>
          <p>
            Specifications for third-party hardware are taken from the manufacturer and are reproduced in good faith. We
            do not warrant that they are complete or current; check the manufacturer&rsquo;s documentation before
            relying on a figure. Brand names and trademarks belong to their respective owners, and their appearance here
            does not imply endorsement.
          </p>

          <h2>Content on this site</h2>
          <p>
            The text, design and graphics on this site belong to DGB India unless marked otherwise. You may read, print
            and share pages for your own business use. Please do not republish substantial parts without asking us.
          </p>
          <p>
            Articles and guides are general information, not advice for a specific situation. Talk to us before making a
            purchasing decision based on them.
          </p>

          <h2>Acceptable use</h2>
          <p>
            Please do not attempt to disrupt the site, extract data from it in bulk, or submit false enquiries. We use
            automated checks to limit abuse of our forms.
          </p>

          <h2>Availability</h2>
          <p>
            We aim to keep the site available but do not guarantee uninterrupted access. We may change or withdraw any
            part of it at any time.
          </p>

          <h2>Liability</h2>
          <p>
            To the extent permitted by law, we are not liable for loss arising from reliance on information published on
            this site. Nothing here limits any liability that cannot lawfully be limited.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these terms: <a href={`mailto:${email}`}>{email}</a>.
          </p>
        </div>
      </div>
    </section>
  );
}

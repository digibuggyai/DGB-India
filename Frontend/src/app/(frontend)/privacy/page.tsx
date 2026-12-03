import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { getSiteSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What DGB India collects when you use this website or send an enquiry, why we collect it, how long we keep it and how to ask us to delete it.",
};

const UPDATED = "3 December 2026";

export default async function PrivacyPage() {
  const settings = await getSiteSettings();
  const email = settings?.contact?.email || "sales@dgbindia.com";

  return (
    <section className="border-b border-border py-16 sm:py-20">
      <div className="container-page max-w-3xl">
        <Eyebrow>Legal</Eyebrow>
        <h1 className="font-display mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Privacy Policy</h1>
        <p className="mt-3 text-sm text-muted">Last updated {UPDATED}</p>

        <div className="prose prose-lg mt-10 max-w-none prose-headings:font-display prose-headings:tracking-tight prose-h2:mt-10 prose-h2:text-2xl prose-a:font-medium">
          <p>
            This policy explains what this website collects, why, and what you can ask us to do about it. It covers
            www.dgbindia.com only.
          </p>

          <h2>What we collect</h2>
          <p>
            <strong>When you send an enquiry.</strong> Our enquiry and quotation forms ask for your name, company,
            email address and, optionally, your phone number, location and a description of your workload. We also
            record which page you submitted from and any campaign reference in the link, so we know how you reached us.
          </p>
          <p>
            <strong>When you use the NAS configurator.</strong> If you ask for a formal quotation, the configuration you
            built is saved alongside your enquiry so our team can quote against it. Building a configuration without
            submitting the form sends us nothing.
          </p>
          <p>
            <strong>Automatically.</strong> We use Vercel Analytics, which records page views without cookies and
            without building a profile of you across sites. Our hosting providers keep standard server logs. When you
            submit a form, your IP address is used momentarily to rate-limit abuse and to verify the anti-spam check; it
            is not stored with your enquiry.
          </p>

          <h2>Anti-spam checks</h2>
          <p>
            Forms are protected by Cloudflare Turnstile, which confirms you are a person rather than a script. Cloudflare
            receives your IP address and basic browser information for that check. We also measure how long the form was
            open and include a hidden field that only automated scripts fill in.
          </p>

          <h2>Storage on your device</h2>
          <p>
            We do not use advertising or tracking cookies. The consultation offer remembers in your browser&rsquo;s local
            storage that it has been shown, so it does not reappear on every page. Clearing your browser data removes it.
          </p>

          <h2>Who can see your data</h2>
          <p>
            Enquiries are stored in our own content system and are visible to DGB India staff who handle sales and
            support. We use Vercel for website hosting, Railway for our application and database hosting, and Cloudflare
            for the anti-spam check. We do not sell your data, and we do not share it for advertising.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep enquiries for as long as we have a business relationship with you or a live opportunity, and for a
            reasonable period afterwards for our records. Ask us and we will delete yours sooner.
          </p>

          <h2>Your choices</h2>
          <p>
            You can ask us what we hold about you, ask for it to be corrected, or ask for it to be deleted. Write to{" "}
            <a href={`mailto:${email}`}>{email}</a> and we will respond.
          </p>

          <h2>Changes</h2>
          <p>
            If we change how we handle your data, we will update this page and the date above.
          </p>
        </div>
      </div>
    </section>
  );
}

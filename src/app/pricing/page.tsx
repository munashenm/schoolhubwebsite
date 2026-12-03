import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { FinalCta, JsonLd, PageHero } from "@/components/ui/PagePrimitives";
import { Container, Section } from "@/components/ui/Section";
import { siteConfig } from "@/lib/config";
import { defaultDescriptions, pageMeta } from "@/lib/pages";
import { breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "Pricing",
  defaultDescriptions.pricing,
  "/pricing",
);

export default function PricingPage() {
  const { pricing } = siteConfig;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ])}
      />
      <PageHero
        eyebrow="Pricing"
        title="R7 per active learner"
        description="One standard price for South African schools, colleges and training institutions."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Pricing" },
        ]}
      />

      <Section>
        <Container className="max-w-3xl">
          <article className="rounded-xl border border-border bg-surface p-6 sm:p-8">
            <p className="text-sm font-medium text-brand">Standard</p>
            <p className="mt-4 font-display text-4xl font-semibold text-ink">
              {pricing.currencySymbol}
              {pricing.pricePerLearner}
              <span className="ml-2 text-sm font-sans font-normal text-muted">
                {pricing.billingPeriod}
              </span>
            </p>
            <p className="mt-4 text-sm text-muted">{pricing.disclaimer}</p>
            <p className="mt-4 rounded-md bg-background px-4 py-3 text-sm text-ink">
              {pricing.exampleLearners} active learners = {pricing.exampleMonthlyLabel} per
              month, excluding VAT.
            </p>
            <ul className="mt-6 space-y-2.5">
              {pricing.included.map((feature) => (
                <li key={feature} className="text-sm text-ink-soft">
                  · {feature}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/demo">Request a Demo</Button>
              <Button href="/contact" variant="secondary">
                Contact sales
              </Button>
            </div>
          </article>

          <article className="mt-6 rounded-xl border border-border bg-background p-6 sm:p-8">
            <p className="text-sm font-medium text-muted">Not included yet</p>
            <h2 className="mt-2 text-xl font-semibold text-ink">Smart Campus</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              An upcoming optional solution for physical smart cards, RFID or NFC
              attendance, staff biometrics, and parent arrival and departure
              notices. Equipment supply is through Urban Focus. Installation and
              technical support are through IT Guy Solutions. These hardware
              features are not operational yet.
            </p>
            <p className="mt-3 text-sm text-ink-soft">
              Printable QR learner cards are included now. They are not the
              planned physical card.
            </p>
            <div className="mt-6">
              <Button href="/contact?topic=smart-campus" variant="secondary">
                Register interest
              </Button>
            </div>
          </article>

          {pricing.showContactForVolume ? (
            <p className="mt-6 text-sm text-muted">{pricing.volumeNote}</p>
          ) : null}
        </Container>
      </Section>

      <FinalCta />
    </>
  );
}

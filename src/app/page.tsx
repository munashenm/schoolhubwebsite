import { Hero, ProductAreasSection } from "@/components/home/Hero";
import { DifferentiationSection } from "@/components/home/DifferentiationSection";
import { ScreenshotGallery } from "@/components/home/ScreenshotGallery";
import {
  AdmissionsSection,
  AttendanceSpotlight,
  FinanceSpotlight,
  MultiCampusSpotlight,
  ReportingSpotlight,
} from "@/components/home/AdmissionsSection";
import { PortalsSection } from "@/components/home/PortalsSection";
import { SuperAdminSection } from "@/components/home/SuperAdminSection";
import { SolutionsPreview } from "@/components/home/SolutionsPreview";
import { InternationalSection } from "@/components/home/InternationalSection";
import { IntegrationsOptionalSection } from "@/components/home/IntegrationsOptionalSection";
import {
  CyberDevelopersSection,
  SecurityPreview,
} from "@/components/home/SecurityCyber";
import { TrustMarkets } from "@/components/home/TrustMarkets";
import { FinalCta, JsonLd } from "@/components/ui/PagePrimitives";
import { Button } from "@/components/ui/Button";
import {
  Container,
  Section,
  SectionHeading,
} from "@/components/ui/Section";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { siteConfig } from "@/lib/config";
import { Cloud, Monitor, School } from "lucide-react";
import { faqJsonLd } from "@/lib/seo";

const homeFaqs = [
  {
    question: "What is SchoolHub SA?",
    answer:
      "SchoolHub SA is a platform for South African schools, colleges and training institutions. It covers admissions, learners, academics, attendance, fees, communication and administration.",
  },
  {
    question: "Is SchoolHub only for South African schools?",
    answer:
      "SchoolHub SA is positioned for South African schools, colleges, TVETs and training centres.",
  },
  {
    question: "Does SchoolHub include finance and payroll?",
    answer:
      "Yes. Fee invoices, receipts, online card payments when the school enables them, and HR and payroll are in the product. Smart Campus hardware is an upcoming option and is not operational yet.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(homeFaqs)} />
      <Hero />
      <TrustMarkets />
      <DifferentiationSection />
      <ProductAreasSection />

      <AdmissionsSection />
      <AttendanceSpotlight />
      <FinanceSpotlight />
      <ReportingSpotlight />
      <MultiCampusSpotlight />

      <PortalsSection />
      <SuperAdminSection />

      <Section tone="surface">
        <Container className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            title="Administration that fits your institution"
            description="Configure academic years, programmes or grades, users and modules around how your school or college actually operates — without forcing one country’s model onto every campus."
          />
          <div className="rounded-xl border border-border bg-background p-6">
            <p className="text-sm text-muted">
              From single campuses to multi-site groups, SchoolHub keeps
              administration, academics and reporting in one place — with
              Cyber Developers available for custom modules and SLA-backed
              support.
            </p>
            <div className="mt-5">
              <Button href="/features#security" variant="secondary">
                Explore administration &amp; security
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <SolutionsPreview />
      <InternationalSection />

      <Section>
        <Container>
          <div className="max-w-3xl">
            <SectionHeading
              eyebrow="Cloud access"
              title="Work from campus or home"
              description="SchoolHub is used in a browser. It is hosted for the institution, so teams are not tied to one office computer or a school server room."
            />
            <div className="mt-8">
              <Button href={siteConfig.cta.primary.href}>
                {siteConfig.cta.primary.label}
              </Button>
            </div>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              {
                icon: Monitor,
                title: "Browser access",
                text: "Staff, learners and parents sign in from a browser at campus or at home.",
              },
              {
                icon: Cloud,
                title: "Hosted platform",
                text: "SchoolHub is hosted for the institution. There is no school server room to maintain.",
              },
              {
                icon: School,
                title: "One institution record",
                text: "The college or school works from its own record, with roles deciding who can open it.",
              },
            ].map((point) => (
              <li key={point.title} className="rounded-xl border border-border bg-surface p-4">
                <point.icon className="h-5 w-5 text-brand" aria-hidden />
                <h3 className="mt-3 text-sm font-semibold text-ink">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{point.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section id="mobile" tone="surface">
        <Container className="grid gap-8 rounded-2xl border border-border bg-background p-8 lg:grid-cols-12 lg:p-10">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-brand">SchoolHub Mobile</p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-ink">
              SchoolHub on Google Play
            </h2>
            <p className="mt-4 max-w-2xl text-muted">
              The published Android app opens the SchoolHub site for staff,
              learners and parents. The same portals remain available in a
              mobile browser. An iOS app is not published.
            </p>
            <div className="mt-6">
              <StoreBadges />
            </div>
          </div>
          <div className="flex flex-col items-start justify-end gap-3 lg:col-span-5 lg:items-end">
            <Button href="/modules" variant="secondary">
              View all modules
            </Button>
          </div>
        </Container>
      </Section>

      <ScreenshotGallery />
      <IntegrationsOptionalSection />
      <SecurityPreview />

      <Section tone="surface">
        <Container>
          <SectionHeading
            eyebrow="Support"
            title={siteConfig.sla.headline}
            description={siteConfig.sla.description}
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={siteConfig.sla.cta.href}>
              {siteConfig.sla.cta.label}
            </Button>
            <Button href="/support" variant="secondary">
              Support &amp; SLA overview
            </Button>
          </div>
        </Container>
      </Section>

      <CyberDevelopersSection />
      <FinalCta />
    </>
  );
}

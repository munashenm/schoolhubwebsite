import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { FeatureList, FinalCta, JsonLd, PageHero } from "@/components/ui/PagePrimitives";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { pageMeta } from "@/lib/pages";
import { breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "Multi-Campus Management",
  "Planned multi-campus management for school and college groups. Campus records exist today. Group-wide administration and consolidated reporting are not a finished screen.",
  "/solutions/multi-campus",
);

const capabilities = [
  "More than one campus on an institution record, which exists today",
  "Learners, staff and classes linked to a campus, which exists today",
  "Campus administrators with access limited to one campus — planned",
  "Timetables, fees and attendance reported per campus — planned",
  "Consolidated reporting for a head office — planned",
];

export default function MultiCampusPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
          { name: "Multi-Campus", path: "/solutions/multi-campus" },
        ])}
      />
      <PageHero
        eyebrow="Solutions · Multi-campus"
        title="Multi-campus management for school and college groups"
        description="An institution can already record more than one campus. A head-office view across every campus, with campus-limited administrators, is planned."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Solutions", href: "/solutions" },
          { label: "Multi-Campus" },
        ]}
      />
      <Section>
        <Container>
          <div className="mb-6">
            <StatusBadge status="planned" />
          </div>
          <div className="grid gap-10 lg:grid-cols-2">
            <SectionHeading
              title="One organisation. Multiple campuses."
              description="The list below separates what an institution can record now from the group administration that is still planned."
            />
            <div>
              <FeatureList items={capabilities} />
              <p className="mt-6 text-sm text-muted-soft">
                Multi-campus management is on the SchoolHub product roadmap.
                Speak to us about timelines for your organisation.
              </p>
              <div className="mt-6">
                <Button href="/demo">Request a Demo</Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>
      <FinalCta title="Discuss multi-campus SchoolHub for your group" />
    </>
  );
}

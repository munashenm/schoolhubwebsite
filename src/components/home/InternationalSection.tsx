import {
  Container,
  Section,
  SectionHeading,
} from "@/components/ui/Section";
import { siteConfig } from "@/lib/config";

const configurable = [
  "Academic years",
  "Grades",
  "Classes",
  "Terms",
  "Semesters",
  "Subjects",
  "Assessment structures",
  "Reporting formats",
  "User roles",
];

export function InternationalSection() {
  return (
    <Section>
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow="South Africa"
            title="Schools, colleges and training centres"
            description="SchoolHub is configured for South African institutions: CAPS and NSC schools, colleges and TVETs, and training centres, with ZAR fees and POPIA-conscious administration."
          />
          <div>
            <p className="text-sm leading-relaxed text-muted">
              Academic years, grades, terms and assessment structures can be
              set for the institution. This is not a claim that every provincial
              regulation is already integrated.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {configurable.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-ink-soft"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {siteConfig.markets.display.map((market) => (
                <div
                  key={market}
                  className="rounded-lg border border-border bg-surface px-3 py-3 text-sm font-medium text-ink"
                >
                  {market}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

import { ClipboardList, KeyRound, Shield, Building2 } from "lucide-react";
import { FeatureSpotlight } from "@/components/home/FeatureSpotlight";
import { Button } from "@/components/ui/Button";
import { FeatureList } from "@/components/ui/PagePrimitives";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { admissionsFeatures } from "@/lib/content";
import { screenshots } from "@/lib/screenshots";

export function AdmissionsSection() {
  return (
    <FeatureSpotlight
      id="admissions"
      eyebrow="Online applications"
      title="Take your admissions online"
      description="Accept applications, review documents, approve or reject applicants, and convert accepted applicants into enrolled students — without rebuilding your intake process in spreadsheets."
      items={admissionsFeatures}
      screenshot={screenshots.applications}
      tone="surface"
    />
  );
}

const attendanceItems = [
  "Daily learner attendance",
  "Class attendance registers",
  "Late arrivals and absences",
  "Attendance history by learner",
  "Attendance reporting for leadership",
  "Parent visibility where enabled",
] as const;

export function AttendanceSpotlight() {
  return (
    <FeatureSpotlight
      id="attendance"
      eyebrow="Attendance"
      title="Registers that stay connected to the learner record"
      description="Capture daily and class attendance once, then use the same data for history, reporting and authorised parent visibility."
      items={attendanceItems}
      screenshot={screenshots.teacherRegister}
      tone="default"
      reverse
    />
  );
}

const financeItems = [
  "Fee structures by grade, programme or student",
  "Student balances, statements and receipts",
  "Outstanding fees and payment tracking",
  "Fee reminders by email and SMS",
  "Institution finance dashboards",
  "Payroll and HR workflows as modules grow",
] as const;

export function FinanceSpotlight() {
  return (
    <FeatureSpotlight
      id="finance"
      eyebrow="Finance & fees"
      title="Fees, invoices and payroll"
      description="Fee structures, invoices, receipts and payroll are in the product. Online card payments run when the school turns a gateway on."
      items={financeItems}
      screenshot={screenshots.analytics}
      tone="surface"
      note="Printable QR learner cards are included. Physical smart cards, RFID or NFC readers and staff biometrics are the upcoming Smart Campus option and are not operational."
    />
  );
}

const reportingItems = [
  "Learner and class performance",
  "Assessment results and academic trends",
  "Attendance by learner, class and period",
  "Admissions and enrolment reporting",
  "Administrative and campus statistics",
  "PDF exports where implemented",
] as const;

export function ReportingSpotlight() {
  return (
    <FeatureSpotlight
      id="reporting"
      eyebrow="Reporting & analytics"
      title="Reports leadership can act on"
      description="Pull academic, attendance, admissions and administrative reporting from the same operational data — instead of reconciling spreadsheets after the fact."
      items={reportingItems}
      screenshot={screenshots.results}
      tone="default"
      reverse
    />
  );
}

const multiCampusItems = [
  "An institution can record more than one campus",
  "Learners, staff and classes can be linked to a campus",
  "Organisation-wide group administration is still planned",
] as const;

const institutionPoints = [
  {
    title: "Security and audit trails",
    description:
      "Important actions are written to the institution audit log with the person, action and time. The log is an operational record. It is not a certificate of POPIA compliance.",
    icon: ClipboardList,
  },
  {
    title: "Role-based access",
    description:
      "Each account has a role, and the role decides which records it can open. A teacher does not receive the finance tools assigned to finance staff.",
    icon: KeyRound,
  },
  {
    title: "Licence grace during an interruption",
    description:
      "If the licence cannot be rechecked, the institution keeps its current licence for the configured grace period. This does not make the whole platform work offline.",
    icon: Shield,
  },
  {
    title: "Campus records",
    description:
      "A school or college can keep more than one campus on its record and attach people and classes to a campus. A group-wide super admin view is planned, not a current screen.",
    icon: Building2,
  },
] as const;

export function MultiCampusSpotlight() {
  return (
    <Section id="multi-campus" tone="soft">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Multi-campus · roadmap"
              title="Campus records now, group oversight later"
              description="An institution can record its campuses and link learners, staff and classes to one. A single group dashboard across every campus is on the roadmap."
            />
            <div className="mt-8">
              <FeatureList items={multiCampusItems} />
            </div>
            <p className="mt-5 text-xs leading-relaxed text-muted-soft">
              Discuss multi-campus timing with Cyber Developers during your demonstration.
            </p>
            <div className="mt-8">
              <Button href="/solutions/multi-campus">Explore multi-campus plans</Button>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {institutionPoints.map((point) => (
              <li key={point.title} className="rounded-xl border border-border bg-surface p-4">
                <point.icon className="h-5 w-5 text-brand" aria-hidden />
                <h3 className="mt-3 text-sm font-semibold text-ink">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{point.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}

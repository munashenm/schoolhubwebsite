/**
 * Central configuration for SchoolHub SA marketing site.
 * Update URLs, statuses, pricing and contact here — not across components.
 */

export type CapabilityStatus =
  | "available"
  | "optional"
  | "planned"
  | "coming-soon"
  | "roadmap";

export const siteConfig = {
  name: "SchoolHub SA",
  legalName: "SchoolHub SA",
  tagline: "One Platform. Your Entire Institution.",
  positioning: "Built for South African schools, colleges and training institutions.",
  description:
    "SchoolHub SA is a school, college and training-institution platform for admissions, learners, academics, attendance, fees, communication and administration.",
  primaryTerminology: "School, College & Education Management Platform",
  shortTerminology: "School & College Management Platform",
  domain: "https://schoolhubsa.co.za",
  url: "https://schoolhubsa.co.za",
  applicationUrl: "https://app.schoolhubsa.co.za",
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=za.co.schoolhubsa.app",
  locale: "en_ZA",
  logo: {
    src: "/images/branding/schoolhub-sa-logo.png",
    alt: "SchoolHub SA",
    width: 1200,
    height: 341,
  },
  email: {
    sales: "sales@cyberdevelopers.co.za",
    support: "sales@cyberdevelopers.co.za",
    general: "sales@cyberdevelopers.co.za",
  },
  phone: {
    display: "087 550 1813",
    href: "tel:+27875501813",
  },
  parentCompany: {
    name: "Cyber Developers",
    url: "https://www.cyberdevelopers.co.za",
    description:
      "Cyber Developers develops custom business applications, workflow systems, cloud platforms and digital solutions.",
  },
  social: {
    facebook: "https://www.facebook.com/people/SchoolHub-SA/61595656660767/",
    linkedin: "https://www.linkedin.com/company/145353406/",
    youtube: "https://www.youtube.com/watch?v=A-IfeK9UzDM&list=PLK-Fa1czypUk",
  },
  markets: {
    primary: ["South Africa"],
    secondary: [] as string[],
    display: ["Schools", "Colleges", "TVETs", "Training centres"],
  },
  /**
   * Feature / module status — single source of truth for marketing claims.
   * Update here when capabilities go live.
   */
  featureStatus: {
    admissions: "available",
    studentManagement: "available",
    studentCards: "available",
    academics: "available",
    timetables: "available",
    timetableAutoGenerate: "planned",
    assignments: "available",
    assessments: "available",
    studentReports: "available",
    calendarEvents: "available",
    attendance: "available",
    visitorManagement: "planned",
    communicationInApp: "available",
    sms: "available",
    email: "available",
    pushNotifications: "planned",
    whatsapp: "planned",
    studentPortal: "available",
    parentPortal: "available",
    staffPortal: "available",
    finance: "available",
    fees: "available",
    paymentGateways: "available",
    hr: "available",
    leave: "available",
    payroll: "available",
    reporting: "available",
    exportPdf: "available",
    exportExcel: "planned",
    exportCsv: "planned",
    administration: "available",
    rbac: "available",
    superAdmin: "available",
    multiCampus: "planned",
    cloudPlatform: "available",
    backups: "available",
    mobileApp: "available",
    biometrics: "planned",
    library: "optional",
    transport: "optional",
    hostel: "optional",
    onlineClasses: "optional",
    gateSecurity: "optional",
  } satisfies Record<string, CapabilityStatus>,
  integrationStatus: {
    saSams: "roadmap",
    sms: "available",
    email: "available",
    payments: "available",
    accessControl: "planned",
  } satisfies Record<string, CapabilityStatus>,
  mobileAppStatus: "available" as CapabilityStatus,
  /**
   * SA-SAMS wording — update as integration progress changes.
   */
  saSams: {
    enabled: true,
    title: "SA-SAMS Integration",
    status: "roadmap" as CapabilityStatus,
    summary:
      "Designed with South African school administration requirements in mind, with SA-SAMS integration included in the SchoolHub integration roadmap.",
    detail:
      "Potential scope includes student data transfer, attendance and marks synchronisation, identifiers and grade/class mapping where implemented. Contact us for the current roadmap status for your institution.",
  },
  sla: {
    headline: "Software Is Only Part of the Service",
    description:
      "SchoolHub SA is developed and supported by Cyber Developers. Service Level Agreements can be configured around the support your institution needs.",
    areas: [
      "Technical support",
      "Incident reporting",
      "Application support",
      "Platform maintenance",
      "Security updates",
      "User support",
      "Implementation support",
      "Administrator training",
      "Custom development",
      "Integration support",
      "Backup assistance",
      "System monitoring",
    ],
    /** Do not publish numeric response-time guarantees until commercial tiers are approved. */
    publishResponseTimes: false,
    cta: { label: "Discuss Your SLA", href: "/contact" },
  },
  pricing: {
    enabled: true,
    currency: "ZAR",
    currencySymbol: "R",
    pricePerLearner: 7,
    billingPeriod: "per active learner per month, excluding VAT",
    exampleLearners: 250,
    exampleMonthlyLabel: "R1,750",
    showContactForVolume: true,
    volumeNote: "Larger campuses can ask sales about volume pricing.",
    disclaimer:
      "VAT is added only where it applies. Inactive learners are not billed. A free trial is not billed.",
    included: [
      "Admissions and learner records",
      "Attendance, academics and report cards",
      "Parent, learner and staff portals",
      "Fee invoices, receipts and online card payments when the school enables them",
      "HR and payroll",
      "Messages and the school website",
      "Printable QR learner cards",
    ],
  },
  cta: {
    primary: { label: "Request a Demo", href: "/demo" },
    secondary: { label: "Explore the Platform", href: "/platform" },
  },
} as const;

export type SiteConfig = typeof siteConfig;

export const statusLabels: Record<CapabilityStatus, string> = {
  available: "Available",
  optional: "Optional add-on",
  planned: "Planned",
  "coming-soon": "Coming soon",
  roadmap: "Integration roadmap",
};

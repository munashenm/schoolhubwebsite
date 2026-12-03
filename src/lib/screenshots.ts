/**
 * SchoolHub product screenshots.
 * Captures are from the local fictional Cyber Developers College, at 1440×900.
 * The admin dashboard file is the existing approved capture.
 */
const capture = { width: 1440, height: 900 } as const;

const lecturer = {
  src: "/images/screenshots/local-lecturer-dashboard.webp",
  ...capture,
  title: "Lecturer portal",
  description:
    "Today’s classes, attendance, marks and messages for a lecturer at Cyber Developers College.",
  alt: "SchoolHub SA lecturer portal for Cyber Developers College, showing today’s class, attendance and groups",
} as const;

const learner = {
  src: "/images/screenshots/local-student-dashboard.webp",
  ...capture,
  title: "Learner portal",
  description:
    "The learner welcome screen, student card, attendance, fees and this week’s classes.",
  alt: "SchoolHub SA learner dashboard for Cyber Developers College, with a welcome message and student card",
} as const;

export const screenshots = {
  dashboard: {
    src: "/images/screenshots/local-admin-dashboard.png",
    ...capture,
    title: "Admin dashboard",
    description:
      "Licence, backups, learners, staff, classes and fees for Cyber Developers College.",
    alt: "SchoolHub SA admin dashboard for Cyber Developers College with enrolment and fee charts",
  },
  analytics: {
    src: "/images/screenshots/local-admin-dashboard.png",
    ...capture,
    title: "Enrolment and fee overview",
    description:
      "Enrolment trend and fee collection on the college admin dashboard.",
    alt: "SchoolHub SA admin dashboard showing enrolment and fee collection for Cyber Developers College",
  },
  applications: {
    src: "/images/screenshots/local-admin-applications.webp",
    ...capture,
    title: "Online applications",
    description:
      "Admissions pipeline for fictional applicants at Cyber Developers College.",
    alt: "SchoolHub SA online applications board with submitted and under-review applications",
  },
  teacherRegister: lecturer,
  results: {
    src: "/images/screenshots/local-admin-dashboard.png",
    ...capture,
    title: "Institution overview",
    description:
      "Leadership overview using the same operational records as the admin dashboard.",
    alt: "SchoolHub SA admin overview for Cyber Developers College",
  },
  timetable: {
    src: "/images/screenshots/local-admin-timetable.webp",
    ...capture,
    title: "Academic timetable",
    description:
      "Published periods for a college class, with room and lecturer.",
    alt: "SchoolHub SA timetable for class IT-4A at Cyber Developers College",
  },
  studentLogin: {
    src: "/images/screenshots/local-student-login.webp",
    ...capture,
    title: "Learner sign-in",
    description:
      "Institution-branded learner sign-in. No password is shown.",
    alt: "SchoolHub SA student sign-in page for Cyber Developers College with an empty password field",
  },
  payroll: {
    src: "/images/screenshots/local-admin-payroll.webp",
    ...capture,
    title: "Payroll",
    description:
      "Payroll settings for the college. Bank account numbers are not shown.",
    alt: "SchoolHub SA payroll settings for Cyber Developers College, without bank account numbers",
  },
  backup: {
    src: "/images/screenshots/local-admin-backup.webp",
    ...capture,
    title: "Backup and restore",
    description:
      "Backup schedules and restore controls in the admin portal. A free trial does not create cloud backups.",
    alt: "SchoolHub SA backup and restore screen for Cyber Developers College, showing schedules and trial limits",
  },
  lecturerDashboard: lecturer,
  studentDashboard: learner,
} as const;

export type ScreenshotKey = keyof typeof screenshots;

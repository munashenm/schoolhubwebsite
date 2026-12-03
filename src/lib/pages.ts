import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/config";

export const sitemapRoutes = [
  "/",
  "/platform",
  "/features",
  "/modules",
  "/solutions",
  "/solutions/schools",
  "/solutions/colleges",
  "/solutions/training-institutions",
  "/solutions/multi-campus",
  "/integrations",
  "/pricing",
  "/security",
  "/support",
  "/about",
  "/demo",
  "/contact",
  "/resources",
  "/training",
  "/privacy",
  "/application-privacy",
  "/data-deletion",
  "/terms",
] as const;

export function pageMeta(
  title: string,
  description: string,
  path: string,
): Metadata {
  return createMetadata({ title, description, path });
}

export const defaultDescriptions = {
  platform: `Explore ${siteConfig.name} for South African schools, colleges and training institutions — admissions, academics, attendance, fees, portals and administration.`,
  features: `SchoolHub features: student management, academics, attendance, communication, finance, HR & payroll, portals, reporting, security and integrations.`,
  modules: `SchoolHub modules for schools and colleges — core, business, operations, integrations and optional add-ons.`,
  solutions: `SchoolHub solutions for schools, colleges and training institutions. Group-wide multi-campus administration is planned.`,
  schools: `School management software for primary, secondary, high, private and independent schools.`,
  colleges: `College management system for private colleges, TVET-style institutions and vocational providers.`,
  training: `Learner management for academies, skills centres and professional training organisations.`,
  multiCampus: `Planned multi-campus management. Institutions can record campuses now. Group-wide administration is not finished.`,
  integrations: `SchoolHub integrations including SMS, email and SA-SAMS integration roadmap for South African institutions.`,
  pricing: `SchoolHub SA costs R7 per active learner per month, excluding VAT. 250 active learners is R1,750 per month. Smart Campus hardware is an upcoming option.`,
  security: `Security practices for SchoolHub: authentication, role-based access, cloud hosting and backups. This is not a POPIA certification.`,
  support: `SchoolHub support and configurable SLAs with Cyber Developers.`,
  about: `About SchoolHub SA — a school, college and education management platform developed by Cyber Developers.`,
  demo: `Request a SchoolHub demo for your school, college or training institution.`,
  contact: `Contact SchoolHub SA and Cyber Developers for sales, demos, technical and partnership enquiries.`,
  resources: `Resources for evaluating SchoolHub as a school management system and college management platform.`,
  trainingResources: `Training videos for SchoolHub SA. Watch the role-by-role tours of the live platform on YouTube.`,
  privacy: `Privacy policy for the SchoolHub SA marketing website.`,
  applicationPrivacy: `Privacy policy for the SchoolHub SA web and Android application.`,
  dataDeletion: `Request SchoolHub SA account or data deletion and track your request.`,
  terms: `Terms of use for the SchoolHub SA marketing website.`,
};

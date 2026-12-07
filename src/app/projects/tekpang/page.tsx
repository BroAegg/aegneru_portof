import type { Metadata } from "next";
import TekpangCaseStudyContent from "./TekpangContent";

export const metadata: Metadata = {
  title: "Case Study: Academic Accreditation Portal & Multi-Tenant CMS",
  description:
    "Architecture of the multi-tenant academic portal for 3 Universitas Muhammadiyah Bandung study programs: Next.js 14 App Router, ISR caching, PostgreSQL RBAC, and BAN-PT audit indexing.",
  alternates: { canonical: "/projects/tekpang" },
};

export default function TekpangCaseStudy() {
  return <TekpangCaseStudyContent />;
}

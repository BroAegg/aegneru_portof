import type { Metadata } from "next";
import PbfErpCaseStudyContent from "./PbfErpContent";

export const metadata: Metadata = {
  title: "Case Study: PBF Pharmaceutical Regulatory ERP (Team Build)",
  description:
    "Frontend engineering case study inside a 3-person team building a BPOM CDOB pharmaceutical distribution ERP: RBAC dynamic menus, MSW API contract mocking, Zod validation, and compliance dashboards.",
  alternates: { canonical: "/projects/pbf-erp" },
};

export default function PbfErpCaseStudy() {
  return <PbfErpCaseStudyContent />;
}

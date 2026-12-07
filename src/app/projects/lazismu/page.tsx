import type { Metadata } from "next";
import LazismuCaseStudyContent from "./LazismuContent";

export const metadata: Metadata = {
  title: "Case Study: ZIS & Waqf Financial Portal — Lazismu Lengkong",
  description:
    "PSAK 109 Islamic donation accounting system built for Lazismu Cabang Lengkong Bandung with 6 segregated fund clusters, 8 asnaf tracking, real-time nisab calculator, and automated DomPDF receipts.",
  alternates: { canonical: "/projects/lazismu" },
};

export default function LazismuCaseStudy() {
  return <LazismuCaseStudyContent />;
}

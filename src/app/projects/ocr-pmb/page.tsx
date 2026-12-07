import type { Metadata } from "next";
import OcrPmbCaseStudyContent from "./OcrPmbContent";

export const metadata: Metadata = {
  title: "Case Study: Automated Admissions e-KTP OCR Pipeline",
  description:
    "Undergraduate thesis system for PMB Universitas Muhammadiyah Bandung: OpenCV preprocessing (Resize, CLAHE, Bilateral Filter, Deskew, ROI Crop), Tesseract OCR, and 16-digit NIK RegEx reaching 94%+ accuracy.",
  alternates: { canonical: "/projects/ocr-pmb" },
};

export default function OcrPmbCaseStudy() {
  return <OcrPmbCaseStudyContent />;
}

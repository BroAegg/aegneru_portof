import type { Metadata } from "next";
import RfidQcCaseStudyContent from "./RfidQcContent";

export const metadata: Metadata = {
  title: "Case Study: Real-Time Factory QC Telemetry (IoT ESP32 + RFID)",
  description:
    "Industrial garment assembly-line QC tracking system combining ESP32 dual-reader RFID firmware (C/C++), real-time telemetry streaming (Django Channels, Redis, WebSockets), and a live React production dashboard.",
  alternates: { canonical: "/projects/rfid-qc" },
};

export default function RfidQcCaseStudy() {
  return <RfidQcCaseStudyContent />;
}

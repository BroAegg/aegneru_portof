import type { Metadata } from "next";
import ManasukaCaseStudyContent from "./ManasukaContent";

export const metadata: Metadata = {
  title: "Case Study: ERP & Offline-First POS — Koperasi Manasuka",
  description:
    "Architecture deep dive of Koperasi Manasuka ERP & POS: IndexedDB outbox synchronization, SAK-ETAP double-entry general ledger on PostgreSQL ACID, and native Android Bluetooth RFCOMM SPP thermal printing.",
  alternates: {
    canonical: "/projects/manasuka",
  },
};

export default function ManasukaCaseStudy() {
  return <ManasukaCaseStudyContent />;
}

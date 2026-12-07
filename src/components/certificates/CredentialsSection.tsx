"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Award, ChevronDown, ChevronUp, X, ZoomIn } from "lucide-react";
import { certificateList, type Certificate } from "@/components/certificates/Certificates";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const stackRows = [
  {
    categoryId: "Bahasa Pemrograman",
    categoryEn: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "PHP", "Python", "SQL", "C/C++ (ESP32)"],
  },
  {
    categoryId: "Framework & Web",
    categoryEn: "Frameworks & Web",
    items: ["Laravel", "React.js", "Next.js (App Router)", "Node.js", "Livewire", "Tailwind CSS", "FastAPI"],
  },
  {
    categoryId: "Database & Offline",
    categoryEn: "Databases & Offline",
    items: ["PostgreSQL (ACID)", "MySQL", "Redis", "IndexedDB"],
  },
  {
    categoryId: "Sistem & Tooling",
    categoryEn: "Systems & Tooling",
    items: [
      "Double-Entry GL (SAK-ETAP)",
      "RBAC",
      "REST APIs",
      "WebSockets",
      "Capacitor",
      "ESC/POS Bluetooth",
      "OpenCV",
      "Tesseract OCR",
      "Git & GitHub",
      "Postman",
    ],
  },
];

export default function CredentialsSection() {
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const { lang, t } = useLanguage();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const visibleCertificates = showAllCerts ? certificateList : certificateList.slice(0, 6);

  return (
    <section
      id="credentials"
      className="border-t border-slate-200/80 bg-[#fafafa] py-20 sm:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-5xl px-6 space-y-16">
        {/* Technical Stack Spec Table */}
        <div className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1f6376]">
              {t("Keahlian Teknis", "Technical Stack")}
            </p>
            <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-slate-950 sm:text-4xl">
              {t(
                "Teknologi yang terbukti di kode nyata.",
                "Tools backed by shipped code."
              )}
            </h2>
            <p className="text-sm text-slate-600">
              {t(
                "Setiap teknologi yang tercantum di bawah digunakan secara aktif pada sistem produksi atau repositori terverifikasi di atas.",
                "Every technology listed here is actively used in production systems or verified repositories above."
              )}
            </p>
          </div>

          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {stackRows.map((row) => (
              <div
                key={row.categoryEn}
                className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-12 sm:items-center"
              >
                <div className="sm:col-span-3 font-mono text-xs font-semibold text-slate-500">
                  {lang === "id" ? row.categoryId : row.categoryEn}
                </div>
                <div className="sm:col-span-9 flex flex-wrap gap-2">
                  {row.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-200/90 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Curated Certificates with Expand Toggle */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1f6376]">
                {t("Sertifikasi Terverifikasi", "Verified Credentials")}
              </p>
              <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-slate-950 sm:text-3xl">
                {t(
                  `Sertifikasi & Bangkit Academy (${certificateList.length})`,
                  `Certifications & Bangkit Academy (${certificateList.length})`
                )}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowAllCerts((prev) => !prev)}
              className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-slate-400 hover:text-slate-950 transition-colors cursor-pointer"
            >
              <span>
                {showAllCerts
                  ? t("Tampilkan 6 teratas", "Show top 6 credentials")
                  : t(
                      `Lihat semua ${certificateList.length} sertifikat`,
                      `View all ${certificateList.length} credentials`
                    )}
              </span>
              {showAllCerts ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCertificates.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="editorial-card group flex flex-col overflow-hidden rounded-2xl text-left cursor-pointer"
              >
                <div className="relative h-40 w-full overflow-hidden border-b border-slate-100 bg-slate-100">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 320px"
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-950/35 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-slate-900 shadow-md">
                      <ZoomIn className="h-3 w-3 text-[#1f6376]" />
                      {t("Lihat Detail", "Inspect")}
                    </span>
                  </div>
                </div>

                <div className="p-4 space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span className="inline-flex items-center gap-1 text-[#1f6376] font-semibold">
                      <Award className="h-3 w-3" />
                      {t("Terverifikasi", "Verified")}
                    </span>
                    <span>{cert.date}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-1">{cert.issuer}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Clean Lightbox Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xl"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-950">
                  {selectedCert.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  {selectedCert.issuer} &middot; {selectedCert.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                aria-label={t("Tutup jendela", "Close modal")}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              <Image
                src={selectedCert.image}
                alt={selectedCert.title}
                fill
                sizes="(max-width: 768px) 95vw, 760px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

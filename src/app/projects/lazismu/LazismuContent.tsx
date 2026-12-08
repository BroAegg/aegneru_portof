"use client";

import {
  Scale,
  Calculator,
  FileText,
  ShieldCheck,
  AlertTriangle,
  Layers,
} from "lucide-react";
import { CaseStudyShell } from "@/components/projects/CaseStudyShell";
import { LightboxImage, Reveal } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function LazismuCaseStudyContent() {
  const { t } = useLanguage();

  return (
    <CaseStudyShell
      statusBadge={t("Selesai · PSAK 109", "Completed · PSAK 109")}
      statusTone="completed"
      repoUrl="https://github.com/BroAegg/Lazismu_Lengkong-php"
      nextProject={{
        number: "06",
        title: t(
          "Sistem Monitoring QC Pabrik Real-Time (IoT)",
          "Real-Time Factory QC Telemetry (IoT)"
        ),
        href: "/projects/rfid-qc",
        subtitle: t(
          "Firmware dual-reader RFID ESP32, bridge telemetri real-time & dashboard QC React",
          "ESP32 dual-reader RFID firmware, real-time telemetry bridge & React QC dashboard"
        ),
      }}
    >
      {/* Hero */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="rounded-md border border-[#1f6376]/20 bg-[#eef7f9] px-2.5 py-1 font-semibold uppercase tracking-wider text-[#1f6376]">
            {t("Studi Kasus 05", "Case Study 05")}
          </span>
          <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-slate-600">
            Lazismu Cabang Lengkong, Bandung
          </span>
          <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-slate-500">
            {t("2024 · FinTech & Akuntansi Syariah", "2024 · Islamic FinTech & Accounting")}
          </span>
        </div>

        <h1 className="text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl">
          {t(
            "Portal Keuangan ZIS & Wakaf — Lazismu Lengkong",
            "ZIS & Waqf Financial Portal — Lazismu Lengkong"
          )}
        </h1>

        <p className="max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {t(
            <>
              Platform pengelolaan Zakat, Infaq, Sedekah, dan Wakaf berbasis web yang dirancang sesuai standar akuntansi{" "}
              <strong className="font-semibold text-slate-900">PSAK 109</strong> &mdash; menerapkan pemisahan ketat 6 klaster dana, pelacakan penyaluran 8 <em>Asnaf</em>, perhitungan nisab real-time, dan pembuatan kuitansi PDF otomatis.
            </>,
            <>
              A web-based Zakat, Infaq, Sedekah, and Waqf management platform engineered around Indonesian{" "}
              <strong className="font-semibold text-slate-900">PSAK 109</strong> accounting standards &mdash; enforcing strict fund segregation across 6 fund clusters, 8 <em>Asnaf</em> disbursement rules, real-time nisab calculations, and automated PDF donation receipts.
            </>
          )}
        </p>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 gap-4 pt-2 md:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-2xl font-bold text-[#1f6376] sm:text-3xl">
              PSAK 109
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {t("Standar Akuntansi", "Accounting Standard")}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-2xl font-bold tabular-nums text-slate-950 sm:text-3xl">
              {t("6 Klaster", "6 Clusters")}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {t("Pemisahan Buku Dana", "Segregated Fund Ledgers")}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-2xl font-bold tabular-nums text-slate-950 sm:text-3xl">
              8 Asnaf
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {t("Pelacakan Mustahik", "Mustahik Tracking")}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-2xl font-bold tabular-nums text-emerald-700 sm:text-3xl">
              {t("≤ 12,5%", "≤ 12.5%")}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {t("Batas Maksimal Amil", "Amil Operational Cap")}
            </div>
          </div>
        </div>

        <div className="pt-3">
          <LightboxImage
            src="/projects/lazismu.png"
            alt="Lazismu Lengkong ZIS and Waqf Financial Portal Interface"
            browserLabel="lazismu-lengkong · Laravel + Tailwind"
            statusLabel={t("Pratinjau Aplikasi", "Application Preview")}
            statusTone="local"
            caption={t(
              "Portal donatur publik yang menampilkan kampanye utama, tombol langsung ke Kalkulator Zakat, alur donasi ramah tamu tanpa wajib login, serta metrik transparansi dampak.",
              "Public donor portal featuring campaign hero, direct Zakat Calculator entry point, guest-friendly donation checkout, and transparent impact metrics."
            )}
            priority
          />
        </div>
      </section>

      {/* Architecture Diagram */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-[#1f6376]" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              {t(
                "Alur Pemisahan Dana PSAK 109 & Pelaporan",
                "PSAK 109 Fund Segregation & Reporting Flow"
              )}
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <svg
              viewBox="0 0 880 240"
              className="mx-auto h-auto w-full min-w-[680px]"
              role="img"
              aria-label="PSAK 109 fund segregation architecture diagram for Lazismu Lengkong"
            >
              <defs>
                <marker id="arrow-laz" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#1f6376" />
                </marker>
              </defs>

              <rect x="20" y="55" width="170" height="130" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="105" y="84" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontFamily="monospace" fontWeight="700">PUBLIC PORTAL</text>
              <text x="105" y="106" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">Donor Intake</text>
              <text x="105" y="128" textAnchor="middle" fill="#475569" fontSize="10.5">Guest &amp; Member Flow</text>
              <text x="105" y="148" textAnchor="middle" fill="#64748b" fontSize="10">Live Nisab Calculator</text>

              <line x1="190" y1="120" x2="238" y2="120" stroke="#1f6376" strokeWidth="1.8" markerEnd="url(#arrow-laz)" />

              <rect x="245" y="35" width="210" height="170" rx="12" fill="#eef7f9" stroke="#1f6376" strokeWidth="1.5" />
              <text x="350" y="64" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontFamily="monospace" fontWeight="700">PSAK 109 ENGINE</text>
              <text x="350" y="86" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">Fund Segregation</text>
              <text x="350" y="110" textAnchor="middle" fill="#334155" fontSize="10.5">Dana Zakat (Strict 8 Asnaf)</text>
              <text x="350" y="130" textAnchor="middle" fill="#334155" fontSize="10.5">Dana Infaq / Sedekah</text>
              <text x="350" y="150" textAnchor="middle" fill="#334155" fontSize="10.5">Dana Wakaf (Productive)</text>
              <text x="350" y="170" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="600">Dana Amil (Max 12.5% Cap)</text>

              <line x1="455" y1="120" x2="503" y2="120" stroke="#1f6376" strokeWidth="1.8" markerEnd="url(#arrow-laz)" />

              <rect x="510" y="55" width="165" height="130" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="592" y="84" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontFamily="monospace" fontWeight="700">DISTRIBUTION</text>
              <text x="592" y="106" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">Mustahik Ledger</text>
              <text x="592" y="128" textAnchor="middle" fill="#475569" fontSize="10.5">8 Asnaf Categorization</text>
              <text x="592" y="148" textAnchor="middle" fill="#64748b" fontSize="10">Immutable Audit Logs</text>

              <line x1="675" y1="120" x2="718" y2="120" stroke="#1f6376" strokeWidth="1.8" markerEnd="url(#arrow-laz)" />

              <rect x="725" y="45" width="135" height="65" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="792" y="72" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">DomPDF Invoice</text>
              <text x="792" y="90" textAnchor="middle" fill="#1f6376" fontSize="9.5">Automated Receipt</text>

              <rect x="725" y="130" width="135" height="65" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
              <text x="792" y="157" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">Sharia Audit</text>
              <text x="792" y="175" textAnchor="middle" fill="#047857" fontSize="9.5">Kemenag &amp; Donor PDF</text>
            </svg>
          </div>
        </section>
      </Reveal>

      {/* Key Decisions */}
      <Reveal>
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
            <Scale className="h-5 w-5 text-[#1f6376]" />
            <h3 className="text-base font-bold text-slate-950">
              {t("Pemisahan Dana Tanpa Tercampur", "Zero Fund Co-Mingling")}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              {t(
                "Sesuai PSAK 109, dana Zakat tidak boleh dicampur dengan anggaran operasional umum. Skema MySQL menandai tipe dana pada setiap transaksi masuk dan keluar dengan batas maksimal amil 12,5% (1/8).",
                "Under PSAK 109, Zakat funds may never be mixed with general operational budgets. The relational MySQL schema enforces fund-type tagging at every receipt and disbursement transaction, capping Amil allocation strictly at 12.5% (1/8)."
              )}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
            <Calculator className="h-5 w-5 text-[#1f6376]" />
            <h3 className="text-base font-bold text-slate-950">
              {t("Kalkulator Nisab Real-Time", "Real-Time Nisab Calculator")}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              {t(
                "Kalkulator interaktif Livewire/Alpine.js menghitung kewajiban Zakat Mal, Penghasilan, dan Fitrah berdasarkan ambang nisab emas/beras terbaru lalu meneruskan nominalnya langsung ke formulir donasi.",
                "Interactive Livewire/Alpine.js calculator computes Zakat Mal, Penghasilan, and Fitrah obligations against current gold/rice nisab thresholds and pipes the exact amount straight into the donation checkout form."
              )}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
            <FileText className="h-5 w-5 text-[#1f6376]" />
            <h3 className="text-base font-bold text-slate-950">
              {t("Kuitansi PDF Otomatis (DomPDF)", "Automated DomPDF Invoices")}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              {t(
                "Setiap donasi terkonfirmasi otomatis menghasilkan bukti transaksi PDF lewat DomPDF lengkap dengan nomor invoice unik (/donasi/sukses/{invoice}), klasifikasi dana, dan stempel lembaga.",
                "Every confirmed donation generates a formatted PDF receipt via DomPDF with unique invoice reference (/donasi/sukses/{invoice}), fund classification, and institutional verification stamp."
              )}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
            <ShieldCheck className="h-5 w-5 text-[#1f6376]" />
            <h3 className="text-base font-bold text-slate-950">
              {t("Donasi Tamu + Tata Kelola Admin", "Guest-First UX + Admin Governance")}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              {t(
                "Donatur dapat langsung berdonasi tanpa membuat akun, sementara donatur terdaftar memperoleh dashboard riwayat pribadi — didukung controller Admin terpisah untuk donasi, program, pengguna, dan laporan keuangan.",
                "Donors can complete contributions without creating an account while registered donors get personal history dashboards, backed by separate Admin controllers for donations, campaigns, users, and financial reports."
              )}
            </p>
          </div>
        </section>
      </Reveal>

      {/* Honest Trade-offs */}
      <Reveal>
        <section className="rounded-2xl border border-amber-200/80 bg-amber-50/50 p-6 sm:p-7 space-y-3">
          <div className="flex items-center gap-2 text-amber-900">
            <AlertTriangle className="h-5 w-5" />
            <h2 className="text-lg font-bold tracking-tight">
              {t("Pertimbangan Teknis & Batasan Sistem", "Engineering Trade-offs & Known Limitations")}
            </h2>
          </div>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              <strong className="text-slate-900">
                {t("Donasi tamu vs sinkronisasi akun:", "Guest donations vs account linking:")}
              </strong>{" "}
              {t(
                "Mengizinkan donasi tanpa login meningkatkan kenyamanan warga secara drastis, tetapi memerlukan pencocokan email/invoice jika donatur tamu kemudian mendaftar akun dan ingin menggabungkan riwayat lamanya.",
                "Allowing zero-login donations dramatically improves conversion for community donors, but requires manual email/invoice reconciliation if a guest later registers and wants historical receipts merged into their dashboard."
              )}
            </li>
            <li>
              <strong className="text-slate-900">
                {t("Pembuatan PDF sinkron:", "Synchronous PDF generation:")}
              </strong>{" "}
              {t(
                "Merender DomPDF langsung saat request berjalan lancar untuk trafik cabang lokal, namun lonjakan trafik puncak Ramadan akan lebih optimal jika proses PDF dan kirim email dipindahkan ke Laravel background queue.",
                "Generating DomPDF receipts on-request works reliably at local branch volume, though peak Ramadan traffic spikes would benefit from offloading PDF rendering and email dispatch onto Laravel background queues."
              )}
            </li>
          </ul>
        </section>
      </Reveal>
    </CaseStudyShell>
  );
}

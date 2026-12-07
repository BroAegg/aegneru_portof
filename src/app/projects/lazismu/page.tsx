import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Case Study: ZIS & Waqf Financial Portal — Lazismu Lengkong",
  description:
    "PSAK 109 Islamic donation accounting system built for Lazismu Cabang Lengkong Bandung with 6 segregated fund clusters, 8 asnaf tracking, real-time nisab calculator, and automated DomPDF receipts.",
  alternates: { canonical: "/projects/lazismu" },
};

export default function LazismuCaseStudy() {
  return (
    <CaseStudyShell
      statusBadge="Completed · PSAK 109"
      statusTone="completed"
      repoUrl="https://github.com/BroAegg/Lazismu_Lengkong-php"
      nextProject={{
        number: "06",
        title: "Real-Time Factory QC Telemetry (IoT)",
        href: "/projects/rfid-qc",
        subtitle: "ESP32 dual-reader RFID firmware, real-time telemetry bridge & React QC dashboard",
      }}
    >
      {/* Hero */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="rounded-md border border-[#1f6376]/20 bg-[#eef7f9] px-2.5 py-1 font-semibold uppercase tracking-wider text-[#1f6376]">
            Case Study 05
          </span>
          <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-slate-600">
            Lazismu Cabang Lengkong, Bandung
          </span>
          <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-slate-500">
            2024 &middot; Islamic FinTech &amp; Accounting
          </span>
        </div>

        <h1 className="text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl">
          ZIS &amp; Waqf Financial Portal &mdash; Lazismu Lengkong
        </h1>

        <p className="max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
          A web-based Zakat, Infaq, Sedekah, and Waqf management platform engineered around Indonesian{" "}
          <strong className="font-semibold text-slate-900">PSAK 109</strong> accounting standards &mdash; enforcing strict fund segregation across 6 fund clusters, 8 <em>Asnaf</em> disbursement rules, real-time nisab calculations, and automated PDF donation receipts.
        </p>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 gap-4 pt-2 md:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-2xl font-bold text-[#1f6376] sm:text-3xl">
              PSAK 109
            </div>
            <div className="mt-1 text-xs text-slate-500">Accounting Standard</div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-2xl font-bold tabular-nums text-slate-950 sm:text-3xl">
              6 Clusters
            </div>
            <div className="mt-1 text-xs text-slate-500">Segregated Fund Ledgers</div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-2xl font-bold tabular-nums text-slate-950 sm:text-3xl">
              8 Asnaf
            </div>
            <div className="mt-1 text-xs text-slate-500">Mustahik Tracking</div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-2xl font-bold tabular-nums text-emerald-700 sm:text-3xl">
              &le; 12.5%
            </div>
            <div className="mt-1 text-xs text-slate-500">Amil Operational Cap</div>
          </div>
        </div>

        <div className="pt-3">
          <LightboxImage
            src="/projects/lazismu.png"
            alt="Lazismu Lengkong ZIS and Waqf Financial Portal Interface"
            browserLabel="lazismu-lengkong · Laravel + Tailwind"
            statusLabel="Local Build Capture"
            statusTone="local"
            caption="Public donor portal featuring campaign hero, direct Zakat Calculator entry point, guest-friendly donation checkout, and transparent impact metrics."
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
              PSAK 109 Fund Segregation &amp; Reporting Flow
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

              {/* Donor */}
              <rect x="20" y="55" width="170" height="130" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="105" y="84" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontFamily="monospace" fontWeight="700">PUBLIC PORTAL</text>
              <text x="105" y="106" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">Donor Intake</text>
              <text x="105" y="128" textAnchor="middle" fill="#475569" fontSize="10.5">Guest &amp; Member Flow</text>
              <text x="105" y="148" textAnchor="middle" fill="#64748b" fontSize="10">Live Nisab Calculator</text>

              <line x1="190" y1="120" x2="238" y2="120" stroke="#1f6376" strokeWidth="1.8" markerEnd="url(#arrow-laz)" />

              {/* Fund Engine */}
              <rect x="245" y="35" width="210" height="170" rx="12" fill="#eef7f9" stroke="#1f6376" strokeWidth="1.5" />
              <text x="350" y="64" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontFamily="monospace" fontWeight="700">PSAK 109 ENGINE</text>
              <text x="350" y="86" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">Fund Segregation</text>
              <text x="350" y="110" textAnchor="middle" fill="#334155" fontSize="10.5">Dana Zakat (Strict 8 Asnaf)</text>
              <text x="350" y="130" textAnchor="middle" fill="#334155" fontSize="10.5">Dana Infaq / Sedekah</text>
              <text x="350" y="150" textAnchor="middle" fill="#334155" fontSize="10.5">Dana Wakaf (Productive)</text>
              <text x="350" y="170" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="600">Dana Amil (Max 12.5% Cap)</text>

              <line x1="455" y1="120" x2="503" y2="120" stroke="#1f6376" strokeWidth="1.8" markerEnd="url(#arrow-laz)" />

              {/* Disbursement */}
              <rect x="510" y="55" width="165" height="130" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="592" y="84" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontFamily="monospace" fontWeight="700">DISTRIBUTION</text>
              <text x="592" y="106" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">Mustahik Ledger</text>
              <text x="592" y="128" textAnchor="middle" fill="#475569" fontSize="10.5">8 Asnaf Categorization</text>
              <text x="592" y="148" textAnchor="middle" fill="#64748b" fontSize="10">Immutable Audit Logs</text>

              <line x1="675" y1="120" x2="718" y2="120" stroke="#1f6376" strokeWidth="1.8" markerEnd="url(#arrow-laz)" />

              {/* Outputs */}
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
            <h3 className="text-base font-bold text-slate-950">Zero Fund Co-Mingling</h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Under PSAK 109, Zakat funds may never be mixed with general operational budgets. The relational MySQL schema enforces fund-type tagging at every receipt and disbursement transaction, capping Amil allocation strictly at 12.5% (1/8).
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
            <Calculator className="h-5 w-5 text-[#1f6376]" />
            <h3 className="text-base font-bold text-slate-950">Real-Time Nisab Calculator</h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Interactive Livewire/Alpine.js calculator computes Zakat Mal, Penghasilan, and Fitrah obligations against current gold/rice nisab thresholds and pipes the exact amount straight into the donation checkout form.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
            <FileText className="h-5 w-5 text-[#1f6376]" />
            <h3 className="text-base font-bold text-slate-950">Automated DomPDF Invoices</h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Every confirmed donation generates a formatted PDF receipt via DomPDF with unique invoice reference (`/donasi/sukses/{'{invoice}'}`), fund classification, and institutional verification stamp.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
            <ShieldCheck className="h-5 w-5 text-[#1f6376]" />
            <h3 className="text-base font-bold text-slate-950">Guest-First UX + Admin Governance</h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Donors can complete contributions without creating an account while registered donors get personal history dashboards, backed by separate Admin controllers for donations, campaigns, users, and financial reports.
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
              Honest Trade-offs &amp; Lessons
            </h2>
          </div>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              <strong className="text-slate-900">Guest donations vs account linking:</strong> Allowing zero-login donations dramatically improves conversion for community donors, but requires manual email/invoice reconciliation if a guest later registers and wants historical receipts merged into their dashboard.
            </li>
            <li>
              <strong className="text-slate-900">Synchronous PDF generation:</strong> Generating DomPDF receipts on-request works reliably at local branch volume, though peak Ramadan traffic spikes would benefit from offloading PDF rendering and email dispatch onto Laravel background queues.
            </li>
          </ul>
        </section>
      </Reveal>
    </CaseStudyShell>
  );
}

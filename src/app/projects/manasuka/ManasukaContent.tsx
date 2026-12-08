"use client";

import {
  CheckCircle2,
  Database,
  WifiOff,
  Printer,
  Clock,
  ShieldCheck,
  Layers,
  Cpu,
  TrendingUp,
  RefreshCw,
  Zap,
  AlertTriangle,
} from "lucide-react";
import { CaseStudyShell } from "@/components/projects/CaseStudyShell";
import { LightboxImage, Reveal } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function ManasukaCaseStudyContent() {
  const { t } = useLanguage();

  return (
    <CaseStudyShell
      statusBadge={t("Produksi Live", "Live Production")}
      statusTone="live"
      liveUrl="https://opencoop-enterprise-demo.vercel.app/"
      liveLabel={t("Demo Live", "Live Demo")}
      repoUrl="https://github.com/BroAegg/opencoop-enterprise-demo"
      nextProject={{
        number: "02",
        title: t(
          "Portal Akreditasi Akademik & CMS Multi-Tenant",
          "Academic Accreditation Portal & Multi-Tenant CMS"
        ),
        href: "/projects/tekpang",
        subtitle: t(
          "Portal Next.js 14 ISR multi-tenant untuk 3 prodi UMBandung dengan PostgreSQL RBAC",
          "Multi-tenant Next.js 14 ISR portal for 3 UMBandung study programs with PostgreSQL RBAC"
        ),
      }}
    >
      {/* Hero Header */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="rounded-md border border-[#1f6376]/20 bg-[#eef7f9] px-2.5 py-1 font-semibold uppercase tracking-wider text-[#1f6376]">
            {t("Studi Kasus Arsitektur 01", "Architecture Case Study 01")}
          </span>
          <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-slate-600">
            Koperasi Manasuka UMB
          </span>
          <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-slate-500">
            {t("Operasional sejak Sep 2026", "Live since Sep 2026")}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-slate-950 leading-[1.1]">
          {t(
            "Sistem ERP & Kasir POS Offline-First — Koperasi Manasuka",
            "ERP & Offline-First POS — Koperasi Manasuka"
          )}
        </h1>

        <p className="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
          {t(
            <>
              ERP koperasi produksi &amp; POS ritel yang menggabungkan{" "}
              <strong className="font-semibold text-slate-900">IndexedDB Outbox Pattern</strong>, buku besar{" "}
              <strong className="font-semibold text-slate-900">Double-Entry SAK-ETAP</strong> di atas PostgreSQL ACID, serta bridge cetak struk thermal Bluetooth Android native melalui Java RFCOMM SPP.
            </>,
            <>
              Production cooperative ERP &amp; retail POS combining an{" "}
              <strong className="font-semibold text-slate-900">IndexedDB Outbox Pattern</strong>, a{" "}
              <strong className="font-semibold text-slate-900">Double-Entry SAK-ETAP</strong> general ledger on PostgreSQL ACID, and a native Android Bluetooth thermal printing bridge via Java RFCOMM SPP.
            </>
          )}
        </p>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
            <div className="font-mono text-2xl sm:text-3xl font-bold text-slate-950 tabular-nums">
              0 Downtime
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {t("2+ Bulan Produksi Live", "2+ Months Live Production")}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
            <div className="font-mono text-2xl sm:text-3xl font-bold text-[#1f6376] tabular-nums">
              {t("1.000+", "1,000+")}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {t("Transaksi/Bln — 0 Hilang", "Monthly POS Tx — Zero Loss")}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
            <div className="font-mono text-2xl sm:text-3xl font-bold text-slate-950 tabular-nums">
              {t("< 1,2 dtk", "< 1.2s")}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {t("Cetak Struk via RFCOMM SPP", "Thermal Print via RFCOMM SPP")}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
            <div className="font-mono text-2xl sm:text-3xl font-bold text-emerald-700 tabular-nums">
              {t("< 15 dtk", "< 15s")}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {t("Audit SHU RAT (dulu 3 hari)", "SHU RAT Audit (was 3 days)")}
            </div>
          </div>
        </div>

        {/* Crisp Dashboard Preview */}
        <div className="pt-3">
          <LightboxImage
            src="/projects/koperasi-bermadani.png"
            alt="Koperasi Manasuka ERP Executive Dashboard"
            browserLabel="opencoop-enterprise-demo.vercel.app"
            statusLabel="Live"
            statusTone="live"
            caption={t(
              "Dashboard eksekutif koperasi yang menampilkan metrik keuangan SAK-ETAP, tren arus kas & SHU 12 bulan, komposisi aset, dan aktivitas operasional real-time.",
              "Executive cooperative dashboard displaying SAK-ETAP financial metrics, 12-month cashflow & SHU performance, asset composition, and real-time operational activity."
            )}
            priority
          />
        </div>
      </section>

      {/* Problem Statement */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#1f6376]" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              {t("Permasalahan & Realitas Lapangan", "Problem Statement & Operational Reality")}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2.5">
              <div className="w-9 h-9 rounded-lg bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600">
                <WifiOff className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-slate-950">
                {t("Antrean Macet saat Wi-Fi Putus", "Queue Stalls on Wi-Fi Drops")}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t(
                  "Sistem POS berbasis web standar membeku ketika Wi-Fi kampus tidak stabil pada jam sibuk — menghentikan antrean kasir atau memicu pencatatan transaksi ganda saat retry.",
                  "Standard web POS systems froze whenever campus Wi-Fi flickered during peak lunch hours — stalling checkout queues or risking double-charged transactions on retry."
                )}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2.5">
              <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700">
                <Printer className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-slate-950">
                {t("Dialog Cetak Browser Lambat (4–6d)", "4–6s Browser Print Dialogs")}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t(
                  "Dialog window.print() Android memaksa kasir mengetuk berkali-kali tiap struk dengan margin kertas thermal 58mm/80mm yang berantakan.",
                  "Android browser print dialogs forced repetitive taps per receipt with broken 58mm/80mm thermal paper margins, slowing down every customer handoff."
                )}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#eef7f9] border border-[#1f6376]/20 flex items-center justify-center text-[#1f6376]">
                <Clock className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-slate-950">
                {t("Audit Excel 3 Hari & Selisih Konsinyasi", "3-Day Spreadsheet Audits & Consignment Drift")}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t(
                  "Rekonsiliasi konsinyasi supplier UMKM dan perhitungan pembagian SHU RAT tahunan di Excel terpisah dulunya memakan 3 hari kerja dan rawan selisih kas terhadap buku besar.",
                  "Reconciling UMKM supplier consignments and computing annual member profit-sharing (SHU RAT) across disconnected spreadsheets previously took 3 working days and created recurring cash-to-ledger discrepancies."
                )}
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Architecture 1: Offline-First & Outbox Pattern */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#1f6376]" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              {t(
                "Arsitektur 1: POS Offline-First & Sinkronisasi Outbox",
                "Architecture 1: Offline-First POS & Outbox Synchronization"
              )}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t(
              <>
                Setiap transaksi checkout tersimpan atomik ke IndexedDB lokal (<code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">bermadani_pos_db</code>) bersama UUID v4 buatan klien sebelum sinkronisasi batch latar belakang ke PostgreSQL.
              </>,
              <>
                Every checkout commits atomically to local IndexedDB (<code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">bermadani_pos_db</code>) with a client-generated UUID v4 before background batch sync to PostgreSQL.
              </>
            )}
          </p>

          <div className="p-4 sm:p-6 rounded-2xl bg-white border border-slate-200 overflow-x-auto">
            <div className="min-w-[780px]">
              <svg viewBox="0 0 840 265" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <marker id="arrowSlate" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 8 5 L 0 9 z" fill="#64748b" />
                  </marker>
                  <marker id="arrowTeal" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 8 5 L 0 9 z" fill="#1f6376" />
                  </marker>
                  <marker id="arrowEmerald" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669" />
                  </marker>
                </defs>

                <rect x="16" y="36" width="174" height="156" rx="12" fill="#f8fafc" stroke="#1f6376" strokeWidth="1.5" />
                <text x="103" y="64" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="13">POS Client UI</text>
                <text x="103" y="84" textAnchor="middle" fill="#475569" fontSize="11">Capacitor Tablet / PWA</text>
                <rect x="30" y="104" width="146" height="72" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
                <text x="103" y="128" textAnchor="middle" fill="#1f6376" fontSize="11" fontWeight="700">Checkout Event</text>
                <text x="103" y="148" textAnchor="middle" fill="#334155" fontSize="10" fontFamily="monospace">client_uuid (UUID v4)</text>
                <text x="103" y="164" textAnchor="middle" fill="#64748b" fontSize="9.5">USB Barcode + Touch</text>

                <path d="M 103 192 L 103 224" stroke="#1f6376" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#arrowTeal)" />
                <text x="103" y="246" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontWeight="700">Bluetooth RFCOMM SPP (&lt;1.2s)</text>

                <path d="M 190 114 L 236 114" stroke="#1f6376" strokeWidth="1.5" markerEnd="url(#arrowTeal)" />
                <text x="213" y="102" textAnchor="middle" fill="#64748b" fontSize="9.5">Instant</text>

                <rect x="242" y="36" width="174" height="156" rx="12" fill="#eef7f9" stroke="#1f6376" strokeWidth="1.5" />
                <text x="329" y="64" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="13">Local IndexedDB</text>
                <text x="329" y="84" textAnchor="middle" fill="#1f6376" fontSize="11">Outbox Queue Store</text>
                <rect x="256" y="104" width="146" height="32" rx="6" fill="#ffffff" stroke="#cbd5e1" />
                <text x="329" y="124" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontFamily="monospace" fontWeight="600">Status: PENDING</text>
                <rect x="256" y="144" width="146" height="32" rx="6" fill="#ffffff" stroke="#e2e8f0" />
                <text x="329" y="164" textAnchor="middle" fill="#475569" fontSize="10">FIFO Timestamp Index</text>

                <path d="M 416 114 L 462 114" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#arrowSlate)" />
                <text x="439" y="102" textAnchor="middle" fill="#64748b" fontSize="9.5">Online</text>

                <rect x="468" y="36" width="150" height="156" rx="12" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                <text x="543" y="64" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="13">Sync Worker</text>
                <text x="543" y="84" textAnchor="middle" fill="#475569" fontSize="11">Network Listener</text>
                <rect x="482" y="104" width="122" height="72" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
                <text x="543" y="124" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="600">Batch Outbox</text>
                <text x="543" y="144" textAnchor="middle" fill="#475569" fontSize="10">Exp. Backoff</text>
                <text x="543" y="162" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="600">Auto-Replay</text>

                <path d="M 618 114 L 664 114" stroke="#059669" strokeWidth="1.5" markerEnd="url(#arrowEmerald)" />
                <text x="641" y="102" textAnchor="middle" fill="#059669" fontSize="9.5" fontWeight="600">HTTPS</text>

                <rect x="670" y="36" width="154" height="156" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
                <text x="747" y="64" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="13">PostgreSQL</text>
                <text x="747" y="84" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="600">ACID Ledger</text>
                <rect x="684" y="104" width="126" height="72" rx="6" fill="#ffffff" stroke="#a7f3d0" />
                <text x="747" y="124" textAnchor="middle" fill="#065f46" fontSize="10.5" fontWeight="700">Idempotency Guard</text>
                <text x="747" y="144" textAnchor="middle" fill="#047857" fontSize="10" fontFamily="monospace">lockForUpdate()</text>
                <text x="747" y="162" textAnchor="middle" fill="#059669" fontSize="9.5" fontFamily="monospace">SYNCED = true</text>
              </svg>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Architecture 2: SAK-ETAP Double-Entry General Ledger */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-emerald-700" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              {t(
                "Arsitektur 2: Buku Besar Double-Entry (SAK-ETAP)",
                "Architecture 2: Double-Entry General Ledger (SAK-ETAP)"
              )}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t(
              <>
                Setiap setoran simpanan, pencairan pembiayaan, dan penjualan kasir mencatat pasangan baris{" "}
                <strong className="font-semibold text-slate-900">Debit &amp; Kredit</strong> di dalam transaksi database yang dikunci oleh periode fiskal aktif.
              </>,
              <>
                Every savings deposit, loan disbursement, and retail checkout posts paired{" "}
                <strong className="font-semibold text-slate-900">Debit &amp; Credit</strong> lines inside a database transaction guarded by fiscal-period locks.
              </>
            )}
          </p>

          <div className="p-4 sm:p-6 rounded-2xl bg-white border border-slate-200 overflow-x-auto">
            <div className="min-w-[780px]">
              <svg viewBox="0 0 840 240" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <marker id="arrowGreen2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669" />
                  </marker>
                </defs>

                <rect x="16" y="28" width="176" height="162" rx="10" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
                <text x="104" y="56" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="13">Operational Sources</text>
                <rect x="30" y="72" width="148" height="28" rx="6" fill="#ffffff" stroke="#e2e8f0" />
                <text x="104" y="90" textAnchor="middle" fill="#334155" fontSize="10.5">POS Retail Sales</text>
                <rect x="30" y="108" width="148" height="28" rx="6" fill="#ffffff" stroke="#e2e8f0" />
                <text x="104" y="126" textAnchor="middle" fill="#334155" fontSize="10.5">Supplier FIFO Batches</text>
                <rect x="30" y="144" width="148" height="28" rx="6" fill="#ffffff" stroke="#e2e8f0" />
                <text x="104" y="162" textAnchor="middle" fill="#334155" fontSize="10.5">Savings &amp; Loan Payroll</text>

                <path d="M 192 109 L 234 109" stroke="#059669" strokeWidth="1.5" markerEnd="url(#arrowGreen2)" />

                <rect x="240" y="28" width="210" height="162" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
                <text x="345" y="56" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="13">Journal Vouchers</text>
                <rect x="254" y="72" width="182" height="48" rx="6" fill="#ffffff" stroke="#a7f3d0" />
                <text x="345" y="92" textAnchor="middle" fill="#065f46" fontSize="10.5" fontFamily="monospace" fontWeight="700">DEBIT: Cash / Receivables</text>
                <text x="345" y="110" textAnchor="middle" fill="#047857" fontSize="10" fontFamily="monospace">IDR X,XXX,XXX</text>
                <rect x="254" y="128" width="182" height="48" rx="6" fill="#ffffff" stroke="#fecdd3" />
                <text x="345" y="148" textAnchor="middle" fill="#9f1239" fontSize="10.5" fontFamily="monospace" fontWeight="700">CREDIT: Revenue / Payables</text>
                <text x="345" y="166" textAnchor="middle" fill="#be123c" fontSize="10" fontFamily="monospace">IDR X,XXX,XXX</text>

                <text x="345" y="216" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="700" fontFamily="monospace">
                  GUARD: SUM(Debit) === SUM(Credit)
                </text>

                <path d="M 450 109 L 492 109" stroke="#059669" strokeWidth="1.5" markerEnd="url(#arrowGreen2)" />

                <rect x="498" y="28" width="140" height="162" rx="10" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
                <text x="568" y="56" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="13">General Ledger</text>
                <rect x="512" y="72" width="112" height="28" rx="6" fill="#ffffff" stroke="#e2e8f0" />
                <text x="568" y="90" textAnchor="middle" fill="#334155" fontSize="10.5">Asset Accounts</text>
                <rect x="512" y="108" width="112" height="28" rx="6" fill="#ffffff" stroke="#e2e8f0" />
                <text x="568" y="126" textAnchor="middle" fill="#334155" fontSize="10.5">Liabilities</text>
                <rect x="512" y="144" width="112" height="28" rx="6" fill="#ffffff" stroke="#e2e8f0" />
                <text x="568" y="162" textAnchor="middle" fill="#334155" fontSize="10.5">Equity &amp; SHU</text>

                <path d="M 638 109 L 680 109" stroke="#059669" strokeWidth="1.5" markerEnd="url(#arrowGreen2)" />

                <rect x="686" y="28" width="138" height="162" rx="10" fill="#eef7f9" stroke="#1f6376" strokeWidth="1.5" />
                <text x="755" y="56" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="13">RAT Reports</text>
                <rect x="698" y="72" width="114" height="28" rx="6" fill="#ffffff" stroke="#cbd5e1" />
                <text x="755" y="90" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontWeight="600">Trial Balance</text>
                <rect x="698" y="108" width="114" height="28" rx="6" fill="#ffffff" stroke="#cbd5e1" />
                <text x="755" y="126" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontWeight="600">Income Statement</text>
                <rect x="698" y="144" width="114" height="28" rx="6" fill="#1f6376" />
                <text x="755" y="162" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">SHU RAT &lt;15s</text>
              </svg>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Technical Decisions */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#1f6376]" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              {t("Keputusan Teknis Utama", "Key Technical Decisions")}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 min-w-0">
              <div className="flex items-center gap-2 text-[#1f6376]">
                <Database className="w-4 h-4 shrink-0" />
                <h3 className="text-base font-bold text-slate-950">
                  {t("1. IndexedDB Dibanding localStorage", "1. IndexedDB Over localStorage")}
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    {t(
                      "Menampung katalog produk lengkap dan antrean offline multi-hari tanpa batas ~5MB sinkron milik localStorage.",
                      "Handles full product catalogs and multi-day offline queues without the ~5MB synchronous ceiling of localStorage."
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    {t(
                      <>
                        Indeks terurut pada <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-800">[status, created_at]</code> menjamin urutan replay FIFO yang deterministik.
                      </>,
                      <>
                        Ordered indexing on <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-800">[status, created_at]</code> guarantees deterministic FIFO replay.
                      </>
                    )}
                  </span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 min-w-0">
              <div className="flex items-center gap-2 text-[#1f6376]">
                <RefreshCw className="w-4 h-4 shrink-0" />
                <h3 className="text-base font-bold text-slate-950">
                  {t("2. Sinkronisasi Idempoten & Anti-Deadlock", "2. Idempotent Sync & Deadlock Guard")}
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    {t(
                      <>
                        Tiap struk offline membawa <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-800">client_uuid</code> unik sehingga pengiriman ulang mengembalikan <code className="rounded bg-emerald-50 px-1 py-0.5 font-mono text-xs text-emerald-800">ALREADY_SYNCED</code>.
                      </>,
                      <>
                        Every offline receipt carries a unique <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-800">client_uuid</code> so retries return <code className="rounded bg-emerald-50 px-1 py-0.5 font-mono text-xs text-emerald-800">ALREADY_SYNCED</code>.
                      </>
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    {t(
                      <>
                        ID produk diurutkan menaik sebelum <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-800">lockForUpdate()</code> pesimistik untuk mencegah circular deadlock.
                      </>,
                      <>
                        SKU IDs are sorted ascending before pessimistic <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-800">lockForUpdate()</code> to prevent circular deadlocks.
                      </>
                    )}
                  </span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 min-w-0">
              <div className="flex items-center gap-2 text-[#1f6376]">
                <Printer className="w-4 h-4 shrink-0" />
                <h3 className="text-base font-bold text-slate-950">
                  {t("3. Bridge ESC/POS Android Native", "3. Native Android ESC/POS Bridge")}
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="min-w-0">
                    {t(
                      <>
                        Plugin Java Capacitor kustom (<code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-800 break-all">BluetoothSerialPlugin.java</code>) yang memanggil <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-800 break-all">createRfcommSocketToServiceRecord</code>.
                      </>,
                      <>
                        Custom Capacitor Java plugin (<code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-800 break-all">BluetoothSerialPlugin.java</code>) calling <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-800 break-all">createRfcommSocketToServiceRecord</code>.
                      </>
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    {t(
                      <>
                        Mengirim byte mentah Base64 ESC/POS langsung ke printer thermal 58mm/80mm di bawah <strong className="text-slate-900">1,2 detik</strong> tanpa cloud printing.
                      </>,
                      <>
                        Streams raw Base64 ESC/POS bytes to 58mm/80mm thermal printers in under <strong className="text-slate-900">1.2 seconds</strong> without cloud printing.
                      </>
                    )}
                  </span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 min-w-0">
              <div className="flex items-center gap-2 text-[#1f6376]">
                <Zap className="w-4 h-4 shrink-0" />
                <h3 className="text-base font-bold text-slate-950">
                  {t("4. SQL Relasional untuk SHU RAT", "4. Relational SQL for SHU RAT")}
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    {t(
                      <>
                        Menggantikan rekonsiliasi manual Excel <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-800">VLOOKUP</code> dengan agregasi SQL langsung di atas tabel ternormalisasi.
                      </>,
                      <>
                        Replaced manual multi-sheet Excel <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-800">VLOOKUP</code> reconciliation with direct SQL aggregation over normalized tables.
                      </>
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    {t(
                      <>
                        Memangkas audit konsinyasi tahunan &amp; distribusi SHU dari <strong className="text-slate-900">3 hari kerja</strong> menjadi <strong className="text-emerald-700">&lt; 15 detik</strong>.
                      </>,
                      <>
                        Reduced annual consignment audits &amp; SHU distribution from <strong className="text-slate-900">3 business days</strong> to <strong className="text-emerald-700">&lt; 15 seconds</strong>.
                      </>
                    )}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Honest Engineering Trade-offs */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              {t("Pertimbangan Teknis & Batasan Sistem", "Engineering Trade-offs & Known Limitations")}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-amber-50/50 border border-amber-200/80 space-y-2">
              <h3 className="text-sm font-bold text-slate-900">
                {t("Selisih Stok Negatif Offline", "Offline Negative-Stock Variance")}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t(
                  "Jika dua tablet offline menjual unit terakhir bersamaan, sinkronisasi memprioritaskan kelengkapan uang masuk (tidak pernah menolak struk tunai yang sudah dibayar) dengan mencatat stok batch negatif sebagai penanda opname harian.",
                  "If two offline tablets sell the last unit concurrently, sync prioritizes financial completeness (never discarding a paid cash receipt) by recording negative batch stock that flags for daily stock opname."
                )}
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-amber-50/50 border border-amber-200/80 space-y-2">
              <h3 className="text-sm font-bold text-slate-900">
                {t("Eksekusi SHU Sinkron", "Synchronous SHU Execution")}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t(
                  "Berjalan sinkron di bawah 15 detik untuk ratusan anggota. Jika skala tumbuh hingga 10.000+ anggota, perhitungan perlu dipindahkan ke background queue job dengan polling progres.",
                  "Runs synchronously in <15s for hundreds of members. Scaling to 10,000+ cooperative members would require moving calculation into queued background jobs with progress polling."
                )}
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-amber-50/50 border border-amber-200/80 space-y-2">
              <h3 className="text-sm font-bold text-slate-900">
                {t("Validasi Saldo di App-Layer", "App-Layer Balance Guard")}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t(
                  <>
                    Pengecekan keseimbangan Debit=Kredit saat ini berjalan di dalam <code className="font-mono text-[11px] text-slate-800">JournalService</code>. Tahap penguatan berikutnya: aritmetika integer satuan terkecil &amp; deferred trigger PostgreSQL.
                  </>,
                  <>
                    Balance checks currently execute inside <code className="font-mono text-[11px] text-slate-800">JournalService</code>. Next hardening step: integer minor-unit arithmetic and deferred PostgreSQL constraint triggers.
                  </>
                )}
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Production Validation Table */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-700" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              {t("Metrik Validasi Produksi", "Production Validation Metrics")}
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500 border-b border-slate-200">
                <tr>
                  <th scope="col" className="px-5 py-3.5">{t("Parameter", "Parameter")}</th>
                  <th scope="col" className="px-5 py-3.5">{t("Sebelum", "Before")}</th>
                  <th scope="col" className="px-5 py-3.5">{t("Sesudah", "After")}</th>
                  <th scope="col" className="px-5 py-3.5">{t("Hasil Terverifikasi", "Verified Result")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-slate-900">
                    {t("Keandalan Jaringan POS", "POS Network Reliability")}
                  </td>
                  <td className="px-5 py-3.5 text-slate-500">
                    {t("Antrean macet saat Wi-Fi putus", "Queue stalls on Wi-Fi drop")}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-[#1f6376]">
                    Offline-First Outbox
                  </td>
                  <td className="px-5 py-3.5">
                    {t("1.000+ tx/bulan — nol hilang", "1,000+ monthly tx — zero loss")}
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-slate-900">
                    {t("Audit RAT & SHU", "RAT Audit & SHU")}
                  </td>
                  <td className="px-5 py-3.5 text-slate-500">
                    {t("3 hari kerja di Excel", "3 working days in Excel")}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-emerald-700">
                    {t("< 15 detik (SQL FIFO)", "< 15 seconds (SQL FIFO)")}
                  </td>
                  <td className="px-5 py-3.5">
                    {t("Neraca & SHU otomatis", "Automated balance sheet & SHU")}
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-slate-900">
                    {t("Kecepatan Cetak Struk", "Receipt Print Speed")}
                  </td>
                  <td className="px-5 py-3.5 text-slate-500">
                    {t("4–6 detik dialog browser", "4–6s browser dialog")}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-[#1f6376]">
                    {t("< 1,2 dtk (RFCOMM SPP)", "< 1.2s (RFCOMM SPP)")}
                  </td>
                  <td className="px-5 py-3.5">
                    {t("Streaming langsung byte ESC/POS", "Direct raw ESC/POS bytes")}
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-slate-900">
                    {t("Integritas Akuntansi", "Accounting Integrity")}
                  </td>
                  <td className="px-5 py-3.5 text-slate-500">
                    {t("Saldo manual rawan selisih", "Manual balances prone to drift")}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-emerald-700">
                    SAK-ETAP Double-Entry
                  </td>
                  <td className="px-5 py-3.5">
                    {t("0 downtime, rekonsiliasi 100%", "0 downtime, 100% reconciliation")}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </Reveal>
    </CaseStudyShell>
  );
}

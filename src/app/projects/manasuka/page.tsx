import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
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
import { LightboxImage, ReadingProgressBar } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Case Study: ERP & Offline-First POS — Koperasi Manasuka",
  description:
    "Architecture deep dive of Koperasi Manasuka ERP & POS: IndexedDB outbox synchronization, SAK-ETAP double-entry general ledger on PostgreSQL ACID, and native Android Bluetooth RFCOMM SPP thermal printing.",
  alternates: {
    canonical: "/projects/manasuka",
  },
};

export default function ManasukaCaseStudy() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900">
      <ReadingProgressBar />
      {/* Top sticky editorial bar */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-2">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex items-center gap-2.5">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              Live Production
            </span>
            <a
              href="https://opencoop-enterprise-demo.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full bg-slate-900 hover:bg-[#1f6376] text-white transition-colors"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://github.com/BroAegg/opencoop-enterprise-demo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Repo</span>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12 sm:py-16 space-y-16">
        {/* Hero Header */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="px-2.5 py-1 rounded-md font-semibold uppercase tracking-wider bg-[#eef7f9] text-[#1f6376] border border-[#1f6376]/20">
              Architecture Case Study
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white text-slate-600 border border-slate-200">
              Koperasi Manasuka UMB
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white text-slate-500 border border-slate-200">
              Live since Sep 2026
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-slate-950 leading-[1.1]">
            ERP &amp; Offline-First POS — Koperasi Manasuka
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            Production cooperative ERP &amp; retail POS combining an{" "}
            <strong className="font-semibold text-slate-900">IndexedDB Outbox Pattern</strong>, a{" "}
            <strong className="font-semibold text-slate-900">Double-Entry SAK-ETAP</strong> general ledger on PostgreSQL ACID, and a native Android Bluetooth thermal printing bridge via Java RFCOMM SPP.
          </p>

          {/* Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <div className="font-mono text-2xl sm:text-3xl font-bold text-slate-950 tabular-nums">0 Downtime</div>
              <div className="text-xs text-slate-500 mt-1">2+ Months Live Production</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <div className="font-mono text-2xl sm:text-3xl font-bold text-[#1f6376] tabular-nums">1,000+</div>
              <div className="text-xs text-slate-500 mt-1">Monthly POS Tx — Zero Loss</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <div className="font-mono text-2xl sm:text-3xl font-bold text-slate-950 tabular-nums">&lt; 1.2s</div>
              <div className="text-xs text-slate-500 mt-1">Thermal Print via RFCOMM SPP</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <div className="font-mono text-2xl sm:text-3xl font-bold text-emerald-700 tabular-nums">&lt; 15s</div>
              <div className="text-xs text-slate-500 mt-1">SHU RAT Audit (was 3 days)</div>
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
              caption="Executive cooperative dashboard displaying SAK-ETAP financial metrics, 12-month cashflow & SHU performance, asset composition, and real-time operational activity."
              priority
            />
          </div>
        </section>

        {/* Problem Statement */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#1f6376]" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              Problem Statement &amp; Operational Reality
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 min-w-0">
              <div className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-rose-50 text-rose-700 border border-rose-200">
                <WifiOff className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-slate-950">Network Drops at Campus POS Counters</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Campus retail counters experience intermittent Wi-Fi outages during busy break hours. Pure online web POS apps freeze the queue whenever requests time out. The terminal had to accept payments and print thermal receipts 100% offline.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 min-w-0">
              <div className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-amber-50 text-amber-700 border border-amber-200">
                <Clock className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-slate-950">3-Day Spreadsheet Audits &amp; Consignment Drift</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Reconciling UMKM supplier consignments and computing annual member profit-sharing (SHU RAT) across disconnected spreadsheets previously took 3 working days and created recurring cash-to-ledger discrepancies.
              </p>
            </div>
          </div>
        </section>

        {/* Architecture 1: Offline-First & Outbox Pattern */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#1f6376]" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              Architecture 1: Offline-First POS &amp; Outbox Synchronization
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Every checkout commits atomically to local IndexedDB (<code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">bermadani_pos_db</code>) with a client-generated UUID v4 before background batch sync to PostgreSQL.
          </p>

          {/* Clean Light Editorial SVG Diagram 1 */}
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

                {/* Node 1: Tablet POS */}
                <rect x="16" y="36" width="174" height="156" rx="12" fill="#f8fafc" stroke="#1f6376" strokeWidth="1.5" />
                <text x="103" y="64" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="13">POS Client UI</text>
                <text x="103" y="84" textAnchor="middle" fill="#475569" fontSize="11">Capacitor Tablet / PWA</text>
                <rect x="30" y="104" width="146" height="72" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
                <text x="103" y="128" textAnchor="middle" fill="#1f6376" fontSize="11" fontWeight="700">Checkout Event</text>
                <text x="103" y="148" textAnchor="middle" fill="#334155" fontSize="10" fontFamily="monospace">client_uuid (UUID v4)</text>
                <text x="103" y="164" textAnchor="middle" fill="#64748b" fontSize="9.5">USB Barcode + Touch</text>

                {/* Bluetooth Branch */}
                <path d="M 103 192 L 103 224" stroke="#1f6376" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#arrowTeal)" />
                <text x="103" y="246" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontWeight="700">Bluetooth RFCOMM SPP (&lt;1.2s)</text>

                {/* Arrow 1 -> 2 */}
                <path d="M 190 114 L 236 114" stroke="#1f6376" strokeWidth="1.5" markerEnd="url(#arrowTeal)" />
                <text x="213" y="102" textAnchor="middle" fill="#64748b" fontSize="9.5">Instant</text>

                {/* Node 2: IndexedDB */}
                <rect x="242" y="36" width="174" height="156" rx="12" fill="#eef7f9" stroke="#1f6376" strokeWidth="1.5" />
                <text x="329" y="64" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="13">Local IndexedDB</text>
                <text x="329" y="84" textAnchor="middle" fill="#1f6376" fontSize="11">Outbox Queue Store</text>
                <rect x="256" y="104" width="146" height="32" rx="6" fill="#ffffff" stroke="#cbd5e1" />
                <text x="329" y="124" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontFamily="monospace" fontWeight="600">Status: PENDING</text>
                <rect x="256" y="144" width="146" height="32" rx="6" fill="#ffffff" stroke="#e2e8f0" />
                <text x="329" y="164" textAnchor="middle" fill="#475569" fontSize="10">FIFO Timestamp Index</text>

                {/* Arrow 2 -> 3 */}
                <path d="M 416 114 L 462 114" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#arrowSlate)" />
                <text x="439" y="102" textAnchor="middle" fill="#64748b" fontSize="9.5">Online</text>

                {/* Node 3: Sync Worker */}
                <rect x="468" y="36" width="150" height="156" rx="12" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                <text x="543" y="64" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="13">Sync Worker</text>
                <text x="543" y="84" textAnchor="middle" fill="#475569" fontSize="11">Network Listener</text>
                <rect x="482" y="104" width="122" height="72" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
                <text x="543" y="124" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="600">Batch Outbox</text>
                <text x="543" y="144" textAnchor="middle" fill="#475569" fontSize="10">Exp. Backoff</text>
                <text x="543" y="162" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="600">Auto-Replay</text>

                {/* Arrow 3 -> 4 */}
                <path d="M 618 114 L 664 114" stroke="#059669" strokeWidth="1.5" markerEnd="url(#arrowEmerald)" />
                <text x="641" y="102" textAnchor="middle" fill="#059669" fontSize="9.5" fontWeight="600">HTTPS</text>

                {/* Node 4: PostgreSQL */}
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

        {/* Architecture 2: SAK-ETAP Double-Entry General Ledger */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-emerald-700" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              Architecture 2: Double-Entry General Ledger (SAK-ETAP)
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Every savings deposit, loan disbursement, and retail checkout posts paired <strong className="font-semibold text-slate-900">Debit &amp; Credit</strong> lines inside a database transaction guarded by fiscal-period locks.
          </p>

          {/* Clean Light Editorial SVG Diagram 2 */}
          <div className="p-4 sm:p-6 rounded-2xl bg-white border border-slate-200 overflow-x-auto">
            <div className="min-w-[780px]">
              <svg viewBox="0 0 840 240" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <marker id="arrowGreen2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669" />
                  </marker>
                </defs>

                {/* Operational Sources */}
                <rect x="16" y="28" width="176" height="162" rx="10" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
                <text x="104" y="56" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="13">Operational Sources</text>
                <rect x="30" y="72" width="148" height="28" rx="6" fill="#ffffff" stroke="#e2e8f0" />
                <text x="104" y="90" textAnchor="middle" fill="#334155" fontSize="10.5">POS Retail Sales</text>
                <rect x="30" y="108" width="148" height="28" rx="6" fill="#ffffff" stroke="#e2e8f0" />
                <text x="104" y="126" textAnchor="middle" fill="#334155" fontSize="10.5">Supplier FIFO Batches</text>
                <rect x="30" y="144" width="148" height="28" rx="6" fill="#ffffff" stroke="#e2e8f0" />
                <text x="104" y="162" textAnchor="middle" fill="#334155" fontSize="10.5">Savings &amp; Loan Payroll</text>

                {/* Arrow 1 -> 2 */}
                <path d="M 192 109 L 234 109" stroke="#059669" strokeWidth="1.5" markerEnd="url(#arrowGreen2)" />

                {/* Journal Vouchers */}
                <rect x="240" y="28" width="210" height="162" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
                <text x="345" y="56" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="13">Journal Vouchers</text>
                <rect x="254" y="72" width="182" height="48" rx="6" fill="#ffffff" stroke="#a7f3d0" />
                <text x="345" y="92" textAnchor="middle" fill="#065f46" fontSize="10.5" fontFamily="monospace" fontWeight="700">DEBIT: Cash / Receivables</text>
                <text x="345" y="110" textAnchor="middle" fill="#047857" fontSize="10" fontFamily="monospace">IDR X,XXX,XXX</text>
                <rect x="254" y="128" width="182" height="48" rx="6" fill="#ffffff" stroke="#fecdd3" />
                <text x="345" y="148" textAnchor="middle" fill="#9f1239" fontSize="10.5" fontFamily="monospace" fontWeight="700">CREDIT: Revenue / Payables</text>
                <text x="345" y="166" textAnchor="middle" fill="#be123c" fontSize="10" fontFamily="monospace">IDR X,XXX,XXX</text>

                {/* Balance constraint note */}
                <text x="345" y="216" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="700" fontFamily="monospace">
                  GUARD: SUM(Debit) === SUM(Credit)
                </text>

                {/* Arrow 2 -> 3 */}
                <path d="M 450 109 L 492 109" stroke="#059669" strokeWidth="1.5" markerEnd="url(#arrowGreen2)" />

                {/* General Ledger */}
                <rect x="498" y="28" width="140" height="162" rx="10" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
                <text x="568" y="56" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="13">General Ledger</text>
                <rect x="512" y="72" width="112" height="28" rx="6" fill="#ffffff" stroke="#e2e8f0" />
                <text x="568" y="90" textAnchor="middle" fill="#334155" fontSize="10.5">Asset Accounts</text>
                <rect x="512" y="108" width="112" height="28" rx="6" fill="#ffffff" stroke="#e2e8f0" />
                <text x="568" y="126" textAnchor="middle" fill="#334155" fontSize="10.5">Liabilities</text>
                <rect x="512" y="144" width="112" height="28" rx="6" fill="#ffffff" stroke="#e2e8f0" />
                <text x="568" y="162" textAnchor="middle" fill="#334155" fontSize="10.5">Equity &amp; SHU</text>

                {/* Arrow 3 -> 4 */}
                <path d="M 638 109 L 680 109" stroke="#059669" strokeWidth="1.5" markerEnd="url(#arrowGreen2)" />

                {/* Financial Statements */}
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

        {/* Technical Decisions */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#1f6376]" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              Key Technical Decisions
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 min-w-0">
              <div className="flex items-center gap-2 text-[#1f6376]">
                <Database className="w-4 h-4 shrink-0" />
                <h3 className="text-base font-bold text-slate-950">1. IndexedDB Over localStorage</h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Handles full product catalogs and multi-day offline queues without the ~5MB synchronous ceiling of localStorage.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Ordered indexing on <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-800">[status, created_at]</code> guarantees deterministic FIFO replay.</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 min-w-0">
              <div className="flex items-center gap-2 text-[#1f6376]">
                <RefreshCw className="w-4 h-4 shrink-0" />
                <h3 className="text-base font-bold text-slate-950">2. Idempotent Sync &amp; Deadlock Guard</h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Every offline receipt carries a unique <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-800">client_uuid</code> so retries return <code className="rounded bg-emerald-50 px-1 py-0.5 font-mono text-xs text-emerald-800">ALREADY_SYNCED</code>.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>SKU IDs are sorted ascending before pessimistic <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-800">lockForUpdate()</code> to prevent circular deadlocks.</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 min-w-0">
              <div className="flex items-center gap-2 text-[#1f6376]">
                <Printer className="w-4 h-4 shrink-0" />
                <h3 className="text-base font-bold text-slate-950">3. Native Android ESC/POS Bridge</h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="min-w-0">
                    Custom Capacitor Java plugin (<code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-800 break-all">BluetoothSerialPlugin.java</code>) calling <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-800 break-all">createRfcommSocketToServiceRecord</code>.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Streams raw Base64 ESC/POS bytes to 58mm/80mm thermal printers in under <strong className="text-slate-900">1.2 seconds</strong> without cloud printing.</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 min-w-0">
              <div className="flex items-center gap-2 text-[#1f6376]">
                <Zap className="w-4 h-4 shrink-0" />
                <h3 className="text-base font-bold text-slate-950">4. Relational SQL for SHU RAT</h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Replaced manual multi-sheet Excel <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-800">VLOOKUP</code> reconciliation with direct SQL aggregation over normalized tables.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Reduced annual consignment audits &amp; SHU distribution from <strong className="text-slate-900">3 business days</strong> to <strong className="text-emerald-700">&lt; 15 seconds</strong>.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Honest Engineering Trade-offs */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              Engineering Trade-offs &amp; Known Limitations
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-amber-50/50 border border-amber-200/80 space-y-2">
              <h3 className="text-sm font-bold text-slate-900">Offline Negative-Stock Variance</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                If two offline tablets sell the last unit concurrently, sync prioritizes financial completeness (never discarding a paid cash receipt) by recording negative batch stock that flags for daily stock opname.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-amber-50/50 border border-amber-200/80 space-y-2">
              <h3 className="text-sm font-bold text-slate-900">Synchronous SHU Execution</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Runs synchronously in &lt;15s for hundreds of members. Scaling to 10,000+ cooperative members would require moving calculation into queued background jobs with progress polling.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-amber-50/50 border border-amber-200/80 space-y-2">
              <h3 className="text-sm font-bold text-slate-900">App-Layer Balance Guard</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Balance checks currently execute inside <code className="font-mono text-[11px] text-slate-800">JournalService</code>. Next hardening step: integer minor-unit arithmetic and deferred PostgreSQL constraint triggers.
              </p>
            </div>
          </div>
        </section>

        {/* Production Validation Table */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-700" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              Production Validation Metrics
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500 border-b border-slate-200">
                <tr>
                  <th scope="col" className="px-5 py-3.5">Parameter</th>
                  <th scope="col" className="px-5 py-3.5">Before</th>
                  <th scope="col" className="px-5 py-3.5">After</th>
                  <th scope="col" className="px-5 py-3.5">Verified Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-slate-900">POS Network Reliability</td>
                  <td className="px-5 py-3.5 text-slate-500">Queue stalls on Wi-Fi drop</td>
                  <td className="px-5 py-3.5 font-semibold text-[#1f6376]">Offline-First Outbox</td>
                  <td className="px-5 py-3.5">1,000+ monthly tx &mdash; zero loss</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-slate-900">RAT Audit &amp; SHU</td>
                  <td className="px-5 py-3.5 text-slate-500">3 working days in Excel</td>
                  <td className="px-5 py-3.5 font-semibold text-emerald-700">&lt; 15 seconds (SQL FIFO)</td>
                  <td className="px-5 py-3.5">Automated balance sheet &amp; SHU</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-slate-900">Receipt Print Speed</td>
                  <td className="px-5 py-3.5 text-slate-500">4–6s browser dialog</td>
                  <td className="px-5 py-3.5 font-semibold text-[#1f6376]">&lt; 1.2s (RFCOMM SPP)</td>
                  <td className="px-5 py-3.5">Direct raw ESC/POS bytes</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-slate-900">Accounting Integrity</td>
                  <td className="px-5 py-3.5 text-slate-500">Manual balances prone to drift</td>
                  <td className="px-5 py-3.5 font-semibold text-emerald-700">SAK-ETAP Double-Entry</td>
                  <td className="px-5 py-3.5">0 downtime, 100% reconciliation</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Next Case Study & Bottom Navigation */}
        <section className="pt-10 border-t border-slate-200 space-y-6">
          <Link
            href="/projects/tekpang"
            className="group flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:border-[#1f6376]/40 hover:shadow-md sm:flex-row sm:items-center"
          >
            <div className="space-y-1">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#1f6376]">
                Next Case Study &middot; 02
              </p>
              <h3 className="text-lg font-bold tracking-tight text-slate-950 group-hover:text-[#1f6376] transition-colors">
                Academic Accreditation Portal &amp; Multi-Tenant CMS
              </h3>
              <p className="text-xs text-slate-500">
                Multi-tenant Next.js 14 ISR portal for 3 UMBandung study programs with PostgreSQL RBAC
              </p>
            </div>
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition-all duration-200 group-hover:border-[#1f6376] group-hover:bg-[#1f6376] group-hover:text-white">
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </Link>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Selected Work</span>
            </Link>

            <div className="flex items-center gap-3">
              <a
                href="https://opencoop-enterprise-demo.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full bg-slate-900 hover:bg-[#1f6376] text-white transition-colors"
              >
                <span>Open Live Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://github.com/BroAegg/opencoop-enterprise-demo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

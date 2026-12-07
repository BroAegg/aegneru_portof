import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ExternalLink,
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
  FileText,
  RefreshCw,
  Zap,
  AlertTriangle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Case Study: ERP & Offline-First POS — Koperasi Manasuka",
  description:
    "Deep-dive architecture of Koperasi Manasuka ERP & POS: IndexedDB outbox synchronization, SAK-ETAP double-entry general ledger on PostgreSQL ACID, and native Android Bluetooth RFCOMM SPP thermal printing.",
  alternates: {
    canonical: "/projects/manasuka",
  },
};

export default function ManasukaCaseStudy() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 selection:bg-purple-500/20 selection:text-purple-300">
      {/* Top sticky navigation bar */}
      <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#09090b]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
          <Link
            href="/#showcase"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-200 group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse mr-1.5" />
              Live Production
            </span>
            <a
              href="https://opencoop-enterprise-demo.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-purple-600 hover:bg-purple-500 text-white transition-colors shadow-sm shadow-purple-900/40"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://github.com/BroAegg/opencoop-enterprise-demo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-white/10 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Repository</span>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        {/* Hero Header */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-purple-500/10 text-purple-400 border border-purple-500/20">
              Architecture Deep Dive
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
              Koperasi Manasuka UMB
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-zinc-800 text-zinc-400 border border-white/5">
              Production since Sep 2026
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-space leading-tight">
            ERP &amp; Offline-First POS System — Koperasi Manasuka
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 max-w-3xl leading-relaxed">
            Production cooperative ERP &amp; retail POS combining an{" "}
            <span className="text-purple-300 font-medium">IndexedDB Outbox Pattern</span>, a{" "}
            <span className="text-blue-300 font-medium">Double-Entry SAK-ETAP</span> general ledger on PostgreSQL ACID, and native Android Bluetooth thermal printing via Java RFCOMM SPP.
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-zinc-900/60 border border-white/10">
              <div className="text-2xl sm:text-3xl font-bold text-white font-space">0 Downtime</div>
              <div className="text-xs text-zinc-400 mt-1">2+ Months of Live Production</div>
            </div>
            <div className="p-4 rounded-xl bg-zinc-900/60 border border-white/10">
              <div className="text-2xl sm:text-3xl font-bold text-purple-400 font-space">1,000+</div>
              <div className="text-xs text-zinc-400 mt-1">Tx/Month — Zero Data Loss</div>
            </div>
            <div className="p-4 rounded-xl bg-zinc-900/60 border border-white/10">
              <div className="text-2xl sm:text-3xl font-bold text-blue-400 font-space">&lt; 1.2s</div>
              <div className="text-xs text-zinc-400 mt-1">Thermal Receipt via Bluetooth SPP</div>
            </div>
            <div className="p-4 rounded-xl bg-zinc-900/60 border border-white/10">
              <div className="text-2xl sm:text-3xl font-bold text-emerald-400 font-space">&lt; 15s</div>
              <div className="text-xs text-zinc-400 mt-1">Consignment Audit &amp; SHU (was 3 days)</div>
            </div>
          </div>

          {/* Live System Visual Preview */}
          <div className="pt-4">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/70 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 bg-zinc-900 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="rounded bg-zinc-950/80 px-3 py-0.5 text-[11px] font-mono text-zinc-400 truncate max-w-[260px]">
                  opencoop-enterprise-demo.vercel.app
                </span>
                <a
                  href="https://opencoop-enterprise-demo.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold text-purple-400 hover:text-purple-300 inline-flex items-center gap-1"
                >
                  Open Live <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="relative aspect-[16/9] w-full bg-zinc-950">
                <Image
                  src="/projects/koperasi-bermadani.png"
                  alt="Koperasi Manasuka ERP Executive Dashboard"
                  fill
                  sizes="(max-width: 768px) 100vw, 1100px"
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Problem Statement */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-purple-400" />
            <h2 className="text-2xl font-bold text-white font-space">Problem Statement &amp; Business Challenges</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-zinc-900/40 border border-white/10 space-y-3 min-w-0">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20">
                <WifiOff className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-white">Network Instability at POS Terminals</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Koperasi Manasuka&apos;s campus retail counter operates under fluctuating Wi-Fi and cellular coverage. During peak breaks, internet drops stalled pure client-server checkout workflows. The terminal had to process sales and print thermal receipts 100% reliably without an active network.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-zinc-900/40 border border-white/10 space-y-3 min-w-0">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-white">Delayed Bookkeeping &amp; Annual Member Audit (RAT)</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Before digitization, reconciling supplier consignment stock and calculating annual member profit-sharing (SHU) for the RAT took up to 3 working days in spreadsheets — exposing the cooperative to cash discrepancies, FIFO valuation errors, and audit delays.
              </p>
            </div>
          </div>
        </section>

        {/* Architecture 1: Offline-First & Outbox Pattern */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-blue-400" />
            <h2 className="text-2xl font-bold text-white font-space">Architecture 1: Offline-First POS &amp; Outbox Pattern</h2>
          </div>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            To guarantee uninterrupted checkout during outages, the client implements the{" "}
            <span className="text-zinc-200 font-semibold">Transactional Client Outbox</span> pattern. Every sale commits locally to IndexedDB with a client-generated UUID before background batch synchronization to PostgreSQL.
          </p>

          {/* Clean Fixed SVG Diagram 1 */}
          <div className="p-4 sm:p-6 rounded-2xl bg-zinc-900/60 border border-white/10 overflow-x-auto">
            <div className="min-w-[780px]">
              <svg viewBox="0 0 840 265" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.06" />
                  </linearGradient>
                  <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.06" />
                  </linearGradient>
                  <linearGradient id="emeraldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.06" />
                  </linearGradient>
                  <marker id="arrowGray" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 8 5 L 0 9 z" fill="#71717a" />
                  </marker>
                  <marker id="arrowPurple" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 8 5 L 0 9 z" fill="#a78bfa" />
                  </marker>
                  <marker id="arrowEmerald" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 8 5 L 0 9 z" fill="#34d399" />
                  </marker>
                </defs>

                {/* Node 1: Tablet POS */}
                <rect x="16" y="40" width="174" height="156" rx="12" fill="url(#purpleGrad)" stroke="#8b5cf6" strokeWidth="1.5" />
                <text x="103" y="68" textAnchor="middle" fill="#ffffff" fontWeight="700" fontSize="13">POS Client UI</text>
                <text x="103" y="88" textAnchor="middle" fill="#a1a1aa" fontSize="11">Capacitor Tablet / PWA</text>
                <rect x="30" y="108" width="146" height="70" rx="8" fill="#18181b" stroke="#3f3f46" strokeWidth="1" />
                <text x="103" y="132" textAnchor="middle" fill="#c084fc" fontSize="11" fontWeight="600">Checkout Event</text>
                <text x="103" y="152" textAnchor="middle" fill="#a1a1aa" fontSize="10" fontFamily="monospace">client_uuid (UUID v4)</text>
                <text x="103" y="168" textAnchor="middle" fill="#71717a" fontSize="9.5">USB Barcode + Touch</text>

                {/* Bluetooth Thermal Branch */}
                <path d="M 103 196 L 103 226" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#arrowPurple)" />
                <text x="103" y="246" textAnchor="middle" fill="#c084fc" fontSize="10.5" fontWeight="600">Bluetooth RFCOMM SPP (&lt;1.2s)</text>

                {/* Arrow 1 -> 2 */}
                <path d="M 190 118 L 236 118" stroke="#a78bfa" strokeWidth="1.5" markerEnd="url(#arrowPurple)" />
                <text x="213" y="106" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">Instant</text>

                {/* Node 2: IndexedDB Outbox */}
                <rect x="242" y="40" width="174" height="156" rx="12" fill="url(#blueGrad)" stroke="#3b82f6" strokeWidth="1.5" />
                <text x="329" y="68" textAnchor="middle" fill="#ffffff" fontWeight="700" fontSize="13">Local IndexedDB</text>
                <text x="329" y="88" textAnchor="middle" fill="#60a5fa" fontSize="11">Outbox Queue Store</text>
                <rect x="256" y="108" width="146" height="32" rx="6" fill="#1e293b" stroke="#334155" />
                <text x="329" y="128" textAnchor="middle" fill="#93c5fd" fontSize="10.5" fontFamily="monospace">Status: PENDING</text>
                <rect x="256" y="148" width="146" height="30" rx="6" fill="#18181b" stroke="#27272a" />
                <text x="329" y="167" textAnchor="middle" fill="#a1a1aa" fontSize="10">FIFO Timestamp Index</text>

                {/* Arrow 2 -> 3 */}
                <path d="M 416 118 L 462 118" stroke="#71717a" strokeWidth="1.5" markerEnd="url(#arrowGray)" />
                <text x="439" y="106" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">Online</text>

                {/* Node 3: Sync Worker */}
                <rect x="468" y="40" width="150" height="156" rx="12" fill="#18181b" stroke="#3f3f46" strokeWidth="1.5" />
                <text x="543" y="68" textAnchor="middle" fill="#ffffff" fontWeight="700" fontSize="13">Sync Worker</text>
                <text x="543" y="88" textAnchor="middle" fill="#a1a1aa" fontSize="11">Network Listener</text>
                <rect x="482" y="108" width="122" height="70" rx="6" fill="#27272a" stroke="#3f3f46" />
                <text x="543" y="128" textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontWeight="600">Batch Outbox</text>
                <text x="543" y="147" textAnchor="middle" fill="#cbd5e1" fontSize="10">Exp. Backoff</text>
                <text x="543" y="166" textAnchor="middle" fill="#34d399" fontSize="10">Auto-Replay</text>

                {/* Arrow 3 -> 4 */}
                <path d="M 618 118 L 664 118" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#arrowEmerald)" />
                <text x="641" y="106" textAnchor="middle" fill="#34d399" fontSize="9.5">HTTPS</text>

                {/* Node 4: PostgreSQL Backend */}
                <rect x="670" y="40" width="154" height="156" rx="12" fill="url(#emeraldGrad)" stroke="#10b981" strokeWidth="1.5" />
                <text x="747" y="68" textAnchor="middle" fill="#ffffff" fontWeight="700" fontSize="13">PostgreSQL</text>
                <text x="747" y="88" textAnchor="middle" fill="#34d399" fontSize="11">ACID Ledger</text>
                <rect x="684" y="108" width="126" height="70" rx="6" fill="#064e3b" stroke="#047857" />
                <text x="747" y="128" textAnchor="middle" fill="#a7f3d0" fontSize="10.5" fontWeight="700">Idempotency Guard</text>
                <text x="747" y="147" textAnchor="middle" fill="#6ee7b7" fontSize="10">lockForUpdate()</text>
                <text x="747" y="166" textAnchor="middle" fill="#d1fae5" fontSize="9.5" fontFamily="monospace">SYNCED = true</text>
              </svg>
            </div>
          </div>

          <div className="space-y-3 text-sm text-zinc-400">
            <h4 className="font-semibold text-zinc-200">Transaction Execution Flow:</h4>
            <ol className="list-decimal list-inside space-y-2 pl-1">
              <li>
                <strong className="text-zinc-200">Local Atomic Commit:</strong> When the cashier taps &quot;Pay&quot;, the transaction is persisted immediately to IndexedDB with a UUID v4 <code className="text-purple-300 font-mono">client_uuid</code> and status <code className="text-amber-400 font-mono">PENDING</code>.
              </li>
              <li>
                <strong className="text-zinc-200">Instant Receipt Printing:</strong> The receipt prints immediately over Bluetooth Classic SPP without waiting on server latency.
              </li>
              <li>
                <strong className="text-zinc-200">Background Sync Worker:</strong> Once connectivity returns, queued transactions replay sequentially in FIFO timestamp order to <code className="text-purple-300 font-mono">/kasir/api/sync-offline</code>.
              </li>
              <li>
                <strong className="text-zinc-200">Idempotency &amp; Row-Locking:</strong> The backend checks <code className="text-purple-300 font-mono">client_uuid</code> uniqueness to avoid duplicate ledger postings, sorts SKU IDs ascending, and acquires <code className="text-emerald-300 font-mono">lockForUpdate()</code> before deducting FIFO inventory batches.
              </li>
            </ol>
          </div>
        </section>

        {/* Architecture 2: SAK-ETAP Double-Entry General Ledger */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-emerald-400" />
            <h2 className="text-2xl font-bold text-white font-space">Architecture 2: Double-Entry General Ledger Engine (SAK-ETAP)</h2>
          </div>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Koperasi Manasuka complies with Indonesian cooperative accounting standards (SAK-ETAP). Every operational event writes balanced paired entries (<span className="text-zinc-200 font-semibold">Debit &amp; Credit</span>) inside a single database transaction guarded by fiscal-period locking.
          </p>

          {/* Clean Fixed SVG Diagram 2 (100% English, Zero Overflow) */}
          <div className="p-4 sm:p-6 rounded-2xl bg-zinc-900/60 border border-white/10 overflow-x-auto">
            <div className="min-w-[780px]">
              <svg viewBox="0 0 840 240" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <marker id="arrowGreen" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 8 5 L 0 9 z" fill="#10b981" />
                  </marker>
                </defs>

                {/* Operational Sources */}
                <rect x="16" y="30" width="176" height="162" rx="10" fill="#18181b" stroke="#3f3f46" strokeWidth="1.5" />
                <text x="104" y="58" textAnchor="middle" fill="#ffffff" fontWeight="700" fontSize="13">Operational Sources</text>
                <rect x="30" y="74" width="148" height="28" rx="6" fill="#27272a" />
                <text x="104" y="92" textAnchor="middle" fill="#e4e4e7" fontSize="10.5">POS Retail Sales</text>
                <rect x="30" y="110" width="148" height="28" rx="6" fill="#27272a" />
                <text x="104" y="128" textAnchor="middle" fill="#e4e4e7" fontSize="10.5">Supplier FIFO Batches</text>
                <rect x="30" y="146" width="148" height="28" rx="6" fill="#27272a" />
                <text x="104" y="164" textAnchor="middle" fill="#e4e4e7" fontSize="10.5">Savings &amp; Loan Payroll</text>

                {/* Arrow 1 -> 2 */}
                <path d="M 192 111 L 234 111" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />

                {/* Journal Vouchers */}
                <rect x="240" y="30" width="210" height="162" rx="10" fill="#064e3b" fillOpacity="0.22" stroke="#10b981" strokeWidth="1.5" />
                <text x="345" y="58" textAnchor="middle" fill="#ffffff" fontWeight="700" fontSize="13">Journal Vouchers</text>
                <rect x="254" y="74" width="182" height="48" rx="6" fill="#022c22" stroke="#059669" />
                <text x="345" y="94" textAnchor="middle" fill="#6ee7b7" fontSize="10.5" fontFamily="monospace" fontWeight="600">DEBIT: Cash / Receivables</text>
                <text x="345" y="112" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontFamily="monospace">IDR X,XXX,XXX</text>
                <rect x="254" y="130" width="182" height="48" rx="6" fill="#022c22" stroke="#059669" />
                <text x="345" y="150" textAnchor="middle" fill="#fca5a5" fontSize="10.5" fontFamily="monospace" fontWeight="600">CREDIT: Revenue / Payables</text>
                <text x="345" y="168" textAnchor="middle" fill="#fecaca" fontSize="10" fontFamily="monospace">IDR X,XXX,XXX</text>

                {/* Balance constraint note */}
                <text x="345" y="216" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="700" fontFamily="monospace">
                  GUARD: SUM(Debit) === SUM(Credit)
                </text>

                {/* Arrow 2 -> 3 */}
                <path d="M 450 111 L 492 111" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />

                {/* General Ledger */}
                <rect x="498" y="30" width="140" height="162" rx="10" fill="#18181b" stroke="#3f3f46" strokeWidth="1.5" />
                <text x="568" y="58" textAnchor="middle" fill="#ffffff" fontWeight="700" fontSize="13">General Ledger</text>
                <rect x="512" y="74" width="112" height="28" rx="6" fill="#27272a" />
                <text x="568" y="92" textAnchor="middle" fill="#e4e4e7" fontSize="10.5">Asset Accounts</text>
                <rect x="512" y="110" width="112" height="28" rx="6" fill="#27272a" />
                <text x="568" y="128" textAnchor="middle" fill="#e4e4e7" fontSize="10.5">Liabilities</text>
                <rect x="512" y="146" width="112" height="28" rx="6" fill="#27272a" />
                <text x="568" y="164" textAnchor="middle" fill="#e4e4e7" fontSize="10.5">Equity &amp; SHU</text>

                {/* Arrow 3 -> 4 */}
                <path d="M 638 111 L 680 111" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />

                {/* Financial Statements */}
                <rect x="686" y="30" width="138" height="162" rx="10" fill="#1e1b4b" fillOpacity="0.45" stroke="#6366f1" strokeWidth="1.5" />
                <text x="755" y="58" textAnchor="middle" fill="#ffffff" fontWeight="700" fontSize="13">RAT Reports</text>
                <rect x="698" y="74" width="114" height="28" rx="6" fill="#312e81" />
                <text x="755" y="92" textAnchor="middle" fill="#e0e7ff" fontSize="10.5" fontWeight="600">Trial Balance</text>
                <rect x="698" y="110" width="114" height="28" rx="6" fill="#312e81" />
                <text x="755" y="128" textAnchor="middle" fill="#e0e7ff" fontSize="10.5" fontWeight="600">Income Statement</text>
                <rect x="698" y="146" width="114" height="28" rx="6" fill="#312e81" />
                <text x="755" y="164" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="700">SHU RAT &lt;15s</text>
              </svg>
            </div>
          </div>
        </section>

        {/* Technical Implementation & Design Decisions */}
        <section className="space-y-8">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-purple-400" />
            <h2 className="text-2xl font-bold text-white font-space">Technical Design Decisions &amp; Implementation</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Decision 1 */}
            <div className="p-6 rounded-2xl bg-zinc-900/40 border border-white/10 space-y-4 min-w-0">
              <div className="flex items-center gap-2 text-purple-400">
                <Database className="w-5 h-5 shrink-0" />
                <h3 className="text-lg font-semibold text-white">1. Why IndexedDB Instead of localStorage?</h3>
              </div>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-zinc-200">Storage Capacity:</strong> localStorage caps at ~5MB per domain, whereas IndexedDB stores full product catalogs, offline queues, and cached metadata reliably.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-zinc-200">Non-blocking Async I/O:</strong> Avoids blocking the tablet UI thread during rapid barcode scanning and receipt serialization.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-zinc-200">Ordered Queue Retrieval:</strong> Indexed on <code className="text-xs bg-zinc-800 text-purple-300 px-1 py-0.5 rounded font-mono break-words">[status, created_at]</code> for deterministic FIFO outbox replay.
                  </span>
                </li>
              </ul>
            </div>

            {/* Decision 2 */}
            <div className="p-6 rounded-2xl bg-zinc-900/40 border border-white/10 space-y-4 min-w-0">
              <div className="flex items-center gap-2 text-blue-400">
                <RefreshCw className="w-5 h-5 shrink-0" />
                <h3 className="text-lg font-semibold text-white">2. Sync Conflict Resolution &amp; Locking</h3>
              </div>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-zinc-200">Idempotency Guard:</strong> Each offline sale carries a unique <code className="text-xs bg-zinc-800 text-purple-300 px-1 py-0.5 rounded font-mono">client_uuid</code>. Retries after dropped connections return <code className="text-xs bg-zinc-800 text-emerald-300 px-1 py-0.5 rounded font-mono">ALREADY_SYNCED</code> without duplicate journals.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-zinc-200">Deadlock Prevention:</strong> Product IDs are sorted ascending before executing pessimistic <code className="text-xs bg-zinc-800 text-purple-300 px-1 py-0.5 rounded font-mono">lockForUpdate()</code>.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-zinc-200">FIFO Batch Deduction:</strong> Deducts oldest <code className="text-xs bg-zinc-800 text-purple-300 px-1 py-0.5 rounded font-mono">InventoryBatch</code> rows first for accurate supplier consignment cost accounting.
                  </span>
                </li>
              </ul>
            </div>

            {/* Decision 3 */}
            <div className="p-6 rounded-2xl bg-zinc-900/40 border border-white/10 space-y-4 min-w-0">
              <div className="flex items-center gap-2 text-emerald-400">
                <Printer className="w-5 h-5 shrink-0" />
                <h3 className="text-lg font-semibold text-white">3. Native Bluetooth ESC/POS Bridge</h3>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Standard mobile browsers cannot talk to Bluetooth Classic SPP thermal printers directly:
              </p>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="min-w-0">
                    Built a custom <strong className="text-zinc-200">Capacitor Java Plugin</strong> (<code className="text-xs bg-zinc-800 text-purple-300 px-1 py-0.5 rounded font-mono break-all">BluetoothSerialPlugin.java</code>) invoking{" "}
                    <code className="text-xs bg-zinc-800 text-purple-300 px-1 py-0.5 rounded font-mono break-all">
                      createRfcommSocketToServiceRecord
                    </code>{" "}
                    with standard SPP UUID.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    Streams raw binary <strong className="text-zinc-200">ESC/POS (58mm/80mm)</strong> commands directly to the socket output stream in <strong className="text-emerald-400">&lt; 1.2 seconds</strong>.
                  </span>
                </li>
              </ul>
            </div>

            {/* Decision 4 */}
            <div className="p-6 rounded-2xl bg-zinc-900/40 border border-white/10 space-y-4 min-w-0">
              <div className="flex items-center gap-2 text-amber-400">
                <Zap className="w-5 h-5 shrink-0" />
                <h3 className="text-lg font-semibold text-white">4. SQL Optimization: Consignment &amp; SHU RAT</h3>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Annual dividend distribution (SHU) aggregates member savings weights and retail transaction volumes across the entire fiscal year:
              </p>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    Replaced manual multi-sheet Excel <code className="text-xs bg-zinc-800 text-purple-300 px-1 py-0.5 rounded font-mono">VLOOKUP</code> workflows with relational SQL aggregation over normalized savings, loan, and POS tables.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    Cut annual consignment audit and SHU RAT calculation from <strong className="text-zinc-200">3 working days</strong> to <strong className="text-emerald-400">&lt; 15 seconds</strong>.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Honest Engineering Trade-offs & Known Limitations */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            <h2 className="text-2xl font-bold text-white font-space">Engineering Trade-offs &amp; Known Limitations</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-zinc-900/40 border border-amber-500/20 space-y-2">
              <h3 className="text-sm font-bold text-amber-300">Offline Negative-Stock Variance</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                When two offline tablets sell the last physical unit simultaneously, sync prioritizes financial completeness (never dropping a completed cash sale) by allowing negative batch stock that flags for daily stock opname.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-zinc-900/40 border border-amber-500/20 space-y-2">
              <h3 className="text-sm font-bold text-amber-300">Synchronous SHU Computation</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Current SHU calculation runs synchronously in &lt;15s for hundreds of members. Scaling beyond 10,000+ members would require offloading to asynchronous queue jobs with progress polling.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-zinc-900/40 border border-amber-500/20 space-y-2">
              <h3 className="text-sm font-bold text-amber-300">Application-Layer Balance Rounding</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Double-entry balance enforcement currently lives in <code className="text-[11px] font-mono text-zinc-300">JournalService</code>. Adding database-level deferred constraint triggers and integer minor-unit arithmetic is planned for stricter defense-in-depth.
              </p>
            </div>
          </div>
        </section>

        {/* Real Production Metrics Table */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <h2 className="text-2xl font-bold text-white font-space">Production Validation Metrics</h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-zinc-900/30">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-zinc-800/50 text-xs uppercase tracking-wider text-zinc-400 border-b border-white/10">
                <tr>
                  <th scope="col" className="px-5 py-4">System Parameter</th>
                  <th scope="col" className="px-5 py-4">Before System</th>
                  <th scope="col" className="px-5 py-4">After Implementation</th>
                  <th scope="col" className="px-5 py-4">Impact &amp; Reliability</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-zinc-300">
                <tr className="hover:bg-white/[0.02]">
                  <td className="px-5 py-4 font-medium text-white">
                    <span className="inline-flex items-center gap-2">
                      <FileText className="w-4 h-4 text-purple-400 shrink-0" />
                      POS Network Reliability
                    </span>
                  </td>
                  <td className="px-5 py-4 text-zinc-500">Queue stalls on Wi-Fi drop</td>
                  <td className="px-5 py-4 text-emerald-400 font-semibold">Offline-First (Outbox)</td>
                  <td className="px-5 py-4 text-zinc-400">1,000+ monthly tx — zero data loss</td>
                </tr>
                <tr className="hover:bg-white/[0.02]">
                  <td className="px-5 py-4 font-medium text-white">
                    <span className="inline-flex items-center gap-2">
                      <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                      RAT Audit &amp; Consignment
                    </span>
                  </td>
                  <td className="px-5 py-4 text-zinc-500">3 working days in spreadsheets</td>
                  <td className="px-5 py-4 text-emerald-400 font-semibold">&lt; 15 seconds (SQL FIFO)</td>
                  <td className="px-5 py-4 text-zinc-400">Automated balance sheet &amp; SHU</td>
                </tr>
                <tr className="hover:bg-white/[0.02]">
                  <td className="px-5 py-4 font-medium text-white">
                    <span className="inline-flex items-center gap-2">
                      <Printer className="w-4 h-4 text-blue-400 shrink-0" />
                      Cashier Receipt Print Speed
                    </span>
                  </td>
                  <td className="px-5 py-4 text-zinc-500">4–6s via browser print dialog</td>
                  <td className="px-5 py-4 text-emerald-400 font-semibold">&lt; 1.2s (RFCOMM SPP)</td>
                  <td className="px-5 py-4 text-zinc-400">Raw ESC/POS bytes — offline-ready</td>
                </tr>
                <tr className="hover:bg-white/[0.02]">
                  <td className="px-5 py-4 font-medium text-white">
                    <span className="inline-flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                      Accounting Compliance
                    </span>
                  </td>
                  <td className="px-5 py-4 text-zinc-500">Manual balances prone to drift</td>
                  <td className="px-5 py-4 text-emerald-400 font-semibold">SAK-ETAP Double-Entry</td>
                  <td className="px-5 py-4 text-zinc-400">ACID transactions &amp; period locks</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Tech Stack Summary */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-white font-space">Technologies Used</h3>
          <div className="flex flex-wrap gap-2">
            {[
              "Laravel (DDD)",
              "React & Inertia.js",
              "Next.js (Public Demo)",
              "TypeScript",
              "Tailwind CSS",
              "PostgreSQL ACID",
              "SAK-ETAP Accounting",
              "IndexedDB Outbox",
              "Capacitor Android",
              "Java RFCOMM SPP",
              "ESC/POS Thermal Protocol",
              "REST API",
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-xs font-medium rounded-lg bg-zinc-900 border border-white/10 text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Bottom Navigation */}
        <section className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/#showcase"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/10 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex items-center gap-3">
            <a
              href="https://opencoop-enterprise-demo.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-xl bg-purple-600 hover:bg-purple-500 text-white transition-colors"
            >
              <span>Open Live Demo</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/BroAegg/opencoop-enterprise-demo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-white/10 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

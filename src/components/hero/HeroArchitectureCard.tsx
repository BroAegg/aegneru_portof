"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Database,
  WifiOff,
  Printer,
  CheckCircle2,
  ExternalLink,
  ArrowRight,
  ShieldCheck,
  Terminal,
} from "lucide-react";

type PillarId = "offline" | "ledger" | "hardware";

interface ArchitecturePillar {
  id: PillarId;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  badge: string;
  headline: string;
  metric: string;
  metricCaption: string;
  points: string[];
  codeSnippet: string;
}

const pillars: ArchitecturePillar[] = [
  {
    id: "offline",
    label: "Offline-First POS",
    shortLabel: "Offline POS",
    icon: WifiOff,
    badge: "IndexedDB Outbox",
    headline: "Zero lost sales during campus Wi-Fi drops",
    metric: "1,000+ tx/mo",
    metricCaption: "Idempotent client_uuid sync + lockForUpdate()",
    points: [
      "Local checkout writes commit immediately to IndexedDB (bermadani_pos_db)",
      "Background worker replays pending outbox in FIFO order on reconnect",
      "Sorted SKU row-locking prevents deadlocks on concurrent sync batches",
    ],
    codeSnippet: `// HandlesPosOfflineSync.php — Idempotency & Deadlock Guard
$existing = PosTransaction::where('client_uuid', $uuid)->first();
if ($existing) return ['status' => 'ALREADY_SYNCED'];
$ids = collect($items)->pluck('product_id')->unique()->sort();
$products = Product::whereIn('id', $ids)->lockForUpdate()->get();`,
  },
  {
    id: "ledger",
    label: "Double-Entry GL",
    shortLabel: "SAK-ETAP GL",
    icon: Database,
    badge: "PostgreSQL ACID",
    headline: "100% financial reconciliation with zero discrepancy",
    metric: "0 Downtime",
    metricCaption: "2+ months live production • SHU RAT < 15s",
    points: [
      "Every savings, loan, and retail event writes paired Debit & Credit entries",
      "Fiscal period lock blocks backdated entries into closed accounting months",
      "Annual SHU RAT calculation reduced from 3 days of spreadsheets to < 15s",
    ],
    codeSnippet: `// JournalService.php — Atomic Balance Enforcement
DB::transaction(function () use ($data) {
  $period = $this->fiscalPeriodService->ensurePeriodOpen($date);
  if (round($totalDebit, 2) !== round($totalCredit, 2)) {
    throw new InvalidArgumentException('Unbalanced journal');
  }
});`,
  },
  {
    id: "hardware",
    label: "Bluetooth ESC/POS",
    shortLabel: "ESC/POS Bridge",
    icon: Printer,
    badge: "Android Native",
    headline: "Direct thermal receipt printing without cloud lag",
    metric: "< 1.2s",
    metricCaption: "Capacitor + Java RFCOMM SPP socket (58mm/80mm)",
    points: [
      "Custom Android Capacitor plugin opens Bluetooth Classic RFCOMM SPP socket",
      "Streams raw Base64 ESC/POS byte commands directly to OutputStream",
      "Works 100% offline alongside USB OTG barcode scanner (no keyboard popup)",
    ],
    codeSnippet: `// BluetoothSerialPlugin.java — Native RFCOMM SPP Bridge
private static final UUID SPP_UUID =
  UUID.fromString("00001101-0000-1000-8000-00805F9B34FB");
socket = device.createRfcommSocketToServiceRecord(SPP_UUID);
outputStream.write(Base64.decode(base64Value, Base64.DEFAULT));`,
  },
];

export default function HeroArchitectureCard() {
  const [activeId, setActiveId] = useState<PillarId>("offline");
  const active = pillars.find((p) => p.id === activeId) || pillars[0];

  return (
    <div className="relative w-full rounded-2xl border border-dark-border bg-dark-card/95 p-5 sm:p-6 shadow-2xl shadow-black/40 backdrop-blur-xl">
      {/* Top Status Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dark-border/80 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <div>
            <div className="text-xs font-bold tracking-wide text-foreground">
              Koperasi Manasuka — Production ERP
            </div>
            <div className="text-[11px] text-muted">
              Laravel • React/Inertia • PostgreSQL • Capacitor
            </div>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[10.5px] font-semibold text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Live since Sep 2026
        </span>
      </div>

      {/* Interactive Pillar Tabs */}
      <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl border border-dark-border/70 bg-dark/80 p-1">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          const isSelected = pillar.id === activeId;
          return (
            <button
              key={pillar.id}
              type="button"
              onClick={() => setActiveId(pillar.id)}
              className={`flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-[11px] font-semibold transition-all cursor-pointer ${
                isSelected
                  ? "bg-accent text-white shadow-md shadow-accent/25"
                  : "text-muted hover:bg-dark-hover hover:text-foreground"
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{pillar.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Active Pillar Content */}
      <div className="mt-4 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-block rounded-md border border-accent/30 bg-accent/10 px-2 py-0.5 text-[10px] font-mono font-semibold text-accent">
              {active.badge}
            </span>
            <h2 className="mt-1.5 font-heading text-base font-bold text-foreground sm:text-lg">
              {active.headline}
            </h2>
          </div>
          <div className="shrink-0 rounded-xl border border-dark-border bg-dark/90 px-3 py-2 text-right">
            <div className="font-heading text-base font-extrabold text-emerald-400 sm:text-lg">
              {active.metric}
            </div>
            <div className="text-[9.5px] text-muted max-w-[130px] leading-tight mt-0.5">
              {active.metricCaption}
            </div>
          </div>
        </div>

        {/* Bullet Proof Points */}
        <ul className="space-y-1.5 text-xs text-muted">
          {active.points.map((point) => (
            <li key={point} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span className="leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>

        {/* Authentic Code Peek */}
        <div className="rounded-xl border border-dark-border/90 bg-[#07070c] p-3">
          <div className="mb-1.5 flex items-center justify-between text-[10px] font-mono text-muted/70">
            <span className="inline-flex items-center gap-1.5">
              <Terminal className="h-3 w-3 text-accent" />
              Production Implementation
            </span>
            <span className="text-emerald-400/80">Verified in Repo</span>
          </div>
          <pre className="overflow-x-auto font-mono text-[10.5px] leading-relaxed text-zinc-300">
            <code>{active.codeSnippet}</code>
          </pre>
        </div>

        {/* Direct Action Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <Link
            href="/projects/manasuka"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
          >
            Read Full Architecture Case Study
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <a
            href="https://opencoop-enterprise-demo.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-accent/40 bg-accent/15 px-3 py-1.5 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-white"
          >
            Try Live ERP Demo
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </div>
  );
}

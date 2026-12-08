"use client";

import {
  Cpu,
  Radio,
  Activity,
  ShieldCheck,
  AlertTriangle,
  Layers,
} from "lucide-react";
import { CaseStudyShell } from "@/components/projects/CaseStudyShell";
import { LightboxImage, Reveal } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function RfidQcCaseStudyContent() {
  const { t } = useLanguage();

  return (
    <CaseStudyShell
      statusBadge={t("Selesai · Hardware + Web", "Completed · Hardware + Web")}
      statusTone="completed"
      repoUrl="https://github.com/BroAegg/Monitoring-QC-RFID"
      nextProject={{
        number: "01",
        title: t(
          "Sistem ERP & Kasir POS Offline-First — Koperasi Manasuka",
          "ERP & Offline-First POS System — Koperasi Manasuka"
        ),
        href: "/projects/manasuka",
        subtitle: t(
          "Kembali ke Proyek Utama: IndexedDB Outbox, buku besar SAK-ETAP & Android RFCOMM SPP",
          "Return to Flagship: IndexedDB Outbox, SAK-ETAP ledger & Android RFCOMM SPP"
        ),
      }}
    >
      {/* Hero */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="rounded-md border border-[#1f6376]/20 bg-[#eef7f9] px-2.5 py-1 font-semibold uppercase tracking-wider text-[#1f6376]">
            {t("Studi Kasus 06", "Case Study 06")}
          </span>
          <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-slate-600">
            {t("QC Lini Produksi Garmen", "Garment Assembly Line QC")}
          </span>
          <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-slate-500">
            {t("2024 · IoT & Telemetri Real-Time", "2024 · IoT & Real-Time Telemetry")}
          </span>
        </div>

        <h1 className="text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl">
          {t(
            "Sistem Monitoring QC Pabrik Real-Time (IoT)",
            "Real-Time Factory QC Telemetry (IoT)"
          )}
        </h1>

        <p className="max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {t(
            <>
              Sistem pemantauan kualitas produksi end-to-end dari perangkat keras ke browser yang menghubungkan{" "}
              <strong className="font-semibold text-slate-900">
                firmware dual-reader RFID pada ESP32 (C/C++)
              </strong>{" "}
              dengan backend telemetri real-time (Django Channels / Redis pub-sub / WebSocket) dan dashboard produksi React &mdash; menggantikan pencatatan kertas manual di lantai pabrik garmen.
            </>,
            <>
              End-to-end hardware-to-browser quality control monitoring connecting{" "}
              <strong className="font-semibold text-slate-900">
                ESP32 dual-reader RFID firmware (C/C++)
              </strong>{" "}
              with a real-time WebSocket / Redis pub-sub telemetry backend and a React production dashboard &mdash; replacing manual paper QC tally sheets on the garment floor.
            </>
          )}
        </p>

        {/* Key Specs Strip */}
        <div className="grid grid-cols-2 gap-4 pt-2 md:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-2xl font-bold text-[#1f6376] sm:text-3xl">
              Dual UART
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {t("Reader Reject & Finish", "Reject & Finish Readers")}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-2xl font-bold tabular-nums text-slate-950 sm:text-3xl">
              {t("3.000 ms", "3,000ms")}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {t("Proteksi Debounce Hardware", "Hardware Debounce Guard")}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-2xl font-bold text-slate-950 sm:text-3xl">
              WebSocket
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {t("Push Dashboard Real-Time", "Live Dashboard Push")}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-2xl font-bold text-emerald-700 sm:text-3xl">
              ESP32 C++
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {t("Notifikasi LED + Buzzer", "LED + Buzzer Feedback")}
            </div>
          </div>
        </div>

        <div className="pt-3">
          <LightboxImage
            src="/projects/rfid-qc.png"
            alt="Monitoring RFID Production Dashboard"
            browserLabel="localhost · Monitoring RFID React Dashboard"
            statusLabel={t("Pratinjau Aplikasi", "Application Preview")}
            statusTone="local"
            caption={t(
              "Dashboard monitoring QC berbasis React yang menampilkan komposisi Sewing Output (Good, Reject, Rework, Hasper), grafik tren produksi per jam, dan capaian target shift.",
              "React QC command dashboard showing live Sewing Output breakdown (Good, Reject, Rework, Hasper), hourly production trend chart, and shift target attainment."
            )}
            priority
          />
        </div>
      </section>

      {/* Hardware-to-Browser Architecture */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-[#1f6376]" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              {t(
                "Alur Telemetri Hardware ke Dashboard",
                "Hardware-to-Dashboard Telemetry Pipeline"
              )}
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <svg
              viewBox="0 0 880 240"
              className="mx-auto h-auto w-full min-w-[680px]"
              role="img"
              aria-label="ESP32 RFID to React real-time QC telemetry architecture diagram"
            >
              <defs>
                <marker id="arrow-iot" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#1f6376" />
                </marker>
              </defs>

              <rect x="20" y="30" width="165" height="75" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
              <text x="102" y="54" textAnchor="middle" fill="#b91c1c" fontSize="10" fontFamily="monospace" fontWeight="700">READER A · GPIO 16</text>
              <text x="102" y="74" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">REJECT Scanner</text>
              <text x="102" y="92" textAnchor="middle" fill="#64748b" fontSize="9.5">HardwareSerial(2)</text>

              <rect x="20" y="135" width="165" height="75" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
              <text x="102" y="159" textAnchor="middle" fill="#047857" fontSize="10" fontFamily="monospace" fontWeight="700">READER B · GPIO 25</text>
              <text x="102" y="179" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">FINISH Scanner</text>
              <text x="102" y="197" textAnchor="middle" fill="#64748b" fontSize="9.5">HardwareSerial(1)</text>

              <line x1="185" y1="68" x2="235" y2="105" stroke="#1f6376" strokeWidth="1.6" markerEnd="url(#arrow-iot)" />
              <line x1="185" y1="172" x2="235" y2="135" stroke="#1f6376" strokeWidth="1.6" markerEnd="url(#arrow-iot)" />

              <rect x="242" y="45" width="185" height="150" rx="12" fill="#eef7f9" stroke="#1f6376" strokeWidth="1.5" />
              <text x="334" y="74" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontFamily="monospace" fontWeight="700">FIRMWARE (C/C++)</text>
              <text x="334" y="96" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">ESP32 Controller</text>
              <text x="334" y="118" textAnchor="middle" fill="#334155" fontSize="10.5">3s Cooldown Debounce</text>
              <text x="334" y="138" textAnchor="middle" fill="#334155" fontSize="10.5">UID LinkedList Guard</text>
              <text x="334" y="158" textAnchor="middle" fill="#475569" fontSize="10">LED + Buzzer (GPIO 2)</text>

              <line x1="427" y1="120" x2="473" y2="120" stroke="#1f6376" strokeWidth="1.8" markerEnd="url(#arrow-iot)" />

              <rect x="480" y="45" width="180" height="150" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="570" y="74" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontFamily="monospace" fontWeight="700">EVENT BROKER</text>
              <text x="570" y="96" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">Real-Time Backend</text>
              <text x="570" y="118" textAnchor="middle" fill="#475569" fontSize="10.5">Django Channels + Redis</text>
              <text x="570" y="138" textAnchor="middle" fill="#475569" fontSize="10.5">Serial / WebSocket Push</text>
              <text x="570" y="158" textAnchor="middle" fill="#64748b" fontSize="10">Work Order Persistence</text>

              <line x1="660" y1="120" x2="703" y2="120" stroke="#1f6376" strokeWidth="1.8" markerEnd="url(#arrow-iot)" />

              <rect x="710" y="45" width="150" height="150" rx="12" fill="#ffffff" stroke="#1f6376" strokeWidth="1.5" />
              <text x="785" y="74" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontFamily="monospace" fontWeight="700">COMMAND UI</text>
              <text x="785" y="96" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">React Monitor</text>
              <text x="785" y="118" textAnchor="middle" fill="#334155" fontSize="10.5">Good / Reject / Rework</text>
              <text x="785" y="138" textAnchor="middle" fill="#334155" fontSize="10.5">Hourly Output Trend</text>
              <text x="785" y="158" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="600">Shift Target Progress</text>
            </svg>
          </div>
        </section>
      </Reveal>

      {/* Firmware Code Excerpt */}
      <Reveal>
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Cpu className="h-5 w-5 text-[#1f6376]" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              {t(
                "State Machine Dual-Reader ESP32 Aktual",
                "Verified ESP32 Dual-Reader State Machine"
              )}
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5 font-mono text-xs text-slate-600">
              <span>RFID_ESP32/RFID_ESP32.ino &middot; handleReaderA() &amp; handleReaderB()</span>
              <span className="text-[#1f6376]">C++ · ESP32</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-slate-800 whitespace-pre-wrap break-words">
{`HardwareSerial RFID_A(2); // Reader A (REJECT) on GPIO 16 (Serial2)
HardwareSerial RFID_B(1); // Reader B (FINISH) on GPIO 25 (Serial1)
const long scanCooldown = 3000;

// Reader A records unique rejected garment UID; Reader B transitions it back to FINISH
if (millis() - lastScanTimeA > scanCooldown && RFID_A.available() > 0) {
  String cleanID = rawData.substring(1, 13);
  if (findUidIndex(cleanID) == -1) {
    rejectedUIDs.add(cleanID);
    rejectCount++;
    berhasilScan(); // 150ms LED + Buzzer confirmation on GPIO 2
  }
  lastScanTimeA = millis();
}`}
            </pre>
          </div>
        </section>
      </Reveal>

      {/* Engineering Highlights */}
      <Reveal>
        <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2">
            <Radio className="h-5 w-5 text-[#1f6376]" />
            <h3 className="text-base font-bold text-slate-950">
              {t("Proteksi Anti-Scan Ganda", "Anti-Duplicate Scan Guard")}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              {t(
                "Operator sering menahan tag RFID di dekat reader selama beberapa detik. Kombinasi jeda cooldown 3 detik dan pencarian UID mencegah penghitungan ganda pada antrean reject.",
                "Operators frequently hold garment RFID tags near a reader for several seconds. Combining a 3-second cooldown with a UID lookup prevents phantom double-counts in the reject queue."
              )}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2">
            <Activity className="h-5 w-5 text-[#1f6376]" />
            <h3 className="text-base font-bold text-slate-950">
              {t("Siklus Rework ke Finish", "Rework-to-Finish Loop")}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              {t(
                "Memindai UID garmen yang sebelumnya berstatus reject di Reader B otomatis mengurangi jumlah reject aktif dan menambah output selesai, menjaga saldo WIP lini tetap konsisten.",
                "Scanning a previously rejected garment UID at Reader B automatically decrements the active reject pool and increments finished output, keeping line WIP balances consistent."
              )}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2">
            <ShieldCheck className="h-5 w-5 text-[#1f6376]" />
            <h3 className="text-base font-bold text-slate-950">
              {t("Umpan Balik Fisik Operator", "Tactile Operator Feedback")}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              {t(
                "Lantai pabrik cukup bising dan operator fokus menjahit; pemicu LED + buzzer 150ms memberi konfirmasi langsung bahwa tag sudah terbaca tanpa perlu menengok monitor.",
                "Factory floors are loud and operators rarely watch monitors while sewing; triggering a crisp 150ms LED + buzzer confirmation tells the operator immediately that the tag registered."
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
              {t("Pertimbangan Teknis & Batasan Hardware", "Engineering Trade-offs & Hardware Constraints")}
            </h2>
          </div>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              <strong className="text-slate-900">
                {t("Memori RAM mikrokontroler volatil:", "Volatile MCU memory:")}
              </strong>{" "}
              {t(
                "Menyimpan daftar UID reject di RAM ESP32 (LinkedList) membuat validasi scan offline sangat cepat, tetapi pemadaman listrik mendadak menghapus state lokal kecuali dilakukan sinkronisasi ulang dari database backend saat boot.",
                "Tracking active rejected UIDs in ESP32 RAM (LinkedList) keeps scan validation instantaneous offline, but a sudden power loss clears local state unless re-hydrated from the backend database on boot."
              )}
            </li>
            <li>
              <strong className="text-slate-900">
                {t("Delay blocking pada buzzer:", "Blocking buzzer delay:")}
              </strong>{" "}
              {t(
                "Pemakaian delay(150) di fungsi berhasilScan() sederhana dan aman pada ritme kerja operator manusia, namun jika diperluas ke konveyor otomatis berkecepatan tinggi perlu diganti timer non-blocking millis().",
                "The 150ms delay(150) inside berhasilScan() is simple and safe at human sewing pace, though scaling to automated high-speed conveyors would require non-blocking millis() state timers."
              )}
            </li>
          </ul>
        </section>
      </Reveal>
    </CaseStudyShell>
  );
}

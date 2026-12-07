"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface ProjectCardItem {
  number: string;
  title: string;
  period: string;
  description: string;
  tags: string[];
  image: string;
  caseStudyUrl: string;
  liveUrl?: string;
  repoUrl?: string;
  badge?: {
    label: string;
    tone: "live" | "dev";
  };
  footerNote?: string;
}

const projectGrid: ProjectCardItem[] = [
  {
    number: "02",
    title: "Academic Accreditation Portal & Multi-Tenant CMS",
    period: "Jun – Jul 2026 · Freelance",
    description:
      "Multi-tenant portal for 3 UMB study programs built with Next.js 14 App Router, ISR, and PostgreSQL RBAC — achieving 100% Lighthouse SEO, sub-800ms loads, and 65% faster BAN-PT audit retrieval.",
    tags: ["Next.js 14", "TypeScript", "PostgreSQL", "RBAC"],
    image: "/projects/tekpang.png",
    caseStudyUrl: "/projects/tekpang",
    liveUrl: "https://tekpang.umbandung.ac.id/",
    repoUrl: "https://github.com/BroAegg/cms_prodi_tekpang_umbandung",
    badge: { label: "Live", tone: "live" },
  },
  {
    number: "03",
    title: "Automated Admissions Document OCR Pipeline",
    period: "2024 – 2026 · Undergraduate Thesis",
    description:
      "e-KTP identity extraction pipeline for 1,000+ applicants using OpenCV preprocessing (CLAHE, Bilateral Filter, Deskew, ROI crop), Tesseract OCR, and 16-digit NIK RegEx — reaching 94%+ accuracy while cutting verification time by 75%.",
    tags: ["Python", "OpenCV", "Tesseract OCR", "FastAPI"],
    image: "/projects/ocr-pmb.png",
    caseStudyUrl: "/projects/ocr-pmb",
    liveUrl: "https://ocr-pmb-umbandung.vercel.app/",
    repoUrl: "https://github.com/BroAegg/proyek_MachineLearning_analisis_data",
    badge: { label: "Live Demo", tone: "live" },
  },
  {
    number: "04",
    title: "PBF Pharmaceutical Regulatory ERP",
    period: "2024 – 2025 · 3-Person Team",
    description:
      "Frontend developer in a 3-person team building a pharmaceutical wholesale distribution ERP complying with Indonesian BPOM CDOB standards, pharmacist licensing (APJ, SIPA, NIB), and batch audit logging.",
    tags: ["Vite", "TypeScript", "Tailwind CSS", "Laravel 12"],
    image: "/projects/pbf-erp.png",
    caseStudyUrl: "/projects/pbf-erp",
    badge: { label: "In Development", tone: "dev" },
    footerNote: "Frontend role · Private repo",
  },
  {
    number: "05",
    title: "ZIS & Waqf Financial Portal — Lazismu Lengkong",
    period: "2024 · Islamic FinTech",
    description:
      "PSAK 109 Islamic donation accounting portal with 6 segregated fund clusters, 8 asnaf disbursement tracking, 12.5% amil cap, real-time nisab calculator, and automated DomPDF donation receipts.",
    tags: ["Laravel", "Livewire", "MySQL", "DomPDF"],
    image: "/projects/lazismu.png",
    caseStudyUrl: "/projects/lazismu",
    repoUrl: "https://github.com/BroAegg/Lazismu_Lengkong-php",
  },
  {
    number: "06",
    title: "Real-Time Factory QC Telemetry (IoT)",
    period: "2024 · Hardware + Web",
    description:
      "ESP32 dual-reader RFID firmware (C/C++) with 3-second debounce and buzzer feedback integrated with Django Channels WebSockets, Redis pub/sub, and React for live garment assembly-line QC tracking.",
    tags: ["ESP32", "RFID RC522", "Django Channels", "React"],
    image: "/projects/rfid-qc.png",
    caseStudyUrl: "/projects/rfid-qc",
    repoUrl: "https://github.com/BroAegg/Monitoring-QC-RFID",
  },
];

export default function SelectedWork() {
  return (
    <section id="work" className="py-20 sm:py-24 scroll-mt-16">
      <div className="mx-auto max-w-5xl px-6 space-y-12">
        {/* Section Header */}
        <Reveal>
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1f6376]">
              Selected Work
            </p>
            <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-slate-950 sm:text-4xl">
              Systems built for real operations.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Six core engineering projects &mdash; every card links to a dedicated architecture case study with real application captures, system diagrams, and honest trade-offs.
            </p>
          </div>
        </Reveal>

        {/* 01 — Flagship Case Study Card */}
        <Reveal>
          <article className="editorial-card overflow-hidden rounded-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Browser Frame Preview (7 cols) */}
              <div className="lg:col-span-7 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-50">
                <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  </div>
                  <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] text-slate-500 truncate max-w-[230px]">
                    opencoop-enterprise-demo.vercel.app
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                    Live
                  </span>
                </div>

                <Link
                  href="/projects/manasuka"
                  className="group relative block aspect-[16/10] w-full flex-1 overflow-hidden bg-slate-100"
                >
                  <Image
                    src="/projects/koperasi-bermadani.png"
                    alt="Koperasi Manasuka ERP Executive Dashboard"
                    fill
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    priority
                  />
                </Link>
              </div>

              {/* Editorial Breakdown (5 cols) */}
              <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-7 space-y-5">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-[#1f6376]">
                      01 &middot; FLAGSHIP
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">
                      Live since Sep 2026
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 leading-snug">
                    <Link
                      href="/projects/manasuka"
                      className="hover:text-[#1f6376] transition-colors"
                    >
                      Sistem ERP &amp; Offline-First POS &mdash; Koperasi Manasuka
                    </Link>
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-600">
                    End-to-end cooperative ERP and retail POS engineered for unreliable Wi-Fi environments. Combines a SAK-ETAP double-entry general ledger on PostgreSQL ACID, an IndexedDB offline outbox with idempotent sync, and native Android Bluetooth thermal printing (RFCOMM SPP).
                  </p>

                  {/* 3 Clean Proof Stats */}
                  <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 text-center">
                    <div>
                      <div className="font-mono text-xs font-bold text-slate-900 tabular-nums">
                        1,000+
                      </div>
                      <div className="text-[10px] text-slate-500">Tx/mo · 0 Loss</div>
                    </div>
                    <div className="border-x border-slate-200/80 px-1">
                      <div className="font-mono text-xs font-bold text-[#1f6376] tabular-nums">
                        &lt; 1.2s
                      </div>
                      <div className="text-[10px] text-slate-500">Thermal Print</div>
                    </div>
                    <div>
                      <div className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                        &lt; 15s
                      </div>
                      <div className="text-[10px] text-slate-500">RAT Audit</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {["Laravel", "React 19", "Inertia.js", "PostgreSQL", "Capacitor Android"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <Link
                      href="/projects/manasuka"
                      className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-[#1f6376] transition-colors"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href="https://opencoop-enterprise-demo.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-colors"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                    </a>
                    <a
                      href="https://github.com/BroAegg/opencoop-enterprise-demo"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="OpenCoop Demo Repository"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950 transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        {/* 02 – 04 Core Projects Row (3 equal columns) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {projectGrid.slice(0, 3).map((project, idx) => (
            <Reveal key={project.number} delay={idx * 0.05}>
              <article className="editorial-card flex h-full flex-col justify-between overflow-hidden rounded-2xl">
                <div>
                  {/* Real Application Screenshot Preview */}
                  <Link
                    href={project.caseStudyUrl}
                    className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-100"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 330px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    {project.badge && (
                      <span
                        className={`absolute right-2.5 top-2.5 rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] font-semibold shadow-sm backdrop-blur-sm ${
                          project.badge.tone === "live"
                            ? "border-emerald-200 bg-emerald-50/95 text-emerald-800"
                            : "border-amber-200 bg-amber-50/95 text-amber-800"
                        }`}
                      >
                        {project.badge.label}
                      </span>
                    )}
                  </Link>

                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                      <span className="font-semibold text-[#1f6376]">
                        {project.number}
                      </span>
                      <span>{project.period}</span>
                    </div>
                    <h3 className="text-base font-bold tracking-tight text-slate-950 leading-snug">
                      <Link
                        href={project.caseStudyUrl}
                        className="hover:text-[#1f6376] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-600">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10.5px] text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 text-xs font-semibold">
                    <Link
                      href={project.caseStudyUrl}
                      className="inline-flex items-center gap-1 text-[#1f6376] hover:text-[#164e5d] transition-colors"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    <div className="flex items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-slate-600 hover:text-slate-950 transition-colors"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-950 transition-colors"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Code</span>
                        </a>
                      )}
                      {project.footerNote && (
                        <span className="font-normal text-[11px] text-slate-400">
                          {project.footerNote}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* 05 – 06 Completed Systems Row (2 balanced columns) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projectGrid.slice(3).map((project, idx) => (
            <Reveal key={project.number} delay={idx * 0.06}>
              <article className="editorial-card flex h-full flex-col justify-between overflow-hidden rounded-2xl">
                <div>
                  {/* Real Application Screenshot Preview */}
                  <Link
                    href={project.caseStudyUrl}
                    className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-100"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 490px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="p-5 sm:p-6 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                      <span className="font-semibold text-[#1f6376]">
                        {project.number}
                      </span>
                      <span>{project.period}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold tracking-tight text-slate-950 leading-snug">
                      <Link
                        href={project.caseStudyUrl}
                        className="hover:text-[#1f6376] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10.5px] text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 text-xs font-semibold">
                    <Link
                      href={project.caseStudyUrl}
                      className="inline-flex items-center gap-1 text-[#1f6376] hover:text-[#164e5d] transition-colors"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-950 transition-colors"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Repository</span>
                        <ArrowUpRight className="h-3 w-3 text-slate-400" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

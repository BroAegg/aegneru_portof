"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github, ShieldCheck } from "lucide-react";

const supportingProjects = [
  {
    number: "02",
    title: "Academic Accreditation Portal & Multi-Tenant CMS",
    period: "Jun – Jul 2026 · Freelance",
    description:
      "Multi-tenant portal for 3 UMB study programs built with Next.js 14 App Router, ISR, and PostgreSQL RBAC — achieving 100% Lighthouse SEO, sub-800ms loads, and 65% faster BAN-PT audit retrieval.",
    tags: ["Next.js 14", "TypeScript", "PostgreSQL", "RBAC"],
    image: "/projects/tekpang.png",
    liveUrl: "https://tekpang.umbandung.ac.id/",
    repoUrl: "https://github.com/BroAegg/cms_prodi_tekpang_umbandung",
  },
  {
    number: "03",
    title: "Automated Admissions Document OCR Pipeline",
    period: "2024 – 2026 · Undergraduate Thesis",
    description:
      "e-KTP identity extraction pipeline for 1,000+ applicants using FastAPI, OpenCV preprocessing, Tesseract OCR, and 16-digit NIK RegEx — reaching 94%+ accuracy while cutting verification time by 75% and entry errors by 80%.",
    tags: ["FastAPI", "Python", "OpenCV", "Tesseract OCR"],
    image: "/projects/ocr-pmb.png",
    liveUrl: "https://ocr-pmb-umbandung.vercel.app/",
    repoUrl: "https://github.com/BroAegg/proyek_MachineLearning_analisis_data",
  },
];

const otherWork = [
  {
    title: "Real-Time Factory QC Telemetry (IoT)",
    year: "2024",
    summary:
      "ESP32 (C/C++) and RFID RC522 hardware integrated with Django Channels WebSockets, Redis pub/sub, and React for live assembly-line tracking.",
    stack: "ESP32 · RFID RC522 · Django Channels · Redis · React",
    repoUrl: "https://github.com/BroAegg/Monitoring-QC-RFID",
  },
  {
    title: "ZIS & Waqf Financial Portal — Lazismu Lengkong",
    year: "2024",
    summary:
      "PSAK 109 Islamic donation accounting system with 6 fund clusters, 8 asnaf tracking, real-time Livewire nisab calculator, audit logs, and automated PDF invoices.",
    stack: "Laravel · Livewire · MySQL · Tailwind CSS · DomPDF",
    repoUrl: "https://github.com/BroAegg/Lazismu_Lengkong-php",
  },
];

export default function SelectedWork() {
  return (
    <section id="work" className="py-20 sm:py-24 scroll-mt-16">
      <div className="mx-auto max-w-5xl px-6 space-y-12">
        {/* Section Header */}
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1f6376]">
            Selected Work
          </p>
          <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-slate-950 sm:text-4xl">
            Systems built for real operations.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Production web applications, financial ledgers, and hardware-integrated terminals designed to stay consistent under real-world constraints.
          </p>
        </div>

        {/* 01 — Flagship Case Study Card */}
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

              <a
                href="https://opencoop-enterprise-demo.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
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
              </a>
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
                  Sistem ERP &amp; Offline-First POS — Koperasi Manasuka
                </h3>

                <p className="text-sm leading-relaxed text-slate-600">
                  Autonomous cooperative ERP handling savings, loans, payroll deductions, and retail POS. Built with SAK-ETAP double-entry accounting on PostgreSQL ACID, IndexedDB outbox sync with <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[12px] text-slate-800">client_uuid</code> idempotency, and a native Android Bluetooth ESC/POS printing bridge.
                </p>

                {/* Crisp Metrics Row */}
                <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-200/80 bg-slate-50 p-3">
                  <div>
                    <div className="font-mono text-sm font-bold text-slate-950 tabular-nums">
                      0
                    </div>
                    <div className="text-[10.5px] text-slate-500">Downtime</div>
                  </div>
                  <div>
                    <div className="font-mono text-sm font-bold text-slate-950 tabular-nums">
                      &lt; 1.2s
                    </div>
                    <div className="text-[10.5px] text-slate-500">ESC/POS Print</div>
                  </div>
                  <div>
                    <div className="font-mono text-sm font-bold text-slate-950 tabular-nums">
                      &lt; 15s
                    </div>
                    <div className="text-[10.5px] text-slate-500">SHU Audit</div>
                  </div>
                </div>

                {/* Stack Pills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {["Laravel", "React", "Next.js", "PostgreSQL", "IndexedDB", "Capacitor"].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-600"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-slate-100">
                <Link
                  href="/projects/manasuka"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#1f6376] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#164e5d] transition-colors"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href="https://opencoop-enterprise-demo.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                </a>
                <a
                  href="https://github.com/BroAegg/opencoop-enterprise-demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:text-slate-950 hover:bg-slate-50 transition-colors"
                  aria-label="Manasuka Demo GitHub Repository"
                >
                  <Github className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* 02–04 — Clean 3-Column Supporting Projects Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {supportingProjects.map((project) => (
            <article
              key={project.number}
              className="editorial-card flex flex-col justify-between overflow-hidden rounded-2xl"
            >
              <div>
                {/* Clean Screenshot Preview */}
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-100"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 330px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </a>

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span className="font-semibold text-[#1f6376]">{project.number}</span>
                    <span>{project.period}</span>
                  </div>
                  <h3 className="text-base font-bold tracking-tight text-slate-950 leading-snug">
                    {project.title}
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
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs font-semibold">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#1f6376] hover:text-[#164e5d]"
                  >
                    <span>Visit Live</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Code</span>
                  </a>
                </div>
              </div>
            </article>
          ))}

          {/* 04 — PBF Pharmaceutical Regulatory ERP (Honest Team Project Card) */}
          <article className="editorial-card flex flex-col justify-between overflow-hidden rounded-2xl">
            <div>
              {/* Light Editorial Compliance Visual */}
              <div className="flex aspect-[16/10] w-full flex-col justify-between border-b border-slate-200 bg-gradient-to-br from-[#f0f8fa] to-slate-50 p-4 font-mono">
                <div className="flex items-center justify-between text-[10.5px]">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#1f6376]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    BPOM RI &middot; CDOB
                  </span>
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[9.5px] font-semibold text-amber-800">
                    In Development
                  </span>
                </div>

                <div className="space-y-1.5 text-[10.5px]">
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200/80 bg-white px-2.5 py-1.5">
                    <span className="text-slate-500">License Lifecycle</span>
                    <span className="font-semibold text-slate-900">APJ · SIPA · NIB</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200/80 bg-white px-2.5 py-1.5">
                    <span className="text-slate-500">Batch Mutation</span>
                    <span className="font-semibold text-emerald-700">Audit Trail</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] text-slate-500">
                  <span>3-Engineer Team</span>
                  <span className="font-semibold text-slate-700">Frontend Role</span>
                </div>
              </div>

              <div className="p-5 space-y-2.5">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span className="font-semibold text-[#1f6376]">04</span>
                  <span>2024 – 2025 · Team Project</span>
                </div>
                <h3 className="text-base font-bold tracking-tight text-slate-950 leading-snug">
                  PBF Pharmaceutical Regulatory ERP
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  Frontend developer in a 3-person team building a pharmaceutical wholesale distribution ERP complying with Indonesian BPOM CDOB standards, pharmacist licensing (APJ, SIPA, NIB), and batch audit logging.
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {["Vite", "TypeScript", "Tailwind CSS", "Laravel 12"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10.5px] text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="pt-3 border-t border-slate-100 text-[11.5px] font-medium text-slate-500">
                Active team build &middot; Private repository
              </div>
            </div>
          </article>
        </div>

        {/* Other Engineering Work (Clean Minimal List) */}
        <div className="pt-4">
          <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
            Other Engineering Work
          </h3>
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {otherWork.map((item) => (
              <div
                key={item.title}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 hover:bg-slate-50/70 transition-colors"
              >
                <div className="space-y-1 max-w-2xl">
                  <div className="flex items-center gap-2.5">
                    <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                    <span className="font-mono text-[11px] text-slate-400">{item.year}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.summary}</p>
                  <p className="font-mono text-[11px] text-slate-400">{item.stack}</p>
                </div>
                <a
                  href={item.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 self-start sm:self-center shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-slate-300 hover:text-slate-950 transition-colors"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>Repository</span>
                  <ArrowUpRight className="h-3 w-3 text-slate-400" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

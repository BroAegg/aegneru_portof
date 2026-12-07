"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard, { type ProjectItem } from "./ProjectCard";

/* ============================================
   Curated Featured Projects Data (7 Verified Projects)
   ============================================ */
export const projects: ProjectItem[] = [
  {
    title: "Sistem ERP & POS Koperasi Manasuka",
    description:
      "Autonomous cooperative ERP & POS engine with double-entry General Ledger (GL) in PostgreSQL ACID, offline-first tablet workstation via IndexedDB outbox sync (1,000+ tx/month, 0 downtime across 2+ months live), native Android Bluetooth ESC/POS thermal printing (<1.2s), and statutory SHU RAT profit-sharing automation (<15s).",
    tags: ["Laravel", "React", "Next.js", "IndexedDB", "PostgreSQL ACID", "Bluetooth ESC/POS"],
    liveUrl: "https://opencoop-enterprise-demo.vercel.app/",
    href: "https://github.com/BroAegg/opencoop-enterprise-demo",
    image: "/projects/koperasi-bermadani.png",
    visualType: "browser",
    caseStudyUrl: "/projects/manasuka",
  },
  {
    title: "Academic Accreditation Portal & Multi-Tenant CMS",
    description:
      "Multi-tenant academic portal for 3 UMB study programs achieving 100% Lighthouse SEO and sub-800ms loads via Next.js 14 ISR and PostgreSQL RBAC — cutting BAN-PT audit search time by 65%.",
    tags: ["Next.js 14", "TypeScript", "Tailwind CSS", "PostgreSQL", "REST API", "ISR"],
    liveUrl: "https://tekpang.umbandung.ac.id/",
    href: "https://github.com/BroAegg/cms_prodi_tekpang_umbandung",
    image: "/projects/tekpang.png",
    visualType: "browser",
  },
  {
    title: "Automated Admissions Document OCR Pipeline",
    description:
      "Automated e-KTP extraction pipeline for 1,000+ applicants (94%+ accuracy) using OpenCV preprocessing, Tesseract OCR, and FastAPI — cutting manual verification by 75% and entry errors by 80%.",
    tags: ["FastAPI", "Python", "OpenCV", "Tesseract OCR", "Next.js", "Computer Vision"],
    liveUrl: "https://ocr-pmb-umbandung.vercel.app/",
    href: "https://github.com/BroAegg/proyek_MachineLearning_analisis_data",
    image: "/projects/ocr-pmb.png",
    visualType: "browser",
  },
  {
    title: "PBF Pharmaceutical Regulatory ERP",
    description:
      "Frontend developer in a 3-person team building a pharmaceutical wholesale ERP complying with BPOM CDOB standards, covering pharmacist license tracking (APJ, SIPA, NIB) and batch audit logs.",
    tags: ["Vite", "TypeScript", "Tailwind CSS", "Laravel 12", "CDOB BPOM"],
    badge: "Team Project • In Development",
    visualType: "pharma",
  },
  {
    title: "Real-Time Factory QC Telemetry (IoT)",
    description:
      "Industrial quality control tracker connecting ESP32 microcontrollers and RFID RC522 readers to live web dashboards via bidirectional Django Channels WebSockets and Redis pub/sub.",
    tags: ["ESP32", "RFID RC522", "WebSockets", "Redis", "React.js", "C/C++"],
    href: "https://github.com/BroAegg/Monitoring-QC-RFID",
    visualType: "iot",
  },
  {
    title: "ZIS & Waqf Financial Management System",
    description:
      "PSAK 109 Islamic donation accounting portal for Lazismu Lengkong with 6 fund clusters, 8 asnaf tracking, real-time Livewire nisab calculator, audit logs, and automated PDF invoices.",
    tags: ["Laravel", "Livewire", "Tailwind CSS", "MySQL", "PSAK 109 Accounting"],
    href: "https://github.com/BroAegg/Lazismu_Lengkong-php",
    visualType: "finance",
  },
  {
    title: "Deep Learning Audio Genre Classifier",
    description:
      "Audio DSP system extracting Mel-Frequency Cepstral Coefficients (MFCC) from GTZAN tracks to classify 10 musical genres with a PyTorch CNN and Streamlit web interface.",
    tags: ["PyTorch", "Librosa", "CNN", "Streamlit", "Audio DSP"],
    href: "https://github.com/BroAegg/Music_Genre_Classification",
    visualType: "audio",
  },
];

/* ============================================
   Projects Section
   ============================================ */
export default function Projects({ standalone = true }: { standalone?: boolean }) {
  const content = (
    <>
      {standalone && (
        <SectionHeading
          title="Featured Projects"
          subtitle="Curated real-world systems engineered for production, verified impact, and live deployment."
        />
      )}

      {/* Symmetrical Grid: 1 Flagship Wide Card + 6 Standard Cards (2x3) */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Card 0: Flagship Featured Project */}
        <div className="col-span-1 sm:col-span-2 lg:col-span-3">
          <ProjectCard {...projects[0]} index={0} featured />
        </div>

        {/* Cards 1-6: Symmetrical 3x2 Grid */}
        {projects.slice(1).map((project, i) => (
          <ProjectCard key={project.title} {...project} index={i + 1} />
        ))}
      </div>
    </>
  );

  if (!standalone) return content;

  return (
    <section id="projects" className="relative py-24 md:py-32 scroll-mt-20 md:scroll-mt-24">
      <div className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-accent-blue/3 blur-3xl" />
      <div className="mx-auto max-w-7xl px-6">{content}</div>
    </section>
  );
}

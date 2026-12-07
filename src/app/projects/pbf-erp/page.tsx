import type { Metadata } from "next";
import {
  ShieldCheck,
  Users,
  Layers,
  FlaskConical,
  KeyRound,
  AlertTriangle,
  ClipboardCheck,
} from "lucide-react";
import { CaseStudyShell } from "@/components/projects/CaseStudyShell";
import { LightboxImage, Reveal } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Case Study: PBF Pharmaceutical Regulatory ERP (Team Build)",
  description:
    "Frontend engineering case study inside a 3-person team building a BPOM CDOB pharmaceutical distribution ERP: RBAC dynamic menus, MSW API contract mocking, Zod validation, and compliance dashboards.",
  alternates: { canonical: "/projects/pbf-erp" },
};

export default function PbfErpCaseStudy() {
  return (
    <CaseStudyShell
      statusBadge="In Development · 3-Person Team"
      statusTone="dev"
      nextProject={{
        number: "05",
        title: "ZIS & Waqf Financial Portal — Lazismu Lengkong",
        href: "/projects/lazismu",
        subtitle: "PSAK 109 Islamic donation accounting, 8 asnaf tracking & automated DomPDF receipts",
      }}
    >
      {/* Hero */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="rounded-md border border-[#1f6376]/20 bg-[#eef7f9] px-2.5 py-1 font-semibold uppercase tracking-wider text-[#1f6376]">
            Case Study 04
          </span>
          <span className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 font-semibold text-amber-800">
            In Active Development
          </span>
          <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-slate-600">
            3-Engineer Team &middot; My Role: Frontend Developer
          </span>
        </div>

        <h1 className="text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl">
          PBF Pharmaceutical Regulatory ERP
        </h1>

        <p className="max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
          An ongoing <strong className="font-semibold text-slate-900">3-person team project</strong>{" "}
          (not yet in external client production) building a wholesale pharmaceutical distribution ERP aligned with Indonesian{" "}
          <strong className="font-semibold text-slate-900">BPOM CDOB</strong> standards. My dedicated ownership is the{" "}
          <strong className="font-semibold text-slate-900">Frontend application layer</strong>: typed RBAC permission guards, CDOB operational dashboards, Zod form validation, and MSW mock API parity.
        </p>

        {/* Honest Scope Strip */}
        <div className="grid grid-cols-2 gap-4 pt-2 md:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-xl font-bold text-[#1f6376] sm:text-2xl">
              Frontend
            </div>
            <div className="mt-1 text-xs text-slate-500">My Role in 3-Person Team</div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-xl font-bold text-slate-950 sm:text-2xl">
              BPOM CDOB
            </div>
            <div className="mt-1 text-xs text-slate-500">PerBPOM 20/2025 Domain</div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-xl font-bold text-slate-950 sm:text-2xl">
              MSW Parity
            </div>
            <div className="mt-1 text-xs text-slate-500">Contract-First Dev Mode</div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-xl font-bold text-amber-700 sm:text-2xl">
              In Dev
            </div>
            <div className="mt-1 text-xs text-slate-500">Planned Pharmacist Pitch</div>
          </div>
        </div>

        <div className="pt-3">
          <LightboxImage
            src="/projects/pbf-erp.png"
            alt="PBF Pharmaceutical Regulatory ERP Operational Dashboard"
            browserLabel="localhost · PBF ERP (MSW Mock Mode)"
            statusLabel="Active Team Build"
            statusTone="dev"
            caption="Captured directly from my Frontend branch (feature/aeg/milestone-3-dashboard-badges) running in standalone MSW mock mode: operational KPI grid, expiring batch alerts, CAPA counter, and order analytics."
            priority
          />
        </div>
      </section>

      {/* Regulatory Domain & Role Clarity */}
      <Reveal>
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#1f6376]">
              <ShieldCheck className="h-5 w-5" />
              <h2 className="text-lg font-bold text-slate-950">Why PBF Compliance Is Hard</h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-600">
              Indonesian pharmaceutical wholesalers (<em>Pedagang Besar Farmasi</em>) cannot operate like ordinary retail warehouses. Every product movement must respect pharmacist-in-charge licensing (<strong>APJ</strong>, <strong>SIPA</strong>, <strong>NIB</strong>), cold-chain deviation handling (<strong>CAPA</strong>), batch expiry windows (&lt; 6 months), and immutable audit trails enforced under BPOM CDOB regulations.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#1f6376]">
              <Users className="h-5 w-5" />
              <h2 className="text-lg font-bold text-slate-950">Team Split &amp; My Ownership</h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-600">
              Our 3-person team splits backend compliance modeling (Laravel 12 + FrankenPHP worker mode + PostgreSQL verification rules) and frontend UI engineering. I own the frontend architecture milestones: formal entity TypeScript definitions, role-aware sidebar/action guards, form schema validation, and operational/CDOB dashboards.
            </p>
          </div>
        </section>
      </Reveal>

      {/* Frontend Architecture Diagram */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-[#1f6376]" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              Frontend Architecture &amp; Dual-Mode API Contract
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <svg
              viewBox="0 0 880 240"
              className="mx-auto h-auto w-full min-w-[680px]"
              role="img"
              aria-label="PBF ERP frontend RBAC and MSW contract architecture diagram"
            >
              <defs>
                <marker id="arrow-pbf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#1f6376" />
                </marker>
              </defs>

              {/* Node 1: Auth & RBAC */}
              <rect x="20" y="50" width="185" height="140" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="112" y="78" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontFamily="monospace" fontWeight="700">RBAC LAYER</text>
              <text x="112" y="100" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">Zustand Auth Store</text>
              <text x="112" y="122" textAnchor="middle" fill="#475569" fontSize="10.5">canAction(perm)</text>
              <text x="112" y="142" textAnchor="middle" fill="#475569" fontSize="10.5">canAccessModule(mod)</text>
              <text x="112" y="162" textAnchor="middle" fill="#64748b" fontSize="10">Admin PBF vs APJ Pusat</text>

              <line x1="205" y1="120" x2="248" y2="120" stroke="#1f6376" strokeWidth="1.8" markerEnd="url(#arrow-pbf)" />

              {/* Node 2: UI Shell */}
              <rect x="255" y="50" width="185" height="140" rx="12" fill="#eef7f9" stroke="#1f6376" strokeWidth="1.5" />
              <text x="347" y="78" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontFamily="monospace" fontWeight="700">UI MODULES</text>
              <text x="347" y="100" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">CDOB Workspace</text>
              <text x="347" y="122" textAnchor="middle" fill="#334155" fontSize="10.5">Dynamic Sidebar + KPIs</text>
              <text x="347" y="142" textAnchor="middle" fill="#334155" fontSize="10.5">Approval Status Badges</text>
              <text x="347" y="162" textAnchor="middle" fill="#475569" fontSize="10">Zod Form Schemas</text>

              <line x1="440" y1="120" x2="483" y2="120" stroke="#1f6376" strokeWidth="1.8" markerEnd="url(#arrow-pbf)" />

              {/* Node 3: Typed API Client */}
              <rect x="490" y="50" width="150" height="140" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="565" y="78" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontFamily="monospace" fontWeight="700">TRANSPORT</text>
              <text x="565" y="100" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">API Client</text>
              <text x="565" y="122" textAnchor="middle" fill="#475569" fontSize="10.5">/api/v1/* Typed</text>
              <text x="565" y="142" textAnchor="middle" fill="#475569" fontSize="10.5">Branch Header</text>
              <text x="565" y="162" textAnchor="middle" fill="#64748b" fontSize="10">Strict TS Types</text>

              {/* Split Arrows */}
              <line x1="640" y1="90" x2="688" y2="70" stroke="#d97706" strokeWidth="1.6" markerEnd="url(#arrow-pbf)" />
              <line x1="640" y1="150" x2="688" y2="170" stroke="#1f6376" strokeWidth="1.8" markerEnd="url(#arrow-pbf)" />

              {/* Node 4A: MSW */}
              <rect x="695" y="25" width="165" height="80" rx="10" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.5" />
              <text x="777" y="50" textAnchor="middle" fill="#b45309" fontSize="10" fontFamily="monospace" fontWeight="700">DEV / MOCK MODE</text>
              <text x="777" y="70" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">MSW Service Worker</text>
              <text x="777" y="88" textAnchor="middle" fill="#78350f" fontSize="9.5">Unblocks FE Parallel Work</text>

              {/* Node 4B: Laravel */}
              <rect x="695" y="130" width="165" height="85" rx="10" fill="#ffffff" stroke="#1f6376" strokeWidth="1.5" />
              <text x="777" y="155" textAnchor="middle" fill="#1f6376" fontSize="10" fontFamily="monospace" fontWeight="700">BACKEND API</text>
              <text x="777" y="175" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">Laravel 12 + FrankenPHP</text>
              <text x="777" y="195" textAnchor="middle" fill="#475569" fontSize="9.5">PostgreSQL CDOB Rules</text>
            </svg>
          </div>
        </section>
      </Reveal>

      {/* Milestones Built */}
      <Reveal>
        <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2">
            <KeyRound className="h-5 w-5 text-[#1f6376]" />
            <h3 className="text-base font-bold text-slate-950">Milestone 1 &middot; RBAC Types</h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Modeled formal TypeScript interfaces for branches, licenses, APJ assignments, batches, CAPAs, and granular role-based UI action guards.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2">
            <ClipboardCheck className="h-5 w-5 text-[#1f6376]" />
            <h3 className="text-base font-bold text-slate-950">Milestone 2 &middot; Menu &amp; Schemas</h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Implemented permission-filtered sidebar navigation grouped by CDOB chapters (Quality, Org, Facility, Operations, Inspection, Complaints) plus Zod input schemas.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2">
            <FlaskConical className="h-5 w-5 text-[#1f6376]" />
            <h3 className="text-base font-bold text-slate-950">Milestone 3 &middot; KPI &amp; MSW Mocks</h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Built operational &amp; compliance dashboards with approval-status badges and an MSW mock layer so frontend flows run deterministically without a live database.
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
              Honest Status &amp; Engineering Trade-offs
            </h2>
          </div>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              <strong className="text-slate-900">Not yet in production:</strong> This is an active 3-person team initiative planned for presentation to Indonesian pharmacists; all dashboard figures shown in the preview come from realistic MSW mock fixtures rather than live client data.
            </li>
            <li>
              <strong className="text-slate-900">Contract drift risk:</strong> Running MSW mocks accelerates frontend delivery while backend migrations evolve, but requires disciplined OpenAPI type generation checks (`gen:types:check`) before merging branches so mock responses never diverge from Laravel JSON resources.
            </li>
          </ul>
        </section>
      </Reveal>
    </CaseStudyShell>
  );
}

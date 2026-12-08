"use client";

import {
  Layers,
  ShieldCheck,
  Zap,
  Globe,
  Database,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";
import { CaseStudyShell } from "@/components/projects/CaseStudyShell";
import { LightboxImage, Reveal } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function TekpangCaseStudyContent() {
  const { t } = useLanguage();

  return (
    <CaseStudyShell
      statusBadge={t("Produksi Live", "Live Production")}
      statusTone="live"
      liveUrl="https://tekpang.umbandung.ac.id/"
      liveLabel={t("Buka Portal Live", "Visit Live Portal")}
      repoUrl="https://github.com/BroAegg/cms_prodi_tekpang_umbandung"
      nextProject={{
        number: "03",
        title: t(
          "Sistem OCR e-KTP Otomatis untuk PMB Kampus",
          "Automated Admissions Document OCR Pipeline"
        ),
        href: "/projects/ocr-pmb",
        subtitle: t(
          "Prapemrosesan OpenCV + Tesseract OCR + RegEx NIK 16 digit (akurasi 94%+)",
          "OpenCV preprocessing + Tesseract OCR + 16-digit NIK RegEx (94%+ accuracy)"
        ),
      }}
    >
      {/* Hero */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="rounded-md border border-[#1f6376]/20 bg-[#eef7f9] px-2.5 py-1 font-semibold uppercase tracking-wider text-[#1f6376]">
            {t("Studi Kasus 02", "Case Study 02")}
          </span>
          <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-slate-600">
            Universitas Muhammadiyah Bandung
          </span>
          <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-slate-500">
            Jun &ndash; Jul 2026 &middot; Freelance
          </span>
        </div>

        <h1 className="text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl">
          {t(
            "Portal Akreditasi Akademik & CMS Multi-Tenant",
            "Academic Accreditation Portal & Multi-Tenant CMS"
          )}
        </h1>

        <p className="max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {t(
            <>
              Portal publikasi akademik dan repositori akreditasi BAN-PT multi-tenant untuk{" "}
              <strong className="font-semibold text-slate-900">
                3 program studi Universitas Muhammadiyah Bandung
              </strong>{" "}
              (termasuk Teknologi Pangan di{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm text-slate-800">
                tekpang.umbandung.ac.id
              </code>
              ), dibangun dengan Next.js 14 App Router, Incremental Static Regeneration (ISR), dan PostgreSQL RBAC.
            </>,
            <>
              A multi-tenant academic publishing and BAN-PT accreditation portal serving{" "}
              <strong className="font-semibold text-slate-900">
                3 Universitas Muhammadiyah Bandung study programs
              </strong>{" "}
              (including Teknologi Pangan at{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm text-slate-800">
                tekpang.umbandung.ac.id
              </code>
              ), combining Next.js 14 App Router, Incremental Static Regeneration (ISR), and PostgreSQL Role-Based Access Control.
            </>
          )}
        </p>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 gap-4 pt-2 md:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-2xl font-bold tabular-nums text-emerald-700 sm:text-3xl">
              100%
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {t("Skor Lighthouse SEO", "Lighthouse SEO Score")}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-2xl font-bold tabular-nums text-[#1f6376] sm:text-3xl">
              &lt; 800ms
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {t("Waktu Muat via ISR", "Initial Load via ISR")}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-2xl font-bold tabular-nums text-slate-950 sm:text-3xl">
              {t("65% Lebih Cepat", "65% Faster")}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {t("Akses Dokumen BAN-PT", "BAN-PT Audit Retrieval")}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-2xl font-bold tabular-nums text-slate-950 sm:text-3xl">
              {t("3 Prodi", "3 Programs")}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {t("CMS Multi-Tenant Terisolasi", "Isolated Tenant CMS")}
            </div>
          </div>
        </div>

        <div className="pt-3">
          <LightboxImage
            src="/projects/tekpang.png"
            alt="Teknologi Pangan Universitas Muhammadiyah Bandung Live Portal"
            browserLabel="tekpang.umbandung.ac.id"
            statusLabel="Live"
            statusTone="live"
            caption={t(
              "Tampilan produksi langsung Program Studi Teknologi Pangan UMBandung lengkap dengan navigasi dwibahasa (ID/EN), direktori kurikulum/akreditasi, dan kecepatan muat ISR.",
              "Live production hero of Program Studi Teknologi Pangan UMBandung with bilingual navigation (ID/EN), curriculum/accreditation directory, and fast ISR delivery."
            )}
            priority
          />
        </div>
      </section>

      {/* Problem Context */}
      <Reveal>
        <section className="space-y-5">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
            {t("Permasalahan Lapangan", "The Problem")}
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
              <div className="font-mono text-xs font-semibold text-[#1f6376]">
                01 &middot; {t("HAMBATAN AUDIT", "AUDIT BOTTLENECK")}
              </div>
              <h3 className="text-base font-bold text-slate-950">
                {t("Dokumen BAN-PT Tersebar", "Scattered BAN-PT Evidence")}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {t(
                  "Publikasi dosen, berkas SPMI, tabel kurikulum, dan arsip prestasi mahasiswa sebelumnya tersebar di berbagai folder tanpa indeks terpusat, memperlambat pemeriksaan asesor.",
                  "Lecturer publications, SPMI quality assurance records, curriculum tables, and student achievements were stored across unindexed drives, slowing accreditation reviews."
                )}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
              <div className="font-mono text-xs font-semibold text-[#1f6376]">
                02 &middot; {t("DUPLIKASI SISTEM", "MAINTENANCE DRIFT")}
              </div>
              <h3 className="text-base font-bold text-slate-950">
                {t("Situs Terpisah per Prodi", "Duplicated Sites per Prodi")}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {t(
                  "Mengelola instalasi CMS terpisah untuk Teknologi Pangan, Kriya, dan FST melipatgandakan biaya server dan merusak konsistensi standar tampilan kampus.",
                  "Maintaining separate CMS installations for Teknologi Pangan, Kriya, and FST multiplied hosting overhead and broke visual consistency across the university."
                )}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
              <div className="font-mono text-xs font-semibold text-[#1f6376]">
                03 &middot; {t("VISIBILITAS PENCARIAN", "SEARCH VISIBILITY")}
              </div>
              <h3 className="text-base font-bold text-slate-950">
                {t("Halaman Lama Lambat", "Slow Legacy Pages")}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {t(
                  "Template berat berbasis client-render menghambat akses ponsel bagi calon mahasiswa yang mencari brosur program studi dan syarat pendaftaran.",
                  "Heavy client-rendered templates hurt mobile load times for prospective students searching for program brochures and admissions requirements."
                )}
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Architecture Diagram */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-[#1f6376]" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              {t(
                "Arsitektur Multi-Tenant & Alur Caching ISR",
                "Multi-Tenant Publishing & ISR Flow"
              )}
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <svg
              viewBox="0 0 880 230"
              className="mx-auto h-auto w-full min-w-[680px]"
              role="img"
              aria-label="Multi-tenant academic portal architecture diagram"
            >
              <defs>
                <marker id="arrow-tp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#1f6376" />
                </marker>
              </defs>

              <rect x="20" y="55" width="180" height="120" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="110" y="84" textAnchor="middle" fill="#1f6376" fontSize="11" fontFamily="monospace" fontWeight="700">ADMIN CMS</text>
              <text x="110" y="106" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">Faculty Staff</text>
              <text x="110" y="128" textAnchor="middle" fill="#475569" fontSize="11">Tenant-Scoped RBAC</text>
              <text x="110" y="148" textAnchor="middle" fill="#64748b" fontSize="10">News · Dosen · SPMI</text>

              <line x1="200" y1="115" x2="248" y2="115" stroke="#1f6376" strokeWidth="1.8" markerEnd="url(#arrow-tp)" />

              <rect x="255" y="45" width="190" height="140" rx="12" fill="#eef7f9" stroke="#1f6376" strokeWidth="1.5" />
              <text x="350" y="74" textAnchor="middle" fill="#1f6376" fontSize="11" fontFamily="monospace" fontWeight="700">DATA LAYER</text>
              <text x="350" y="96" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">PostgreSQL + RLS</text>
              <text x="350" y="118" textAnchor="middle" fill="#334155" fontSize="11">prodi_id Isolation</text>
              <text x="350" y="138" textAnchor="middle" fill="#475569" fontSize="10.5">BAN-PT Document Index</text>
              <text x="350" y="158" textAnchor="middle" fill="#64748b" fontSize="10">Curriculum &amp; Alumni Stats</text>

              <line x1="445" y1="115" x2="493" y2="115" stroke="#1f6376" strokeWidth="1.8" markerEnd="url(#arrow-tp)" />

              <rect x="500" y="45" width="175" height="140" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="587" y="74" textAnchor="middle" fill="#1f6376" fontSize="11" fontFamily="monospace" fontWeight="700">DELIVERY</text>
              <text x="587" y="96" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">Next.js 14 ISR</text>
              <text x="587" y="118" textAnchor="middle" fill="#475569" fontSize="11">Static HTML + Revalidate</text>
              <text x="587" y="138" textAnchor="middle" fill="#475569" fontSize="10.5">Semantic Metadata</text>
              <text x="587" y="158" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="600">&lt; 800ms · 100% SEO</text>

              <line x1="675" y1="115" x2="718" y2="115" stroke="#1f6376" strokeWidth="1.8" markerEnd="url(#arrow-tp)" />

              <rect x="725" y="30" width="135" height="50" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="792" y="52" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">Tekpang</text>
              <text x="792" y="68" textAnchor="middle" fill="#1f6376" fontSize="9.5" fontFamily="monospace">tekpang.umb</text>

              <rect x="725" y="90" width="135" height="50" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="792" y="112" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">Kriya &amp; Fashion</text>
              <text x="792" y="128" textAnchor="middle" fill="#64748b" fontSize="9.5" fontFamily="monospace">Tenant #2</text>

              <rect x="725" y="150" width="135" height="50" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="792" y="172" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">FST Portal</text>
              <text x="792" y="188" textAnchor="middle" fill="#64748b" fontSize="9.5" fontFamily="monospace">Tenant #3</text>
            </svg>
          </div>
        </section>
      </Reveal>

      {/* Engineering Decisions */}
      <Reveal>
        <section className="space-y-6">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
            {t("Keputusan Teknis Utama", "Key Engineering Decisions")}
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-[#1f6376]">
                <Zap className="h-4 w-4" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider">ISR vs Pure SSR</span>
              </div>
              <h3 className="text-base font-bold text-slate-950">
                {t("Kecepatan Statis dengan Pembaruan CMS", "Static Speed with CMS Freshness")}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {t(
                  "Portal akademik didominasi trafik baca. Menyajikan HTML pra-render lewat Incremental Static Regeneration menghilangkan beban query database per pengunjung sambil tetap memungkinkan staf memublikasikan berita dan dokumen akreditasi tanpa redeploy manual.",
                  "Academic portals are overwhelmingly read-heavy. Serving pre-rendered pages via Incremental Static Regeneration eliminated database hits on every visitor load while letting staff publish news and accreditation documents without manual redeploys."
                )}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-[#1f6376]">
                <ShieldCheck className="h-4 w-4" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider">Tenant RBAC</span>
              </div>
              <h3 className="text-base font-bold text-slate-950">
                {t("Isolasi Hak Akses per Program Studi", "Strict Study-Program Isolation")}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {t(
                  "Setiap akun admin prodi dibatasi pada lapisan PostgreSQL sehingga staf Teknologi Pangan hanya dapat mengelola data dosen dan dokumen SPMI miliknya tanpa pernah menyentuh data prodi lain.",
                  "Each study program's admin account is scoped at the PostgreSQL layer so an editor in Teknologi Pangan can update their own lecturer roster and SPMI docs without ever touching another department's records."
                )}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-[#1f6376]">
                <Database className="h-4 w-4" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                  {t("Taksonomi BAN-PT", "BAN-PT Taxonomy")}
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-950">
                {t("Pengindeksan Dokumen Audit Terstruktur", "Structured Audit Document Indexing")}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {t(
                  "Model konten disusun mengikuti kriteria akreditasi: Visi Misi, Kurikulum, Publikasi Dosen, Penelitian & KKN, Arsip Tugas Akhir, serta Penjaminan Mutu (SPMI) — memangkas waktu pencarian dokumen audit hingga 65%.",
                  "Organized content models directly around accreditation criteria: Vision & Mission, Curriculum, Lecturer Publications, Research & KKN, Capstone Archives, and Quality Assurance (SPMI) — reducing assessor lookup time by 65%."
                )}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-[#1f6376]">
                <Globe className="h-4 w-4" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                  {t("SEO & Dwibahasa", "SEO & Bilingual")}
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-950">
                {t("100% Lighthouse SEO & Rute ID/EN", "100% Lighthouse SEO & ID/EN Routes")}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {t(
                  "Menerapkan struktur HTML semantik, metadata Open Graph terstruktur, slug kanonikal bersih, serta dukungan navigasi Bahasa Indonesia dan Inggris untuk memperluas jangkauan calon mahasiswa.",
                  "Implemented semantic landmarks, structured Open Graph metadata, clean canonical slugs, and Indonesian/English navigation to improve national & international prospective student discovery."
                )}
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Honest Trade-offs */}
      <Reveal>
        <section className="rounded-2xl border border-amber-200/80 bg-amber-50/50 p-6 sm:p-7 space-y-3">
          <div className="flex items-center gap-2 text-amber-900">
            <AlertTriangle className="h-5 w-5" />
            <h2 className="text-lg font-bold tracking-tight">
              {t("Pertimbangan Teknis & Batasan Sistem", "Engineering Trade-offs & Known Limitations")}
            </h2>
          </div>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              <strong className="text-slate-900">
                {t("Jeda invalidasi cache:", "Cache invalidation latency:")}
              </strong>{" "}
              {t(
                "Memakai ISR menukar visibilitas pembaruan instan demi kecepatan baca <800ms. Ketika staf mengubah tanggal pendaftaran mendesak, dibutuhkan trigger on-demand revalidation agar cache lama tidak bertahan terlalu lama.",
                "Using ISR trades instant write visibility for sub-800ms read speed. When staff edit urgent admissions dates right before a deadline, an explicit on-demand revalidation trigger is needed so stale pages do not linger until the next revalidation window."
              )}
            </li>
            <li>
              <strong className="text-slate-900">
                {t("Disiplin skema multi-tenant:", "Shared schema discipline:")}
              </strong>{" "}
              {t(
                "Menyatukan 3 program studi dalam satu database PostgreSQL menekan biaya hosting kampus secara drastis, tetapi menuntut pengujian filter tenant ketat di setiap endpoint CMS baru agar tidak terjadi kebocoran data lintas prodi.",
                "Consolidating 3 study programs onto one PostgreSQL database dramatically lowered university hosting costs, but requires rigorous tenant-filter testing on every new CMS endpoint to prevent cross-tenant data leaks."
              )}
            </li>
          </ul>
        </section>
      </Reveal>

      {/* Validation Summary */}
      <Reveal>
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-emerald-700" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              {t("Hasil Terverifikasi", "Verified Outcomes")}
            </h2>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[580px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">{t("Metrik", "Metric")}</th>
                  <th className="px-5 py-3.5">{t("Hasil Terukur", "Measured Result")}</th>
                  <th className="px-5 py-3.5">{t("Konteks", "Context")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-slate-900">
                    {t("SEO & Indeksasi", "SEO & Crawlability")}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-emerald-700">
                    100% Lighthouse SEO
                  </td>
                  <td className="px-5 py-3.5">
                    {t(
                      "Metadata server-rendered & struktur DOM semantik",
                      "Server-rendered metadata & clean semantic DOM"
                    )}
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-slate-900">
                    {t("Kecepatan Muat Halaman", "Page Load Latency")}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-[#1f6376]">&lt; 800ms</td>
                  <td className="px-5 py-3.5">
                    {t(
                      "Rute publik prodi di-cache melalui ISR",
                      "ISR cached routes on public study program pages"
                    )}
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-slate-900">
                    {t("Persiapan Audit Akreditasi", "Accreditation Audit Prep")}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-emerald-700">
                    {t("65% lebih cepat", "65% faster retrieval")}
                  </td>
                  <td className="px-5 py-3.5">
                    {t(
                      "Indeksasi dokumen terpusat berbasis kriteria BAN-PT",
                      "Centralized BAN-PT criteria document indexing"
                    )}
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

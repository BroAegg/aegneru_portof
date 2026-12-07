"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

const experiences = [
  {
    periodId: "2024 – Sekarang",
    periodEn: "2024 – Present",
    org: "Koperasi Universitas Muhammadiyah Bandung",
    roleId: "Fullstack Software Engineer (Freelance)",
    roleEn: "Fullstack Software Engineer (Freelance)",
    location: "Bandung · Hybrid",
    pointsId: [
      "Membangun ERP Koperasi Manasuka & POS offline-first yang melayani 1.000+ transaksi ritel/bulan dengan 0 downtime dan rekonsiliasi buku besar double-entry 100% sejak September 2026.",
      "Mengembangkan bridge cetak struk thermal Bluetooth Android native (Capacitor + Java RFCOMM SPP) dalam <1,2 detik, serta memangkas perhitungan SHU RAT tahunan dari 3 hari di Excel menjadi <15 detik.",
    ],
    pointsEn: [
      "Engineered Koperasi Manasuka ERP & offline-first POS serving 1,000+ monthly retail sales with 0 downtime and 100% double-entry reconciliation since Sep 2026.",
      "Built native Android Bluetooth ESC/POS bridge (Capacitor + Java RFCOMM SPP) printing receipts in <1.2s, and cut annual SHU RAT calculation from 3 days in spreadsheets to <15s.",
    ],
  },
  {
    periodId: "Jun 2026 – Jul 2026",
    periodEn: "Jun 2026 – Jul 2026",
    org: "Universitas Muhammadiyah Bandung",
    roleId: "Web Developer (Freelance)",
    roleEn: "Web Developer (Freelance)",
    location: "Bandung · Hybrid",
    pointsId: [
      "Merancang portal akademik multi-tenant & CMS untuk 3 program studi memakai Next.js 14 App Router dan PostgreSQL RBAC (100% Lighthouse SEO, waktu muat <800ms).",
      "Mempercepat pencarian dokumen akreditasi BAN-PT sebesar 65% dan menghilangkan ketidaksinkronan data kurikulum melalui REST API modular.",
    ],
    pointsEn: [
      "Architected a multi-tenant academic portal and CMS for 3 study programs in Next.js 14 App Router and PostgreSQL RBAC (100% Lighthouse SEO, sub-800ms loads).",
      "Cut BAN-PT accreditation document retrieval time by 65% and eliminated curriculum desynchronization via modular REST APIs.",
    ],
  },
  {
    periodId: "Mar 2024 – Feb 2025",
    periodEn: "Mar 2024 – Feb 2025",
    org: "Laboratorium Desain Web, UMBandung",
    roleId: "Asisten Laboratorium (Paruh Waktu)",
    roleEn: "Laboratory Assistant (Part-time)",
    location: "Bandung · Onsite",
    pointsId: [
      "Membimbing 40+ mahasiswa Teknik Informatika dalam praktikum mingguan HTML5, CSS Grid/Flexbox, antarmuka responsif, dan manipulasi DOM JavaScript.",
      "Menyusun rubrik penilaian praktikum, memeriksa tugas kode mahasiswa, serta mendampingi sesi debugging langsung.",
    ],
    pointsEn: [
      "Mentored 40+ undergraduate computer science students in HTML5, CSS Grid/Flexbox, responsive UI, and JavaScript DOM manipulation across weekly lab sessions.",
      "Designed weekly grading rubrics, evaluated code submissions, and ran hands-on debugging reviews.",
    ],
  },
  {
    periodId: "Agu 2024 – Des 2024",
    periodEn: "Aug 2024 – Dec 2024",
    org: "Bangkit Academy (Google, GoTo, Tokopedia, Traveloka)",
    roleId: "Lulusan Cohort Machine Learning",
    roleEn: "Machine Learning Cohort Graduate",
    location: "Remote · Indonesia",
    pointsId: [
      "Menyelesaikan 900+ jam kurikulum intensif mencakup supervised learning, deep neural networks, computer vision, TensorFlow, Python, dan deployment model.",
    ],
    pointsEn: [
      "Completed 900+ curriculum hours covering supervised learning, deep neural networks, computer vision, TensorFlow, Python, and cloud deployment.",
    ],
  },
];

const backgroundCards = [
  {
    eyebrowId: "Pendidikan",
    eyebrowEn: "Education",
    titleId: "S1 Teknik Informatika (S.Kom.)",
    titleEn: "B.Sc. in Informatics Engineering (S.Kom.)",
    subtitle: "Universitas Muhammadiyah Bandung · 2022 – 2026",
    detailId:
      "IPK 3.75 / 4.00. Sidang skripsi selesai Juli 2026 (SKL resmi tersedia; wisuda Januari 2027). Skripsi: Sistem OCR e-KTP Otomatis untuk PMB.",
    detailEn:
      "GPA 3.75 / 4.00. Thesis defense completed July 2026 (SKL available; commencement Jan 2027). Thesis: Automated e-KTP Admissions OCR Pipeline.",
  },
  {
    eyebrowId: "Kepemimpinan Organisasi",
    eyebrowEn: "Leadership",
    titleId: "Ketua Departemen Internal — HMIF UMB",
    titleEn: "Head of Internal Affairs — HMIF UMB",
    subtitleId: "Sep 2023 – Sep 2024 · Tersertifikasi Resmi",
    subtitleEn: "Sep 2023 – Sep 2024 · Officially Certified",
    detailId:
      "Memimpin divisi internal dalam menjaga kekompakan organisasi dan pembinaan kapasitas 100+ mahasiswa aktif Informatika dengan retensi anggota aktif >90%.",
    detailEn:
      "Led internal division overseeing organizational cohesion and capacity building for 100+ active Informatics students, maintaining >90% active member retention.",
  },
  {
    eyebrowId: "Manajemen Proyek",
    eyebrowEn: "Project Leadership",
    titleId: "Ketua Pelaksana — OSJUR Informatika 2023",
    titleEn: "Organizing Chairman — OSJUR Informatics 2023",
    subtitleId: "HMIF UMB · 2023",
    subtitleEn: "HMIF UMB · 2023",
    detailId:
      "Mengoordinasikan 40+ panitia lintas divisi untuk menyelenggarakan orientasi akademik 120+ mahasiswa baru, termasuk manajemen anggaran, risiko, dan koordinasi fakultas.",
    detailEn:
      "Directed a 40+ member cross-divisional committee executing academic onboarding for 120+ incoming students, managing budget, risk, and faculty coordination.",
  },
  {
    eyebrowId: "Prestasi Nasional",
    eyebrowEn: "National Recognition",
    titleId: "Peraih Hibah Nasional P2MW & Finalis KMI Expo XV",
    titleEn: "P2MW National Grant & KMI Expo XV Finalist",
    subtitleId: "Kemendikbudristek RI · 2024",
    subtitleEn: "Kemendikbudristek RI · 2024",
    detailId:
      "Frontend Developer untuk platform diskusi mahasiswa-alumni 'Forum Kampus', lolos pendanaan nasional P2MW dan terpilih menjadi delegasi kampus ke Kendari.",
    detailEn:
      "Frontend Developer for 'Forum Kampus' (student-alumni discussion platform), awarded national P2MW funding and selected as university delegate to Kendari.",
  },
];

export default function ExperienceSection() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="experience"
      className="border-t border-slate-200/80 bg-white py-20 sm:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-5xl px-6 space-y-14">
        {/* Section Header */}
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1f6376]">
            {t("Pengalaman & Latar Belakang", "Experience & Background")}
          </p>
          <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-slate-950 sm:text-4xl">
            {t(
              "Pengalaman engineering langsung & kepemimpinan.",
              "Hands-on engineering & leadership."
            )}
          </h2>
        </div>

        {/* Clean 2-Column Editorial Timeline */}
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {experiences.map((item) => (
            <div
              key={`${item.org}-${item.periodEn}`}
              className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4 space-y-1">
                <div className="font-mono text-xs font-semibold text-[#1f6376]">
                  {lang === "id" ? item.periodId : item.periodEn}
                </div>
                <div className="text-sm font-semibold text-slate-900">{item.org}</div>
                <div className="text-xs text-slate-500">{item.location}</div>
              </div>

              <div className="md:col-span-8 space-y-2.5">
                <h3 className="text-base font-bold text-slate-950">
                  {lang === "id" ? item.roleId : item.roleEn}
                </h3>
                <ul className="space-y-1.5 text-sm text-slate-600 leading-relaxed">
                  {(lang === "id" ? item.pointsId : item.pointsEn).map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Education, Leadership & Grants Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {backgroundCards.map((card) => (
            <div
              key={card.titleEn}
              className="rounded-2xl border border-slate-200 bg-[#fafafa] p-5 space-y-1.5"
            >
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1f6376]">
                {lang === "id" ? card.eyebrowId : card.eyebrowEn}
              </div>
              <h3 className="text-sm font-bold text-slate-950">
                {lang === "id" ? card.titleId : card.titleEn}
              </h3>
              <div className="text-xs font-medium text-slate-500">
                {"subtitle" in card
                  ? card.subtitle
                  : lang === "id"
                  ? card.subtitleId
                  : card.subtitleEn}
              </div>
              <p className="pt-1 text-xs leading-relaxed text-slate-600">
                {lang === "id" ? card.detailId : card.detailEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

const experiences = [
  {
    period: "2024 – Present",
    org: "Koperasi Universitas Muhammadiyah Bandung",
    role: "Fullstack Software Engineer (Freelance)",
    location: "Bandung · Hybrid",
    points: [
      "Engineered Koperasi Manasuka ERP & offline-first POS serving 1,000+ monthly retail sales with 0 downtime and 100% double-entry reconciliation since Sep 2026.",
      "Built native Android Bluetooth ESC/POS bridge (Capacitor + Java RFCOMM SPP) printing receipts in <1.2s, and cut annual SHU RAT calculation from 3 days in spreadsheets to <15s.",
    ],
  },
  {
    period: "Jun 2026 – Jul 2026",
    org: "Universitas Muhammadiyah Bandung",
    role: "Web Developer (Freelance)",
    location: "Bandung · Hybrid",
    points: [
      "Architected a multi-tenant academic portal and CMS for 3 study programs in Next.js 14 App Router and PostgreSQL RBAC (100% Lighthouse SEO, sub-800ms loads).",
      "Cut BAN-PT accreditation document retrieval time by 65% and eliminated curriculum desynchronization via modular REST APIs.",
    ],
  },
  {
    period: "Mar 2024 – Feb 2025",
    org: "Web Design Laboratory, UMB",
    role: "Laboratory Assistant (Part-time)",
    location: "Bandung · Onsite",
    points: [
      "Mentored 40+ undergraduate computer science students in HTML5, CSS Grid/Flexbox, responsive UI, and JavaScript DOM manipulation across weekly lab sessions.",
      "Designed weekly grading rubrics, evaluated code submissions, and ran hands-on debugging reviews.",
    ],
  },
  {
    period: "Aug 2024 – Dec 2024",
    org: "Bangkit Academy (Google, GoTo, Tokopedia, Traveloka)",
    role: "Machine Learning Cohort Graduate",
    location: "Remote · Indonesia",
    points: [
      "Completed 900+ curriculum hours covering supervised learning, deep neural networks, computer vision, TensorFlow, Python, and cloud deployment.",
    ],
  },
];

const backgroundCards = [
  {
    eyebrow: "Education",
    title: "B.Sc. in Informatics Engineering (S.Kom.)",
    subtitle: "Universitas Muhammadiyah Bandung · 2022 – 2026",
    detail:
      "GPA 3.75 / 4.00. Thesis defense completed July 2026 (SKL available; commencement Jan 2027). Thesis: Automated e-KTP Admissions OCR Pipeline.",
  },
  {
    eyebrow: "Leadership",
    title: "Head of Internal Affairs — HMIF UMB",
    subtitle: "Sep 2023 – Sep 2024 · Officially Certified",
    detail:
      "Led internal division overseeing organizational cohesion and capacity building for 100+ active Informatics students, maintaining >90% active member retention.",
  },
  {
    eyebrow: "Project Leadership",
    title: "Organizing Chairman — OSJUR Informatics 2023",
    subtitle: "HMIF UMB · 2023",
    detail:
      "Directed a 40+ member cross-divisional committee executing academic onboarding for 120+ incoming students, managing budget, risk, and faculty coordination.",
  },
  {
    eyebrow: "National Recognition",
    title: "P2MW National Grant & KMI Expo XV Finalist",
    subtitle: "Kemendikbudristek RI · 2024",
    detail:
      "Frontend Developer for 'Forum Kampus' (student-alumni discussion platform), awarded national P2MW funding and selected as university delegate to Kendari.",
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t border-slate-200/80 bg-white py-20 sm:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-5xl px-6 space-y-14">
        {/* Section Header */}
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1f6376]">
            Experience &amp; Background
          </p>
          <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-slate-950 sm:text-4xl">
            Hands-on engineering &amp; leadership.
          </h2>
        </div>

        {/* Clean 2-Column Editorial Timeline */}
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {experiences.map((item) => (
            <div
              key={`${item.org}-${item.period}`}
              className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4 space-y-1">
                <div className="font-mono text-xs font-semibold text-[#1f6376]">
                  {item.period}
                </div>
                <div className="text-sm font-semibold text-slate-900">{item.org}</div>
                <div className="text-xs text-slate-500">{item.location}</div>
              </div>

              <div className="md:col-span-8 space-y-2.5">
                <h3 className="text-base font-bold text-slate-950">{item.role}</h3>
                <ul className="space-y-1.5 text-sm text-slate-600 leading-relaxed">
                  {item.points.map((point) => (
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
              key={card.title}
              className="rounded-2xl border border-slate-200 bg-[#fafafa] p-5 space-y-1.5"
            >
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1f6376]">
                {card.eyebrow}
              </div>
              <h3 className="text-sm font-bold text-slate-950">{card.title}</h3>
              <div className="text-xs font-medium text-slate-500">{card.subtitle}</div>
              <p className="pt-1 text-xs leading-relaxed text-slate-600">{card.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

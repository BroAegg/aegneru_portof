"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Hero() {
  const prefersReduced = useReducedMotion();
  const { t } = useLanguage();

  const fadeProps = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.48, delay, ease: EASE },
        };

  return (
    <section
      id="home"
      className="relative border-b border-slate-200/80 bg-[#fafafa] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Quiet Availability Pill */}
            <motion.div
              {...fadeProps(0)}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-1 text-xs font-medium text-emerald-800"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              <span>
                {t(
                  "Siap bergabung segera · Bandung (Onsite / Hybrid) atau Remote",
                  "Available immediately · Bandung (Onsite / Hybrid) or Remote"
                )}
              </span>
            </motion.div>

            {/* Authoritative Editorial Headline */}
            <motion.h1
              {...fadeProps(0.06)}
              className="text-4xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-[50px] leading-[1.08]"
            >
              {t(
                "Fullstack & Backend Engineer yang membangun sistem keuangan & operasional andal.",
                "Fullstack & Backend Engineer building reliable financial software."
              )}
            </motion.h1>

            {/* Concise Value Proposition */}
            <motion.p
              {...fadeProps(0.12)}
              className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-[17px]"
            >
              {t(
                <>
                  Saya <strong className="font-semibold text-slate-900">Aegner Billik, S.Kom.</strong>, lulusan S1 Teknik Informatika Universitas Muhammadiyah Bandung (IPK 3,75/4,00, SKL resmi tersedia). Saya merancang dan meluncurkan sistem transaksional ke produksi &mdash; mulai dari buku besar double-entry dan kasir POS offline-first hingga platform web multi-tenant.
                </>,
                <>
                  I&apos;m <strong className="font-semibold text-slate-900">Aegner Billik, S.Kom.</strong>, an Informatics Engineering graduate from Universitas Muhammadiyah Bandung (GPA 3.75/4.00, SKL available). I design and ship transactional systems &mdash; from double-entry general ledgers and offline-first POS terminals to multi-tenant web platforms.
                </>
              )}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              {...fadeProps(0.18)}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1f6376] transition-colors"
              >
                <span>{t("Lihat Proyek Pilihan", "Selected Work")}</span>
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="https://opencoop-enterprise-demo.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-slate-400 hover:bg-slate-50 transition-colors"
              >
                <span>{t("Coba Demo Live ERP", "Try Live ERP Demo")}</span>
                <ArrowUpRight className="h-4 w-4 text-slate-500" />
              </a>
            </motion.div>

            {/* Subtle Quick Links */}
            <motion.div
              {...fadeProps(0.24)}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-medium text-slate-500"
            >
              <a
                href="/CV_Aegner_Billik.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-700 hover:text-[#1f6376] transition-colors"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>CV Indonesia (PDF)</span>
              </a>
              <a
                href="/CV_Aegner_Billik_English.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-700 hover:text-[#1f6376] transition-colors"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>CV English (PDF)</span>
              </a>
              <a
                href="https://github.com/BroAegg"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-slate-950 transition-colors"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/aegnerbillik/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-slate-950 transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:aegneru@gmail.com"
                className="inline-flex items-center gap-1.5 hover:text-slate-950 transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>aegneru@gmail.com</span>
              </a>
            </motion.div>
          </div>

          {/* Right Portrait & Proof Card */}
          <motion.div {...fadeProps(0.14)} className="lg:col-span-4">
            <div className="mx-auto max-w-[300px] lg:max-w-none rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
              <div className="relative aspect-[4/4] w-full overflow-hidden rounded-xl bg-slate-100">
                <Image
                  src="/profile.jpg"
                  alt="Aegner Billik"
                  fill
                  sizes="(max-width: 1024px) 300px, 320px"
                  className="object-cover object-top"
                  priority
                />
              </div>

              <div className="mt-3 grid grid-cols-3 divide-x divide-slate-100 border-t border-slate-100 pt-3 text-center">
                <div className="px-1">
                  <div className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                    0
                  </div>
                  <div className="text-[10.5px] text-slate-500">Downtime</div>
                </div>
                <div className="px-1">
                  <div className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                    {t("1.000+", "1,000+")}
                  </div>
                  <div className="text-[10.5px] text-slate-500">
                    {t("Transaksi/Bln", "POS Tx/mo")}
                  </div>
                </div>
                <div className="px-1">
                  <div className="font-mono text-sm font-bold text-[#1f6376] tabular-nums">
                    {t("3,75", "3.75")}
                  </div>
                  <div className="text-[10.5px] text-slate-500">
                    {t("IPK S.Kom", "S.Kom GPA")}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

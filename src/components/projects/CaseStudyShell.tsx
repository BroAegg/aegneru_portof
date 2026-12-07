"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { ReadingProgressBar } from "@/components/ui/MotionPrimitives";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { ReactNode } from "react";

interface CaseStudyShellProps {
  statusBadge: string;
  statusTone?: "live" | "dev" | "completed";
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  nextProject: {
    number: string;
    title: string;
    href: string;
    subtitle: string;
  };
  children: ReactNode;
}

export function CaseStudyShell({
  statusBadge,
  statusTone = "completed",
  liveUrl,
  liveLabel,
  repoUrl,
  nextProject,
  children,
}: CaseStudyShellProps) {
  const { t } = useLanguage();
  const resolvedLiveLabel = liveLabel || t("Lihat Live", "Live Site");

  const badgeClasses =
    statusTone === "live"
      ? "bg-emerald-50 text-emerald-800 border-emerald-200"
      : statusTone === "dev"
      ? "bg-amber-50 text-amber-800 border-amber-200"
      : "bg-[#eef7f9] text-[#1f6376] border-[#1f6376]/20";

  const dotClasses =
    statusTone === "live"
      ? "bg-emerald-600"
      : statusTone === "dev"
      ? "bg-amber-500"
      : "bg-[#1f6376]";

  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900">
      <ReadingProgressBar />

      {/* Top sticky editorial bar */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-2 px-6">
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>{t("Kembali ke Portofolio", "Back to Portfolio")}</span>
          </Link>

          <div className="flex items-center gap-2">
            <span
              className={`hidden md:inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${badgeClasses}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${dotClasses}`} />
              {statusBadge}
            </span>

            <LanguageSwitcher compact />

            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1f6376] transition-colors"
              >
                <span className="hidden sm:inline">{resolvedLiveLabel}</span>
                <span className="sm:hidden">Live</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}

            {repoUrl && (
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <Github className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Repo</span>
              </a>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12 sm:py-16 space-y-16">
        {children}

        {/* Next Case Study & Back Navigation */}
        <section className="space-y-6 border-t border-slate-200 pt-10">
          <Link
            href={nextProject.href}
            className="group flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:border-[#1f6376]/40 hover:shadow-md sm:flex-row sm:items-center"
          >
            <div className="space-y-1">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#1f6376]">
                {t("Studi Kasus Berikutnya", "Next Case Study")} &middot; {nextProject.number}
              </p>
              <h3 className="text-lg font-bold tracking-tight text-slate-950 group-hover:text-[#1f6376] transition-colors">
                {nextProject.title}
              </h3>
              <p className="text-xs text-slate-500">{nextProject.subtitle}</p>
            </div>
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition-all duration-200 group-hover:border-[#1f6376] group-hover:bg-[#1f6376] group-hover:text-white">
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </Link>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t("Semua Proyek Pilihan", "All Selected Work")}</span>
            </Link>

            <div className="flex items-center gap-2.5">
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-[#1f6376] transition-colors"
                >
                  <span>{resolvedLiveLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {repoUrl && (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

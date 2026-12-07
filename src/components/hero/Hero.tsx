"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight, FileText, Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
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
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-1 text-xs font-medium text-emerald-800">
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              <span>Available immediately &middot; Bandung (Onsite / Hybrid) or Remote</span>
            </div>

            {/* Authoritative Editorial Headline */}
            <h1 className="text-4xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-[52px] leading-[1.08]">
              Fullstack &amp; Backend Engineer building reliable financial software.
            </h1>

            {/* Concise Value Proposition */}
            <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
              I&apos;m <strong className="font-semibold text-slate-900">Aegner Billik, S.Kom.</strong>, an Informatics Engineering graduate from Universitas Muhammadiyah Bandung (GPA 3.75/4.00, SKL available). I design and ship transactional systems &mdash; from double-entry general ledgers and offline-first POS terminals to multi-tenant web platforms.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1f6376] transition-colors"
              >
                <span>Selected Work</span>
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="https://opencoop-enterprise-demo.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-slate-400 hover:bg-slate-50 transition-colors"
              >
                <span>Try Live ERP Demo</span>
                <ArrowUpRight className="h-4 w-4 text-slate-500" />
              </a>
            </div>

            {/* Subtle Quick Links */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-medium text-slate-500">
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
                href="/CV_Aegner_Billik.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-700 hover:text-[#1f6376] transition-colors"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>CV Indonesia (PDF)</span>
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
            </div>
          </div>

          {/* Right Portrait & Proof Card */}
          <div className="lg:col-span-4">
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
                    1,000+
                  </div>
                  <div className="text-[10.5px] text-slate-500">POS Tx/mo</div>
                </div>
                <div className="px-1">
                  <div className="font-mono text-sm font-bold text-[#1f6376] tabular-nums">
                    3.75
                  </div>
                  <div className="text-[10.5px] text-slate-500">S.Kom GPA</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

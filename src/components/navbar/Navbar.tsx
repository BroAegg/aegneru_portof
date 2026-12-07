"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

const navItems = [
  { id: "work", href: "#work", idLabel: "Proyek", enLabel: "Work" },
  { id: "experience", href: "#experience", idLabel: "Pengalaman", enLabel: "Experience" },
  { id: "credentials", href: "#credentials", idLabel: "Keahlian & Sertifikat", enLabel: "Stack & Credentials" },
  { id: "contact", href: "#contact", idLabel: "Kontak", enLabel: "Contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const prefersReduced = useReducedMotion();
  const { lang, t } = useLanguage();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 12);

      const offset = 140;
      let current = "";
      for (const link of navItems) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset && rect.bottom > offset) {
          current = link.id;
          break;
        }
      }
      if (
        !current &&
        window.innerHeight + y >= document.documentElement.scrollHeight - 40
      ) {
        current = "contact";
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const resumeHref =
    lang === "id" ? "/CV_Aegner_Billik.pdf" : "/CV_Aegner_Billik_English.pdf";

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
          : "bg-[#fafafa]/85 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-6">
        {/* Brand Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-sm font-bold tracking-tight text-slate-900 hover:text-[#1f6376] transition-colors shrink-0"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-600" />
          <span>Aegner Billik</span>
        </a>

        {/* Desktop Nav with quiet active indicator */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
          {navItems.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-[13.5px] font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? "text-slate-950"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                {lang === "id" ? link.idLabel : link.enLabel}
                {isActive && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : "nav-active-underline"}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-[#1f6376]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Controls: ID/EN Toggle + Resume */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <LanguageSwitcher />
          <a
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-[#1f6376] transition-colors"
          >
            <span>{t("Unduh CV", "Resume")}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile Right Controls: Compact ID/EN + Hamburger */}
        <div className="flex md:hidden items-center gap-2">
          <LanguageSwitcher compact />
          <button
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-50"
            aria-label={t("Buka menu navigasi", "Toggle navigation menu")}
            aria-expanded={isMobileOpen}
          >
            {isMobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-6 py-4 space-y-3">
          <div className="flex flex-col space-y-2.5">
            {navItems.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileOpen(false)}
                className={`text-sm font-medium py-1 ${
                  activeSection === link.id
                    ? "text-[#1f6376] font-semibold"
                    : "text-slate-700 hover:text-slate-950"
                }`}
              >
                {lang === "id" ? link.idLabel : link.enLabel}
              </a>
            ))}
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
            <a
              href="/CV_Aegner_Billik.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
            >
              CV Indonesia <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="/CV_Aegner_Billik_English.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700"
            >
              CV English <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

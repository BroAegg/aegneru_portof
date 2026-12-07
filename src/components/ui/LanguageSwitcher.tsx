"use client";

import { Globe } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex items-center rounded-full border border-slate-200 bg-white p-0.5 shadow-2xs"
    >
      {!compact && (
        <Globe className="ml-2 mr-1 h-3.5 w-3.5 text-slate-400 hidden sm:block" />
      )}
      <button
        type="button"
        onClick={() => setLang("id")}
        aria-pressed={lang === "id"}
        className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
          lang === "id"
            ? "bg-[#1f6376] text-white shadow-2xs"
            : "text-slate-500 hover:text-slate-900"
        }`}
      >
        ID
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
          lang === "en"
            ? "bg-[#1f6376] text-white shadow-2xs"
            : "text-slate-500 hover:text-slate-900"
        }`}
      >
        EN
      </button>
    </div>
  );
}

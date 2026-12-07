"use client";

import { useState, useEffect, useRef } from "react";
import {
  Mail,
  MessageCircle,
  Linkedin,
  Github,
  Copy,
  Check,
  Send,
  FileText,
} from "lucide-react";
import { submitContact } from "@/lib/actions";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [honeypot, setHoneypot] = useState("");
  const mountTimestampRef = useRef<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    mountTimestampRef.current = Date.now();
  }, []);

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("aegneru@gmail.com").catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);
    try {
      const result = await submitContact({
        name: formData.name,
        email: formData.email,
        message: formData.message,
        honeypot,
        timestampToken: mountTimestampRef.current || undefined,
      });
      if (result.success) {
        setStatus({
          type: "success",
          text: t(
            "Pesan berhasil terkirim. Saya akan membalas ke email Anda segera.",
            "Message sent. I will reply to your email shortly."
          ),
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({
          type: "error",
          text:
            result.error ||
            t(
              "Pesan belum dapat dikirim. Silakan hubungi saya langsung via email.",
              "Could not send message. Please email me directly."
            ),
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: t(
          "Gangguan jaringan. Silakan kirim email langsung ke aegneru@gmail.com.",
          "Network error. Please email aegneru@gmail.com directly."
        ),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200/80 bg-white py-20 sm:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1f6376]">
                {t("Kontak", "Contact")}
              </p>
              <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-slate-950">
                {t("Mari berdiskusi.", "Let's talk engineering.")}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                {t(
                  "Terbuka untuk posisi penuh waktu Fullstack atau Backend Engineer di Bandung (onsite/hybrid) maupun remote. Silakan hubungi langsung — saya merespons dengan cepat.",
                  "Open to full-time Fullstack or Backend roles in Bandung (onsite/hybrid) or remote. Reach out directly — I respond fast."
                )}
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#fafafa] px-4 py-3">
                <a
                  href="mailto:aegneru@gmail.com"
                  className="inline-flex items-center gap-2.5 text-sm font-semibold text-slate-900 hover:text-[#1f6376]"
                >
                  <Mail className="h-4 w-4 text-[#1f6376]" />
                  <span>aegneru@gmail.com</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:text-slate-950 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-600" />
                      {t("Tersalin", "Copied")}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      {t("Salin", "Copy")}
                    </>
                  )}
                </button>
              </div>

              <a
                href="https://wa.me/62895416185355?text=Halo%20Aegner,%20kami%20tertarik%20dengan%20profil%20dan%20portofolio%20Anda"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#fafafa] px-4 py-3 text-sm font-semibold text-slate-900 hover:border-slate-300 transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  <span>WhatsApp</span>
                </span>
                <span className="font-mono text-xs text-slate-500 whitespace-nowrap">
                  +62 895-4161-85355
                </span>
              </a>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <a
                  href="https://www.linkedin.com/in/aegnerbillik/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[#0a66c2]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/BroAegg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <Github className="h-3.5 w-3.5 text-slate-900" />
                  <span>GitHub</span>
                </a>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href="/CV_Aegner_Billik.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <FileText className="h-3.5 w-3.5 text-[#1f6376]" />
                  <span>CV Indonesia</span>
                </a>
                <a
                  href="/CV_Aegner_Billik_English.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <FileText className="h-3.5 w-3.5 text-[#1f6376]" />
                  <span>CV English</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Clean Message Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 bg-[#fafafa] p-6 sm:p-7 space-y-4"
            >
              {/* Honeypot */}
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {t("Nama", "Name")}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                    placeholder={t("Nama Anda atau perusahaan", "Your name or company")}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1f6376] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                    placeholder={t("nama@perusahaan.co.id", "you@company.com")}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1f6376] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {t("Pesan", "Message")}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  maxLength={500}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                  placeholder={t(
                    "Sampaikan detail posisi, lingkup proyek, atau jadwal wawancara...",
                    "Share role details, project scope, or interview schedule..."
                  )}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1f6376] focus:outline-none resize-none"
                />
              </div>

              {status && (
                <div
                  className={`rounded-xl px-3.5 py-2.5 text-xs font-medium ${
                    status.type === "success"
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : "bg-rose-50 text-rose-800 border border-rose-200"
                  }`}
                >
                  {status.text}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1f6376] disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                <span>
                  {isSubmitting
                    ? t("Mengirim...", "Sending...")
                    : t("Kirim Pesan", "Send Message")}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

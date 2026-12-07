"use client";

import { useState, useEffect, type ReactNode } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import { Maximize2, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export function Reveal({
  children,
  delay = 0,
  className = "",
  y = 14,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ReadingProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed left-0 right-0 top-0 z-50 h-[2.5px] bg-[#1f6376]"
    />
  );
}

interface LightboxImageProps {
  src: string;
  alt: string;
  caption?: string;
  browserLabel?: string;
  statusLabel?: string;
  statusTone?: "live" | "dev" | "local";
  priority?: boolean;
}

export function LightboxImage({
  src,
  alt,
  caption,
  browserLabel,
  statusLabel,
  statusTone = "live",
  priority = false,
}: LightboxImageProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const statusStyles =
    statusTone === "live"
      ? "text-emerald-700"
      : statusTone === "dev"
      ? "text-amber-800"
      : "text-slate-600";

  const dotStyles =
    statusTone === "live"
      ? "bg-emerald-600"
      : statusTone === "dev"
      ? "bg-amber-500"
      : "bg-slate-400";

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {(browserLabel || statusLabel) && (
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            </div>
            {browserLabel && (
              <span className="truncate rounded-md bg-white px-2.5 py-0.5 font-mono text-[11px] text-slate-500 border border-slate-200/80 max-w-[260px] sm:max-w-md">
                {browserLabel}
              </span>
            )}
            {statusLabel ? (
              <span
                className={`inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold ${statusStyles}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${dotStyles}`} />
                {statusLabel}
              </span>
            ) : (
              <span className="w-10" />
            )}
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={`Zoom screenshot: ${alt}`}
          className="group relative block aspect-[16/10] w-full overflow-hidden bg-slate-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f6376]"
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 1024px) 100vw, 960px"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
            priority={priority}
          />
          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-slate-800 shadow-sm backdrop-blur-sm opacity-90 transition-all duration-200 group-hover:opacity-100 group-hover:border-[#1f6376]/40 group-hover:text-[#1f6376]">
            <Maximize2 className="h-3 w-3" />
            <span>{t("Lihat Penuh", "Inspect Full View")}</span>
          </span>
        </button>

        {caption && (
          <div className="border-t border-slate-100 bg-white px-4 py-2.5 text-xs text-slate-500">
            {caption}
          </div>
        )}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 sm:p-8 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 px-4 py-3">
                <span className="truncate text-xs font-semibold text-slate-800">
                  {alt}
                </span>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close full view"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-950 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="relative overflow-auto bg-slate-100 p-2 sm:p-4">
                <Image
                  src={src}
                  alt={alt}
                  width={1280}
                  height={800}
                  className="mx-auto h-auto max-h-[76vh] w-auto rounded-lg border border-slate-200/80 object-contain shadow-sm"
                />
              </div>
              {caption && (
                <div className="border-t border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600">
                  {caption}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

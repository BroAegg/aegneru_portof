"use client";

import { useState, useEffect } from "react";
import { motion, type Variants } from "framer-motion";
import { ArrowUpRight, Mail, Github, Linkedin, FileText, MessageCircle } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import HeroArchitectureCard from "./HeroArchitectureCard";

/* ============================================
   Typewriter Effect
   ============================================ */
const techStack = [
  "Next.js • Laravel • PostgreSQL",
  "Offline-First POS Systems",
  "Double-Entry Ledger Engines",
  "Multi-Tenant Academic Portals",
  "Automated Document OCR",
];

function TypewriterText() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState(techStack[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = techStack[currentIndex];
    const timeout = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText === currentWord) {
          setTimeout(() => setIsDeleting(true), 1600);
        } else {
          setDisplayText(currentWord.slice(0, displayText.length + 1));
        }
      } else {
        setDisplayText(currentWord.slice(0, displayText.length - 1));
        if (displayText === "") {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % techStack.length);
        }
      }
    }, timeout);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentIndex]);

  return (
    <span className="text-accent">
      {displayText}
      <span className="typewriter-cursor ml-0.5" />
    </span>
  );
}

/* ============================================
   Social Link Button
   ============================================ */
function SocialLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.12, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="flex h-11 w-11 items-center justify-center rounded-xl border border-dark-border bg-dark-card text-muted transition-colors duration-300 hover:border-accent/40 hover:text-accent"
      aria-label={label}
    >
      <Icon className="h-5 w-5" />
    </motion.a>
  );
}

/* ============================================
   Hero Section
   ============================================ */
export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.05 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 scroll-mt-20 md:scroll-mt-24"
    >
      {/* Background gradient orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-accent-blue/5 blur-3xl" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left: Text Content (6 cols) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-5 lg:col-span-6"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-400 shadow-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Available immediately &bull; Bandung onsite / hybrid / remote
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-heading text-5xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-[64px]"
          >
            Aegner <span className="gradient-text">Billik</span>
          </motion.h1>

          {/* Typewriter */}
          <motion.div
            variants={itemVariants}
            className="font-heading text-lg font-medium text-muted sm:text-xl min-h-[28px]"
          >
            Fullstack &amp; Backend Engineer &bull; <TypewriterText />
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="max-w-xl text-base leading-relaxed text-muted/90 sm:text-lg"
          >
            Informatics Engineering graduate from Universitas Muhammadiyah Bandung (GPA 3.75/4.00, thesis defense completed July 2026, SKL available). I engineer reliable transactional software: autonomous cooperative ERPs (<strong className="text-foreground">0 downtime across 2+ months live</strong>), offline-first POS engines with IndexedDB, and high-performance academic portals.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <MagneticButton href="#showcase" variant="primary">
                Featured Projects <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton href="https://opencoop-enterprise-demo.vercel.app/" variant="secondary">
                Live ERP Sandbox <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <MagneticButton href="/CV_Aegner_Billik_English.pdf" variant="secondary" size="sm">
                <FileText className="h-3.5 w-3.5" /> CV English (PDF)
              </MagneticButton>
              <MagneticButton href="/CV_Aegner_Billik.pdf" variant="secondary" size="sm">
                <FileText className="h-3.5 w-3.5" /> CV Indonesia (PDF)
              </MagneticButton>
              <MagneticButton
                href="https://wa.me/62895416185355?text=Halo%20Aegner,%20kami%20tertarik%20dengan%20profil%20dan%20portofolio%20Anda"
                variant="secondary"
                size="sm"
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-400" /> WhatsApp
              </MagneticButton>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="flex items-center gap-3 pt-1">
            <SocialLink href="https://github.com/BroAegg" icon={Github} label="GitHub" />
            <SocialLink href="https://www.linkedin.com/in/aegnerbillik/" icon={Linkedin} label="LinkedIn" />
            <SocialLink href="mailto:aegneru@gmail.com" icon={Mail} label="Email" />
            <SocialLink
              href="https://wa.me/62895416185355?text=Halo%20Aegner,%20kami%20tertarik%20dengan%20profil%20dan%20portofolio%20Anda"
              icon={MessageCircle}
              label="WhatsApp"
            />
          </motion.div>
        </motion.div>

        {/* Right: Interactive Live Systems Architecture Showcase (6 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0, 0, 0.2, 1] }}
          className="relative lg:col-span-6"
        >
          <HeroArchitectureCard />
          <div className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-accent/10 via-transparent to-accent-blue/10 blur-2xl" />
        </motion.div>
      </div>
    </section>
  );
}

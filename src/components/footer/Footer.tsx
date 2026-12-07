import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col sm:flex-row items-center justify-between gap-4 px-6 py-8 text-xs text-slate-500">
        <div>
          <span className="font-semibold text-slate-800">Aegner Billik, S.Kom.</span>
          <span className="mx-2 text-slate-300">&bull;</span>
          <span>Bandung, Indonesia</span>
          <span className="mx-2 text-slate-300">&bull;</span>
          <span>&copy; 2026</span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href="https://github.com/BroAegg"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-950 transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/aegnerbillik/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-950 transition-colors"
          >
            <Linkedin className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>
          <a
            href="mailto:aegneru@gmail.com"
            className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-950 transition-colors"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

"use client";

import {
  ScanLine,
  Cpu,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  SlidersHorizontal,
  FileSearch,
} from "lucide-react";
import { CaseStudyShell } from "@/components/projects/CaseStudyShell";
import { LightboxImage, Reveal } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function OcrPmbCaseStudyContent() {
  const { t } = useLanguage();

  return (
    <CaseStudyShell
      statusBadge={t("Demo Live · Skripsi S1", "Live Demo · Thesis")}
      statusTone="live"
      liveUrl="https://ocr-pmb-umbandung.vercel.app/"
      liveLabel={t("Coba Demo OCR", "Try Live OCR")}
      repoUrl="https://github.com/BroAegg/proyek_MachineLearning_analisis_data"
      nextProject={{
        number: "04",
        title: t(
          "ERP Kepatuhan Regulasi Farmasi PBF",
          "PBF Pharmaceutical Regulatory ERP"
        ),
        href: "/projects/pbf-erp",
        subtitle: t(
          "Proyek tim 3 orang (peran Frontend) untuk kepatuhan CDOB BPOM distribusi farmasi",
          "3-person team build (Frontend role) for BPOM CDOB wholesale distribution compliance"
        ),
      }}
    >
      {/* Hero */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="rounded-md border border-[#1f6376]/20 bg-[#eef7f9] px-2.5 py-1 font-semibold uppercase tracking-wider text-[#1f6376]">
            {t("Studi Kasus 03", "Case Study 03")}
          </span>
          <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-slate-600">
            {t("Skripsi S1 (S.Kom)", "Undergraduate Thesis (S.Kom)")}
          </span>
          <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-slate-500">
            2024 &ndash; 2026 &middot; PMB UMBandung
          </span>
        </div>

        <h1 className="text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl">
          {t(
            "Sistem OCR e-KTP Otomatis untuk PMB Kampus",
            "Automated Admissions Document OCR Pipeline"
          )}
        </h1>

        <p className="max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {t(
            <>
              Microservice ekstraksi identitas e-KTP otomatis yang dibangun untuk{" "}
              <strong className="font-semibold text-slate-900">
                Penerimaan Mahasiswa Baru (PMB) Universitas Muhammadiyah Bandung
              </strong>{" "}
              &mdash; menggabungkan prapemrosesan citra OpenCV deterministik, Tesseract OCR, dan validasi RegEx NIK 16 digit untuk mengisi formulir pendaftaran bagi 1.000+ calon mahasiswa.
            </>,
            <>
              An automated Indonesian e-KTP identity extraction microservice built for{" "}
              <strong className="font-semibold text-slate-900">
                Universitas Muhammadiyah Bandung Admissions (PMB)
              </strong>{" "}
              &mdash; combining deterministic OpenCV image preprocessing, Tesseract OCR, and 16-digit NIK RegEx validation to autofill registration forms for 1,000+ applicants.
            </>
          )}
        </p>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 gap-4 pt-2 md:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-2xl font-bold tabular-nums text-emerald-700 sm:text-3xl">
              94%+
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {t("Akurasi Ekstraksi Field", "Field Extraction Accuracy")}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-2xl font-bold tabular-nums text-[#1f6376] sm:text-3xl">
              -75%
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {t("Penghematan Waktu Verifikasi", "Verification Time Saved")}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-2xl font-bold tabular-nums text-slate-950 sm:text-3xl">
              -80%
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {t("Kesalahan Entri Manual", "Manual Entry Errors")}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="font-mono text-2xl font-bold tabular-nums text-slate-950 sm:text-3xl">
              {t("1.000+", "1,000+")}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {t("Cakupan Data Pendaftar", "Applicant Records Scope")}
            </div>
          </div>
        </div>

        <div className="pt-3">
          <LightboxImage
            src="/projects/ocr-pmb.png"
            alt="PMB UMBandung Automated e-KTP OCR Autofill Registration Form"
            browserLabel="ocr-pmb-umbandung.vercel.app"
            statusLabel={t("Demo Live", "Live Demo")}
            statusTone="live"
            caption={t(
              "Antarmuka unggah & tangkap kamera e-KTP yang memanggil API OCR untuk mengisi otomatis NIK, nama lengkap, tempat/tanggal lahir, jenis kelamin, dan alamat sebelum verifikasi pendaftar.",
              "Applicant upload & camera capture interface that invokes the OCR API and populates NIK, full name, birthplace, birth date, gender, and address fields for review."
            )}
            priority
          />
        </div>
      </section>

      {/* OpenCV Pipeline Diagram */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <ScanLine className="h-5 w-5 text-[#1f6376]" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              {t(
                "Pipeline Computer Vision Deterministik",
                "Deterministic Computer Vision Pipeline"
              )}
            </h2>
          </div>

          <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
            {t(
              "Foto ponsel dari e-KTP laminasi sering mengalami noise latar biru, kemiringan kamera, pantulan cahaya, dan resolusi tidak seragam. Mengirim foto mentah ke Tesseract menurunkan akurasi secara tajam, sehingga setiap citra melewati 6 tahap prapemrosesan OpenCV sebelum OCR:",
              "Raw smartphone photos of laminated Indonesian e-KTP cards suffer from blue background noise, camera skew, glare, and inconsistent resolution. Feeding raw images straight to Tesseract drops accuracy sharply; every image passes through a 6-stage OpenCV preprocessing chain before OCR:"
            )}
          </p>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <svg
              viewBox="0 0 880 230"
              className="mx-auto h-auto w-full min-w-[700px]"
              role="img"
              aria-label="OpenCV and Tesseract OCR e-KTP extraction pipeline diagram"
            >
              <defs>
                <marker id="arrow-ocr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#1f6376" />
                </marker>
              </defs>

              <rect x="16" y="45" width="150" height="140" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="91" y="72" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontFamily="monospace" fontWeight="700">STAGE 1</text>
              <text x="91" y="94" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="700">Normalize</text>
              <text x="91" y="118" textAnchor="middle" fill="#475569" fontSize="10.5">Resize 1000px width</text>
              <text x="91" y="138" textAnchor="middle" fill="#475569" fontSize="10.5">INTER_AREA scaling</text>
              <text x="91" y="158" textAnchor="middle" fill="#64748b" fontSize="10">BGR → Grayscale</text>

              <line x1="166" y1="115" x2="196" y2="115" stroke="#1f6376" strokeWidth="1.8" markerEnd="url(#arrow-ocr)" />

              <rect x="202" y="45" width="166" height="140" rx="12" fill="#eef7f9" stroke="#1f6376" strokeWidth="1.5" />
              <text x="285" y="72" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontFamily="monospace" fontWeight="700">STAGE 2</text>
              <text x="285" y="94" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="700">Denoise &amp; Contrast</text>
              <text x="285" y="118" textAnchor="middle" fill="#334155" fontSize="10.5">CLAHE (clip=2.0, 8×8)</text>
              <text x="285" y="138" textAnchor="middle" fill="#334155" fontSize="10.5">Bilateral Filter (d=9)</text>
              <text x="285" y="158" textAnchor="middle" fill="#475569" fontSize="10">Preserves glyph edges</text>

              <line x1="368" y1="115" x2="398" y2="115" stroke="#1f6376" strokeWidth="1.8" markerEnd="url(#arrow-ocr)" />

              <rect x="404" y="45" width="152" height="140" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="480" y="72" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontFamily="monospace" fontWeight="700">STAGE 3</text>
              <text x="480" y="94" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="700">Deskew &amp; ROI</text>
              <text x="480" y="118" textAnchor="middle" fill="#475569" fontSize="10.5">Rotation correction</text>
              <text x="480" y="138" textAnchor="middle" fill="#475569" fontSize="10.5">Crop 50% top × 75% left</text>
              <text x="480" y="158" textAnchor="middle" fill="#64748b" fontSize="10">Drops portrait photo</text>

              <line x1="556" y1="115" x2="586" y2="115" stroke="#1f6376" strokeWidth="1.8" markerEnd="url(#arrow-ocr)" />

              <rect x="592" y="45" width="132" height="140" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="658" y="72" textAnchor="middle" fill="#1f6376" fontSize="10.5" fontFamily="monospace" fontWeight="700">STAGE 4</text>
              <text x="658" y="94" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="700">Tesseract</text>
              <text x="658" y="118" textAnchor="middle" fill="#475569" fontSize="10.5">tesseract-ocr-ind</text>
              <text x="658" y="138" textAnchor="middle" fill="#475569" fontSize="10.5">Confidence score</text>
              <text x="658" y="158" textAnchor="middle" fill="#64748b" fontSize="10">Raw text dump</text>

              <line x1="724" y1="115" x2="752" y2="115" stroke="#1f6376" strokeWidth="1.8" markerEnd="url(#arrow-ocr)" />

              <rect x="758" y="45" width="106" height="140" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
              <text x="811" y="72" textAnchor="middle" fill="#047857" fontSize="10.5" fontFamily="monospace" fontWeight="700">OUTPUT</text>
              <text x="811" y="94" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="700">JSON API</text>
              <text x="811" y="118" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="600">16-digit NIK</text>
              <text x="811" y="138" textAnchor="middle" fill="#334155" fontSize="10">RegEx clean</text>
              <text x="811" y="158" textAnchor="middle" fill="#334155" fontSize="10">PMB Autofill</text>
            </svg>
          </div>
        </section>
      </Reveal>

      {/* Real Code Snippet */}
      <Reveal>
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-5 w-5 text-[#1f6376]" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              {t(
                "Implementasi Prapemrosesan OpenCV Aktual",
                "Verified OpenCV Preprocessing Implementation"
              )}
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5 font-mono text-xs text-slate-600">
              <span>OCR_system/app.py &middot; preprocess_image()</span>
              <span className="text-[#1f6376]">Python · OpenCV</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-slate-800 whitespace-pre-wrap break-words">
{`# 1. Normalize width to 1000px across heterogeneous phone cameras
TARGET_WIDTH = 1000
h_orig, w_orig = img.shape[:2]
img = cv2.resize(img, (TARGET_WIDTH, int(h_orig * (TARGET_WIDTH / w_orig))),
                 interpolation=cv2.INTER_AREA)

# 2. Local contrast equalization without amplifying flat background noise
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
enhanced = clahe.apply(gray)

# 3. Edge-preserving denoising before deskew & ROI crop (top 50%, left 75%)
denoised = cv2.bilateralFilter(enhanced, d=9, sigmaColor=75, sigmaSpace=75)`}
            </pre>
          </div>
        </section>
      </Reveal>

      {/* Engineering Highlights */}
      <Reveal>
        <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2">
            <Cpu className="h-5 w-5 text-[#1f6376]" />
            <h3 className="text-base font-bold text-slate-950">
              {t("Peran Krusial ROI Cropping", "Why ROI Cropping Matters")}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              {t(
                "Membatasi area baca Tesseract pada 50% atas × 75% kiri langsung membuang area pas foto dan tanda tangan pemilik, mencegah karakter acak akibat tekstur gambar latar.",
                "Restricting Tesseract to the upper-left 50% × 75% region removes the cardholder's portrait photo and signature block, preventing OCR hallucinations on background textures."
              )}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2">
            <FileSearch className="h-5 w-5 text-[#1f6376]" />
            <h3 className="text-base font-bold text-slate-950">
              {t("Evaluasi Levenshtein CER", "Levenshtein CER Evaluation")}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              {t(
                "Diuji secara terukur lewat skrip batch (Evaluasi_CER_Bab4.py) pada 50 sampel e-KTP ground-truth memakai metrik Character Error Rate (CER) sebelum dan sesudah prapemrosesan.",
                "Evaluated systematically via a batch script (Evaluasi_CER_Bab4.py) against 50 labeled ground-truth e-KTP samples using Character Error Rate (CER) before and after preprocessing."
              )}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-700" />
            <h3 className="text-base font-bold text-slate-950">
              {t("Validasi NIK 16 Digit", "16-Digit NIK Validation")}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              {t(
                "Tahap pasca-pemrosesan menormalisasi salah baca karakter umum (seperti O/0, I/1, B/8) pada baris NIK serta memvalidasi aturan ketat 16 digit sebelum mengisi formulir.",
                "Post-processing normalizes common OCR digit confusions (e.g. O/0, I/1, B/8) inside the NIK line and validates strict 16-digit structural rules before filling the form."
              )}
            </p>
          </div>
        </section>
      </Reveal>

      {/* Honest Trade-offs */}
      <Reveal>
        <section className="rounded-2xl border border-amber-200/80 bg-amber-50/50 p-6 sm:p-7 space-y-3">
          <div className="flex items-center gap-2 text-amber-900">
            <AlertTriangle className="h-5 w-5" />
            <h2 className="text-lg font-bold tracking-tight">
              {t("Pertimbangan Teknis & Batasan Sistem", "Engineering Trade-offs & Known Limitations")}
            </h2>
          </div>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              <strong className="text-slate-900">
                {t("Kondisi fisik kartu rusak:", "Physical card degradation:")}
              </strong>{" "}
              {t(
                "Laminasi e-KTP yang terkelupas parah, bayangan gelap, atau pantulan flash tepat di atas NIK masih menurunkan akurasi Tesseract klasik dibanding model GPU Vision-LLM/PaddleOCR yang jauh lebih berat.",
                "Heavily peeled lamination, dark shadows, or direct flash glare over the NIK still degrades classical Tesseract recognition compared to heavy GPU vision-LLM/PaddleOCR models."
              )}
            </li>
            <li>
              <strong className="text-slate-900">
                {t("Desain UX human-in-the-loop:", "Human-in-the-loop UX by design:")}
              </strong>{" "}
              {t(
                "Alih-alih mengunci hasil OCR secara mutlak, seluruh kolom autofill PMB tetap dapat disunting sehingga pendaftar dapat memeriksa ulang NIK dan ejaan nama dalam hitungan detik sebelum submit.",
                "Rather than locking extracted fields as immutable truth, the PMB form keeps every autofilled input editable so applicants verify their NIK and spelling in seconds before final submission."
              )}
            </li>
          </ul>
        </section>
      </Reveal>

      {/* Impact Table */}
      <Reveal>
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-emerald-700" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              {t("Dampak Terukur", "Measured Impact")}
            </h2>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[580px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">{t("Metrik", "Metric")}</th>
                  <th className="px-5 py-3.5">{t("Hasil", "Result")}</th>
                  <th className="px-5 py-3.5">{t("Catatan", "Notes")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-slate-900">
                    {t("Akurasi Ekstraksi Field", "Field Extraction Accuracy")}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-emerald-700">94%+</td>
                  <td className="px-5 py-3.5">
                    {t(
                      "Dengan CLAHE + Bilateral Filter + Deskew + ROI Crop",
                      "With CLAHE + Bilateral + Deskew + ROI Crop"
                    )}
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-slate-900">
                    {t("Waktu Verifikasi Pendaftar", "Applicant Verification Time")}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-[#1f6376]">
                    {t("Berkurang 75%", "Reduced by 75%")}
                  </td>
                  <td className="px-5 py-3.5">
                    {t(
                      "Autofill menggantikan pengetikan manual 6 kolom identitas",
                      "Autofill replaces manual 6-field typing"
                    )}
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-slate-900">
                    {t("Kesalahan Entri Manual", "Manual Entry Errors")}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-emerald-700">
                    {t("Berkurang 80%", "Reduced by 80%")}
                  </td>
                  <td className="px-5 py-3.5">
                    {t(
                      "Penerapan validasi ketat RegEx NIK 16 digit",
                      "Enforced 16-digit NIK RegEx validation"
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </Reveal>
    </CaseStudyShell>
  );
}

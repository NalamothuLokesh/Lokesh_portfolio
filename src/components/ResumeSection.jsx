import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ResumeSection({ isModalOpen, onOpenModal, onCloseModal }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCloseModal();
    };
    if (isModalOpen) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isModalOpen, onCloseModal]);

  return (
    <section id="resume" className="py-20 sm:py-24 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
            05 // Curriculum Vitae
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mt-2">
            Interactive Resume &amp; PDF Dossier.
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-3 text-base sm:text-lg">
            Inspect my complete academic, internship, and engineering record directly below or
            download a copy for your hiring pipeline.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Executive Resume Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white/85 dark:bg-slate-900/60 backdrop-blur-md p-6 sm:p-7 flex flex-col justify-between"
          >
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-500">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                    {PROFILE.name}
                  </h3>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    Lokesh_Resume.pdf · Ready for Review
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <p className="font-semibold text-slate-900 dark:text-white">
                  What&apos;s inside my resume:
                </p>
                {[
                  'Infosys Springboard 7.0 Java Full-Stack & Groq AI Internship',
                  'Qveto Technologies Group Lead & Backend Architecture work',
                  'Real Estate Due Diligence, CodeSense, Smart ATS & UrbanSpot',
                  'B.Tech CSE @ Malla Reddy University (CGPA: 8.1+)',
                  'IIT Kharagpur NPTEL & AICTE–EduSkills Verified Credentials',
                ].map((line) => (
                  <div key={line} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row gap-3">
              <a
                href={PROFILE.resumePath}
                download="Lokesh_Chowdary_Nalamothu_Resume.pdf"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 hover:brightness-110 transition-all shadow-md shadow-cyan-500/20"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>

              <button
                type="button"
                onClick={onOpenModal}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 hover:border-cyan-500/50 transition-colors"
              >
                <Maximize2 className="w-4 h-4 text-cyan-500" />
                <span>Open Fullscreen</span>
              </button>
            </div>
          </motion.div>

          {/* Embedded PDF Viewer Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white/85 dark:bg-slate-900/60 backdrop-blur-md overflow-hidden flex flex-col min-h-[460px]"
          >
            <div className="px-4 py-3 border-b border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between bg-slate-50/80 dark:bg-slate-950/60">
              <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                Embedded Preview · /Lokesh_Resume.pdf
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-cyan-600 dark:text-cyan-400 hover:underline"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
            <div className="flex-1 bg-slate-100 dark:bg-[#050811] p-2">
              <iframe
                src={`${PROFILE.resumePath}#toolbar=0&navpanes=0`}
                title="Lokesh Chowdary Nalamothu Resume PDF Preview"
                className="w-full h-[440px] rounded-2xl bg-white"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Fullscreen Resume PDF Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            onClick={onCloseModal}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl h-[90vh] rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                <div>
                  <h3
                    id="resume-modal-title"
                    className="font-display text-lg font-bold text-slate-900 dark:text-white"
                  >
                    {PROFILE.name} — Resume
                  </h3>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    Full-Stack Software Engineer (MERN &amp; Java)
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.resumePath}
                    download="Lokesh_Chowdary_Nalamothu_Resume.pdf"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={onCloseModal}
                    aria-label="Close resume modal"
                    className="h-9 w-9 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-cyan-500"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-slate-100 dark:bg-[#050811] p-3">
                <iframe
                  src={`${PROFILE.resumePath}#view=FitH`}
                  title="Fullscreen Resume Viewer"
                  className="w-full h-full rounded-2xl bg-white"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Image as ImageIcon,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CERTIFICATE_CATEGORIES,
  CERTIFICATES,
  EXTRAS_ACHIEVEMENTS,
} from '../data/portfolioData';

export default function CertificationsVault() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [previewCert, setPreviewCert] = useState(null);

  const filteredCerts =
    selectedCategory === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.tags.includes(selectedCategory));

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    if (previewCert) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [previewCert]);

  return (
    <section id="certifications" className="py-20 sm:py-24 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl"
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
              04 // Certifications &amp; Credentials Vault
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mt-2">
              Verified credentials, internships &amp; hackathons.
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-3 text-base sm:text-lg">
              Directly indexed from verified certificate files—preview any PDF or image credential
              instantly in-browser.
            </p>
          </motion.div>

          <div
            role="tablist"
            aria-label="Filter certifications"
            className="flex flex-wrap gap-2"
          >
            {CERTIFICATE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    active
                      ? 'bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 font-semibold shadow-md shadow-cyan-500/20'
                      : 'border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 hover:border-cyan-500/40'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Certificates Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert) => {
              const safeUrl = encodeURI(cert.filePath);
              return (
                <motion.article
                  key={cert.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                  className="group rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white/85 dark:bg-slate-900/60 backdrop-blur-md p-5 flex flex-col justify-between hover:border-cyan-500/50 transition-all"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        {cert.badge}
                      </span>
                      <span className="h-8 w-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shrink-0">
                        {cert.fileType === 'image' ? (
                          <ImageIcon className="w-4 h-4" />
                        ) : (
                          <FileText className="w-4 h-4" />
                        )}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white leading-snug group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 mt-1">
                      {cert.issuer}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2.5 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800/80 space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      <span>{cert.date}</span>
                      <span className="truncate max-w-[140px]" title={cert.credentialId}>
                        ID: {cert.credentialId}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-900 dark:bg-cyan-500/15 text-white dark:text-cyan-300 border border-transparent dark:border-cyan-500/30 hover:bg-slate-800 dark:hover:bg-cyan-500/25 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect Credential</span>
                      </button>
                      <a
                        href={safeUrl}
                        download
                        aria-label={`Download ${cert.title}`}
                        className="h-9 w-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-500 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Extras & Community Achievements Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-10 rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white/75 dark:bg-slate-900/45 backdrop-blur-md p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-4 h-4 text-emerald-500" />
            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
              Community Milestones &amp; Technical Extras
            </h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {EXTRAS_ACHIEVEMENTS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-[#060913]/80 p-3.5"
              >
                <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                  <Sparkles className="w-3 h-3" />
                  {item.tag}
                </span>
                <p className="font-display font-semibold text-sm text-slate-900 dark:text-white mt-1">
                  {item.title}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Lightbox / PDF Certificate Preview Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl h-[88vh] rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <h3
                    id="cert-modal-title"
                    className="font-display text-lg font-bold text-slate-900 dark:text-white truncate"
                  >
                    {previewCert.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
                    {previewCert.issuer} · {previewCert.date} · ID: {previewCert.credentialId}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={encodeURI(previewCert.filePath)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-cyan-500/50"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">New Tab</span>
                  </a>
                  <a
                    href={encodeURI(previewCert.filePath)}
                    download
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Download</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewCert(null)}
                    aria-label="Close certificate preview"
                    className="h-9 w-9 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-cyan-500"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-slate-100 dark:bg-[#050811] p-3 sm:p-4 overflow-auto flex items-center justify-center">
                {previewCert.fileType === 'image' ? (
                  <img
                    src={encodeURI(previewCert.filePath)}
                    alt={previewCert.title}
                    className="max-h-full max-w-full rounded-xl object-contain shadow-lg"
                  />
                ) : (
                  <iframe
                    src={`${encodeURI(previewCert.filePath)}#view=FitH`}
                    title={previewCert.title}
                    className="w-full h-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

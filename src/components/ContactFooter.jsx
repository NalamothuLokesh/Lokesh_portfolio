import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactFooter({ onNotify }) {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify('Email copied to clipboard!');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify(`Email: ${PROFILE.email}`);
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const buildMailParams = () => {
    const mailSubject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Hi Lokesh,\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`
    );
    return { mailSubject, mailBody };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      onNotify('Please check the highlighted fields.', 'error');
      return;
    }

    setErrors({});
    const { mailSubject, mailBody } = buildMailParams();
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PROFILE.email
    )}&su=${mailSubject}&body=${mailBody}`;

    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    onNotify('Opening Gmail compose with your message pre-filled.');
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <>
      <section id="contact" className="py-20 sm:py-24 relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl mb-12"
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
              06 // Let&apos;s Connect
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mt-2">
              Open to SWE, Full-Stack &amp; AI Engineering roles.
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-3 text-base sm:text-lg">
              Have an exciting role, project collaboration, or technical challenge in mind? Reach out
              directly or drop a message below.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Direct Contact Cards */}
            <div className="lg:col-span-5 space-y-4">
              {/* Email + One-Click Copy */}
              <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white/85 dark:bg-slate-900/60 backdrop-blur-md p-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 rounded-xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center">
                      <Mail className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Direct Email
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/25 hover:bg-cyan-500/20 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-sm font-medium text-slate-900 dark:text-white hover:text-cyan-500 transition-colors break-all"
                >
                  {PROFILE.email}
                </a>
              </div>

              {/* GitHub & LinkedIn Cards */}
              <div className="grid sm:grid-cols-2 gap-4">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white/85 dark:bg-slate-900/60 backdrop-blur-md p-5 hover:border-cyan-500/50 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <Github className="w-5 h-5 text-slate-800 dark:text-white" />
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-500 transition-colors" />
                  </div>
                  <p className="font-display font-bold text-base text-slate-900 dark:text-white">
                    GitHub
                  </p>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    @{PROFILE.githubUsername}
                  </p>
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Lokesh Nalamothu on LinkedIn"
                  className="group rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white/85 dark:bg-slate-900/60 backdrop-blur-md p-5 hover:border-cyan-500/50 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <Linkedin className="w-5 h-5 text-sky-500" />
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-500 transition-colors" />
                  </div>
                  <p className="font-display font-bold text-base text-slate-900 dark:text-white">
                    LinkedIn
                  </p>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    @{PROFILE.linkedinHandle}
                  </p>
                </a>
              </div>

              {/* Location & Phone */}
              <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white/85 dark:bg-slate-900/60 backdrop-blur-md p-5 space-y-2.5 text-sm">
                <div className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
                  <MapPin className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{PROFILE.location}</span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300 font-mono text-xs">
                  <Phone className="w-4 h-4 text-cyan-500 shrink-0" />
                  <span>{PROFILE.phone}</span>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-7 rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white/85 dark:bg-slate-900/60 backdrop-blur-md p-6 sm:p-7 space-y-4"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Recruiter / Engineering Lead"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#060913] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                  />
                  {errors.name && (
                    <p className="text-xs text-rose-500 mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#060913] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                  />
                  {errors.email && (
                    <p className="text-xs text-rose-500 mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
                >
                  Subject (Optional)
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Full-Stack Engineer Opportunity / Collaboration"
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#060913] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about the role, team, or product you're building..."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#060913] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 resize-none"
                />
                {errors.message && (
                  <p className="text-xs text-rose-500 mt-1">{errors.message}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    {submitted
                      ? 'Gmail compose opened in a new tab.'
                      : 'Opens Gmail with your message pre-filled · '}
                  </span>
                  {!submitted && (
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-cyan-600 dark:text-cyan-400 hover:underline"
                    >
                      Use default mail app
                    </a>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 hover:brightness-110 transition-all shadow-md shadow-cyan-500/20"
                >
                  <Send className="w-4 h-4" />
                  <span>Send via Gmail</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200/80 dark:border-slate-800/80 py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p className="font-mono">
            © {new Date().getFullYear()} {PROFILE.name} · Built with React, Tailwind CSS &amp; Framer
            Motion
          </p>
          <div className="flex items-center gap-4 font-mono">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-500 transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Lokesh Nalamothu LinkedIn Profile"
              className="hover:text-cyan-500 transition-colors"
            >
              LinkedIn
            </a>
            <a href="#home" className="hover:text-cyan-500 transition-colors">
              Back to Top ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

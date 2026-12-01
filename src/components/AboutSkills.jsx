import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Database, GraduationCap, Layout, Sparkles } from 'lucide-react';
import { PROFILE, TECH_STACK } from '../data/portfolioData';

const CATEGORY_ICONS = {
  Languages: Code2,
  'Frontend & Mobile': Layout,
  'Backend & Databases': Database,
  'AI & Cloud Tooling': Cpu,
};

export default function AboutSkills() {
  return (
    <section id="about" className="py-20 sm:py-24 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
            01 // Engineering Profile & Stack
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mt-2">
            Built for clean backend architecture &amp; applied AI systems.
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-3 text-base sm:text-lg leading-relaxed">
            I combine strong Java Data Structures &amp; Algorithms fundamentals with hands-on MERN
            and Spring Boot delivery—shipping multi-user applications, normalized databases, and
            source-grounded LLM workflows.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Education & Engineering Ethos Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white/80 dark:bg-slate-900/55 backdrop-blur-md p-6 sm:p-7 flex flex-col justify-between"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="h-11 w-11 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-500">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                  CGPA: {PROFILE.education.cgpa}
                </span>
              </div>

              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Education · {PROFILE.education.period}
                </span>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mt-1">
                  {PROFILE.education.degree}
                </h3>
                <p className="text-sm font-medium text-cyan-600 dark:text-cyan-400 mt-0.5">
                  {PROFILE.education.institution} · {PROFILE.education.location}
                </p>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                  Core CS Foundations
                </p>
                <div className="flex flex-wrap gap-2">
                  {PROFILE.education.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-800/80 flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Top 5% NPTEL Topper in Software Project Management (IIT Kharagpur) &amp; Grade O
                distinction in AICTE–EduSkills AI-ML Virtual Internship.
              </p>
            </div>
          </motion.div>

          {/* Core Technical Stack Grid */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {TECH_STACK.map((group, idx) => {
              const Icon = CATEGORY_ICONS[group.category] || Code2;
              return (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white/80 dark:bg-slate-900/55 backdrop-blur-md p-5 hover:border-cyan-500/40 transition-all"
                >
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className="h-9 w-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                      {group.category}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-3.5 leading-relaxed">
                    {group.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg font-mono text-[11px] font-medium bg-slate-100/90 dark:bg-[#060913] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/40 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

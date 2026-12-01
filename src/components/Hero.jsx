import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Cpu,
  Database,
  FileText,
  GitBranch,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Server,
  Sparkles,
  Terminal as TerminalIcon,
} from 'lucide-react';
import { CERTIFICATES, PROFILE } from '../data/portfolioData';

const ROLE_PHRASES = [
  'Full-Stack Software Engineer (MERN & Java)',
  'AI / ML & RAG Systems Builder',
  'Backend Architect & Group Lead',
  'Spring Boot & Cloud Developer',
];

function TypewriterRole({ phrases }) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIdx];
    let timeout;

    if (!isDeleting && charIdx < currentPhrase.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), 48);
    } else if (!isDeleting && charIdx === currentPhrase.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), 26);
    } else {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIdx((i) => (i + 1) % phrases.length);
      }, 320);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, isDeleting, phraseIdx, phrases]);

  return (
    <p
      aria-label={PROFILE.headline}
      className="font-display text-lg sm:text-xl font-semibold text-slate-700 dark:text-slate-200 min-h-[1.75em] flex items-center"
    >
      <span className="font-mono text-cyan-500 mr-2 select-none">&gt;</span>
      <span>{phrases[phraseIdx].slice(0, charIdx)}</span>
      <span
        aria-hidden="true"
        className="inline-block w-[2px] h-5 ml-1 bg-cyan-400 animate-pulse"
      />
    </p>
  );
}

const ARCH_LAYERS = [
  {
    id: 'client',
    title: 'Client Layer',
    stack: 'React 18 · Next.js · Tailwind · Expo',
    detail: 'Responsive glassmorphic UIs, Cmd+K workflows & real-time SSE streaming views.',
    icon: Layers,
    color: 'cyan',
  },
  {
    id: 'gateway',
    title: 'API & Security Gateway',
    stack: 'Node.js / Express · Spring Boot 4 · JWT',
    detail: 'Stateless RBAC, Bucket4j rate limiting, Google OAuth2 & RESTful orchestration.',
    icon: Server,
    color: 'emerald',
  },
  {
    id: 'ai',
    title: 'AI & RAG Intelligence',
    stack: 'Ollama · Gemini API · Groq LLaMA 3.3',
    detail: 'ChromaDB vector retrieval, 22-section codebase audits & risk scoring agents.',
    icon: Cpu,
    color: 'sky',
  },
  {
    id: 'data',
    title: 'Persistence & Cloud',
    stack: 'MongoDB · PostgreSQL · MySQL · Vercel/Render',
    detail: 'Normalized relational schemas, NoSQL document stores & multi-region hosting.',
    icon: Database,
    color: 'violet',
  },
];

const TERMINAL_PRESETS = {
  whoami: [
    '$ whoami --verbose',
    '> Lokesh Chowdary Nalamothu',
    '> Role: Full-Stack Software Engineer (MERN & Java) | AI/ML Builder',
    '> Edu : B.Tech CSE @ Malla Reddy University (CGPA: 8.1+)',
    '> Loc : Hyderabad, Telangana, India',
  ],
  experience: [
    '$ git log --experience --oneline',
    'a91f4c2 (HEAD -> main) Group Lead & Backend Architect @ Qveto Technologies',
    '7d3e810 Java Full-Stack & Groq AI Intern @ Infosys Springboard 7.0',
    '3b8c19e AI-ML Virtual Intern (Grade O) @ AICTE EduSkills x Google',
    '1f04a21 NPTEL Elite + Silver (Top 5%) @ IIT Kharagpur',
  ],
  deploy: [
    '$ status --deployments',
    '✔ CodeSense        -> https://codesense-lake.vercel.app [ONLINE]',
    '✔ Risk Intelligence -> https://due-deligence-platform.vercel.app [ONLINE]',
    '✔ Smart ATS (SR&ATS)-> 6-Stage Kanban + MySQL RBAC [READY]',
    '✔ Certificates Vault-> 7 verified credentials mounted at /certificates/',
  ],
};

export default function Hero({ onOpenResume }) {
  const [activeTab, setActiveTab] = useState('github');
  const [selectedLayer, setSelectedLayer] = useState('ai');
  const [terminalCmd, setTerminalCmd] = useState('whoami');

  const [ghData, setGhData] = useState({
    publicRepos: 10,
    avatarUrl: 'https://avatars.githubusercontent.com/u/176113253?v=4',
    recentRepos: [
      {
        name: 'smart-recruitment-ats',
        language: 'JavaScript',
        updated: 'Nov 2026',
        url: 'https://github.com/NalamothuLokesh/smart-recruitment-ats',
      },
      {
        name: 'Codesense',
        language: 'TypeScript',
        updated: 'Oct 2026',
        url: 'https://github.com/NalamothuLokesh/Codesense',
      },
      {
        name: 'UrbanSpot',
        language: 'JavaScript',
        updated: 'Jun 2026',
        url: 'https://github.com/NalamothuLokesh/UrbanSpot',
      },
      {
        name: 'SupportBridge',
        language: 'Python',
        updated: 'Feb 2026',
        url: 'https://github.com/NalamothuLokesh/SupportBridge',
      },
    ],
    liveFetched: false,
  });

  useEffect(() => {
    let cancelled = false;
    async function fetchGitHubTelemetry() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}`),
          fetch(
            `https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=6&sort=updated`
          ),
        ]);
        if (!userRes.ok || !reposRes.ok) return;
        const userJson = await userRes.json();
        const reposJson = await reposRes.json();
        if (cancelled) return;

        setGhData({
          publicRepos: userJson.public_repos ?? 10,
          avatarUrl: userJson.avatar_url || ghData.avatarUrl,
          recentRepos: Array.isArray(reposJson)
            ? reposJson.slice(0, 4).map((r) => ({
                name: r.name,
                language: r.language || 'Code',
                updated: new Date(r.updated_at).toLocaleDateString('en-US', {
                  month: 'short',
                  year: 'numeric',
                }),
                url: r.html_url,
              }))
            : ghData.recentRepos,
          liveFetched: true,
        });
      } catch {
        // Silent fallback to pre-populated verified snapshot
      }
    }
    fetchGitHubTelemetry();
    return () => {
      cancelled = true;
    };
  }, []);

  const currentLayer = ARCH_LAYERS.find((l) => l.id === selectedLayer) || ARCH_LAYERS[0];

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden"
    >
      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-cyan-500/15 dark:bg-cyan-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 right-10 h-80 w-80 rounded-full bg-emerald-500/15 dark:bg-emerald-500/10 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Asymmetric Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{PROFILE.availability}</span>
              <span className="hidden sm:inline text-emerald-500/60">·</span>
              <span className="hidden sm:inline font-mono text-[11px] opacity-85">
                B.Tech CSE · 8.1+ CGPA
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.08] text-slate-900 dark:text-white">
                Lokesh Chowdary{' '}
                <span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 bg-clip-text text-transparent">
                  Nalamothu
                </span>
              </h1>
              <TypewriterRole phrases={ROLE_PHRASES} />
              <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed">
                {PROFILE.tagline}
              </p>
            </div>

            {/* CTAs + Social Links */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 shadow-lg shadow-cyan-500/20 hover:brightness-110 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 text-slate-800 dark:text-slate-100 hover:border-cyan-500/60 hover:text-cyan-600 dark:hover:text-cyan-300 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <FileText className="w-4 h-4 text-cyan-500" />
                <span>View Resume</span>
              </button>

              <div className="flex items-center gap-2 ml-0 sm:ml-2">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="h-11 w-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-500 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="h-11 w-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-500 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email Lokesh"
                  className="h-11 w-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:border-emerald-500/50 hover:text-emerald-500 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Bento Hero Metric Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {PROFILE.heroMetrics.map((metric) => (
                <div
                  key={metric.id}
                  className="rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/75 dark:bg-slate-900/60 backdrop-blur-md p-3.5 hover:border-cyan-500/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                      {metric.value}
                    </span>
                    {metric.id === 'location' ? (
                      <MapPin className="w-4 h-4 text-sky-500 shrink-0" />
                    ) : metric.id === 'hackathons' ? (
                      <Sparkles className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <GitBranch className="w-4 h-4 text-cyan-500 shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-snug">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Interactive System Architecture / Live GitHub Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white/85 dark:bg-[#0B1120]/90 backdrop-blur-xl shadow-2xl shadow-slate-900/10 dark:shadow-cyan-950/30 overflow-hidden">
              {/* Window Top Chrome */}
              <div className="px-4 py-3 border-b border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between gap-2 bg-slate-50/80 dark:bg-slate-900/70">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                  <span className="ml-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    system.telemetry
                  </span>
                </div>

                <div className="flex items-center rounded-lg bg-slate-200/70 dark:bg-slate-800 p-0.5 text-[11px] font-medium">
                  {[
                    { id: 'github', label: 'GitHub' },
                    { id: 'arch', label: 'Stack' },
                    { id: 'terminal', label: 'CLI' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-2.5 py-1 rounded-md transition-all ${
                        activeTab === tab.id
                          ? 'bg-white dark:bg-slate-950 text-cyan-600 dark:text-cyan-300 shadow-sm'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 min-h-[360px] flex flex-col justify-between bg-dot-matrix">
                {activeTab === 'github' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-950/75 p-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={ghData.avatarUrl}
                          alt="Lokesh GitHub Avatar"
                          className="h-11 w-11 rounded-xl border border-cyan-500/40 object-cover"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-display font-bold text-sm text-slate-900 dark:text-white">
                              @{PROFILE.githubUsername}
                            </span>
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-mono bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                              {ghData.liveFetched ? 'LIVE' : 'SYNCED'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {ghData.publicRepos} Public Repositories · Java & MERN
                          </p>
                        </div>
                      </div>
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-mono text-cyan-600 dark:text-cyan-400 hover:underline flex items-center gap-1"
                      >
                        <span>Profile</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 px-1">
                        <span>Active Repositories</span>
                        <span>Primary Lang</span>
                      </div>
                      {ghData.recentRepos.map((repo) => (
                        <a
                          key={repo.name}
                          href={repo.url}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 dark:border-slate-800/90 bg-white/90 dark:bg-slate-950/70 px-3.5 py-2.5 hover:border-cyan-500/50 transition-all group"
                        >
                          <div className="min-w-0">
                            <p className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-100 truncate group-hover:text-cyan-500 transition-colors">
                              {repo.name}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              Updated {repo.updated}
                            </p>
                          </div>
                          <span className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20 shrink-0">
                            {repo.language}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'arch' && (
                  <div className="space-y-3">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Click a layer to inspect production blueprint
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      {ARCH_LAYERS.map((layer) => {
                        const Icon = layer.icon;
                        const active = layer.id === selectedLayer;
                        return (
                          <button
                            key={layer.id}
                            type="button"
                            onClick={() => setSelectedLayer(layer.id)}
                            className={`text-left rounded-xl p-3 border transition-all ${
                              active
                                ? 'border-cyan-500/60 bg-cyan-500/10 shadow-sm'
                                : 'border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-950/70 hover:border-slate-300 dark:hover:border-slate-700'
                            }`}
                          >
                            <Icon className="w-4 h-4 text-cyan-500 mb-1.5" />
                            <div className="font-display font-semibold text-xs text-slate-900 dark:text-white">
                              {layer.title}
                            </div>
                            <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                              {layer.stack}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="rounded-xl border border-cyan-500/30 bg-white/95 dark:bg-slate-950/85 p-3.5">
                      <div className="flex items-center justify-between">
                        <span className="font-display font-semibold text-xs text-cyan-600 dark:text-cyan-300">
                          {currentLayer.title}
                        </span>
                        <span className="font-mono text-[10px] text-emerald-500">
                          PRODUCTION SPEC
                        </span>
                      </div>
                      <p className="font-mono text-[11px] text-slate-700 dark:text-slate-200 mt-1">
                        {currentLayer.stack}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                        {currentLayer.detail}
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'terminal' && (
                  <div className="flex flex-col justify-between h-full gap-3">
                    <div className="rounded-2xl border border-slate-800 bg-[#050811] text-slate-200 p-4 font-mono text-xs space-y-1.5 min-h-[245px]">
                      <div className="flex items-center gap-2 text-emerald-400 pb-2 border-b border-slate-800/80 mb-2">
                        <TerminalIcon className="w-3.5 h-3.5" />
                        <span>lokesh@hyderabad:~/portfolio</span>
                      </div>
                      {TERMINAL_PRESETS[terminalCmd].map((line, i) => (
                        <p
                          key={i}
                          className={`leading-relaxed break-words ${
                            i === 0
                              ? 'text-cyan-400 font-semibold'
                              : line.startsWith('✔')
                              ? 'text-emerald-300'
                              : 'text-slate-300'
                          }`}
                        >
                          {line}
                        </p>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {Object.keys(TERMINAL_PRESETS).map((cmd) => (
                        <button
                          key={cmd}
                          type="button"
                          onClick={() => setTerminalCmd(cmd)}
                          className={`px-3 py-1.5 rounded-lg font-mono text-[11px] border transition-colors ${
                            terminalCmd === cmd
                              ? 'border-cyan-500/60 bg-cyan-500/15 text-cyan-600 dark:text-cyan-300'
                              : 'border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          ${cmd}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Bottom telemetry bar */}
                <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  <span>MERN · Spring Boot · AI Agents</span>
                  <span className="text-emerald-600 dark:text-emerald-400">
                    {CERTIFICATES.length} Verified Certs Loaded
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

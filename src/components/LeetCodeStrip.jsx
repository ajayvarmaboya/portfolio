import React from 'react';
import { Code2, Trophy, ExternalLink, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function LeetCodeStrip() {
  const { personal, education } = portfolioData;

  return (
    <section className="max-w-5xl mx-auto px-6 py-12 space-y-4">
      {/* Repository-hosted GitHub statistics */}
      <section id="activity" className="card-border rounded-xl p-6 sm:p-8" aria-labelledby="github-activity-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-neutral-500">Development Activity</span>
            <h2 id="github-activity-heading" className="text-xl font-semibold text-neutral-100 mt-1">
              GitHub &amp; Problem-Solving Activity
            </h2>
            <p className="text-xs text-neutral-400 mt-1">
              Public contribution statistics and repository languages, refreshed daily by GitHub Actions.
            </p>
          </div>
          <a href={personal.github} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-300 hover:text-white">
            View GitHub <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="min-w-0 flex items-center justify-center rounded-lg border border-neutral-800 bg-[#141321] p-3">
            <img src={`${import.meta.env.BASE_URL}github-stats/stats.svg`}
              alt="Ajay's public GitHub statistics: stars, commits, pull requests, issues and contributions"
              className="block w-full max-w-[467px] h-auto" loading="lazy" />
          </div>
          <div className="min-w-0 flex items-center justify-center rounded-lg border border-neutral-800 bg-[#141321] p-3">
            <img src={`${import.meta.env.BASE_URL}github-stats/top-langs.svg`}
              alt="Ajay's most-used programming languages in public repositories"
              className="block w-full max-w-[350px] h-auto" loading="lazy" />
          </div>
        </div>
        <p className="text-[11px] text-neutral-500 mt-3">
          Public GitHub data only. Language distribution reflects repository code, not proficiency.
        </p>
      </section>

      {/* DSA & LeetCode Box */}
      <div className="card-border rounded-xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 font-mono font-bold text-lg shrink-0">
            <Code2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-neutral-100">
              Data Structures & Algorithmic Problem Solving
            </h3>
            <p className="text-xs text-neutral-400 mt-0.5">
              Consistent coding practice in Java & Python. Solutions cataloged in public repository.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={personal.neetcodeSubmissions}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-300 hover:text-white transition-colors"
          >
            NeetCode Repo ↗
          </a>
          <a
            href={personal.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg bg-white text-neutral-950 text-xs font-mono font-semibold hover:bg-neutral-200 transition-colors shadow-md"
          >
            LeetCode Profile ↗
          </a>
        </div>
      </div>

      {/* Education & Credential Card */}
      <div className="card-border rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-neutral-900/30">
        <div className="flex items-center gap-3.5">
          <div className="w-9 h-9 rounded-lg bg-neutral-800/80 border border-neutral-700/60 flex items-center justify-center text-neutral-300 shrink-0">
            <GraduationCap className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-mono text-neutral-400">
              {education.degree} • <span className="text-emerald-400">{education.cgpa} CGPA</span>
            </div>
            <div className="text-sm font-medium text-neutral-200">
              {education.college}, {education.location} ({education.year})
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-amber-400/90 bg-amber-950/40 border border-amber-800/40 px-3 py-1.5 rounded-lg">
          <Trophy className="w-3.5 h-3.5 text-amber-400" />
          <span>{education.honors}</span>
        </div>
      </div>
    </section>
  );
}

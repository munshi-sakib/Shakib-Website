import React from 'react';
import { ArrowUpRight, BarChart3, Code2, Database, GraduationCap, Layers, TrendingUp } from 'lucide-react';

export default function About({ setModal, scrollToSection, handleTiltMove, handleTiltLeave }) {
  // ================= ABOUT ME SECTION =================
  return (
    <section id="about" className="section-glow relative py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-3 flex items-center gap-3 pt-3">
            <span className="w-5 h-px bg-[#F26B1D]" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/75 whitespace-nowrap">
              About Me
            </span>
          </div>

          <div className="lg:col-span-9">
            <p className="font-condensed text-3xl sm:text-5xl lg:text-[3.4rem] leading-[1.1] tracking-[-0.015em] text-[#9e938c] font-medium max-w-4xl">
              Hey there, I'm <span className="text-white font-semibold">Shakib Munshi</span> — a{' '}
              <span className="text-[#F26B1D] font-semibold">data analyst &amp; BI developer</span>. I bridge the gap between complex raw data and{' '}
              <span className="text-white">strategic business decisions</span>. I don't just build reports; I engineer{' '}
              <span className="text-white">actionable dashboards</span> and analytical frameworks designed to scale operations and unlock revenue potential.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => setModal('hire')}
                className="btn-ember inline-flex items-center gap-2.5 pl-5 pr-1.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-white"
              >
                <span>Hire Me</span>
                <span className="w-7 h-7 rounded-full bg-white text-[#E05A1E] flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
                </span>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('Projects')}
                className="btn-ghost inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium text-white"
              >
                <span>View My Works</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-white/75" />
              </button>
            </div>
          </div>
        </div>

        {/* Tech Stack Logo Strip — Modern Scrolling Marquee */}
        <div className="mt-20 sm:mt-24 pt-10 border-t border-white/[0.06]">
          <div className="tools-marquee-mask overflow-hidden select-none">
            <div className="tools-marquee-track flex items-center gap-4 sm:gap-5 pr-4 sm:pr-5">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center gap-4 sm:gap-5 shrink-0" aria-hidden={dup === 1}>
                  <div className="group flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-[#E05A1E]/55 text-[#b3a8a0] hover:text-white backdrop-blur-md transition-all duration-300">
                    <BarChart3 className="w-4 h-4 text-[#E05A1E]/80 group-hover:text-[#E05A1E] transition-colors" />
                    <span className="font-medium text-sm tracking-tight whitespace-nowrap">Power BI</span>
                  </div>
                  <div className="group flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-[#E05A1E]/55 text-[#b3a8a0] hover:text-white backdrop-blur-md transition-all duration-300">
                    <svg className="w-4 h-4 text-[#E05A1E]/80 group-hover:text-[#E05A1E] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 9l6 6M15 9l-6 6"/></svg>
                    <span className="font-medium text-sm tracking-tight whitespace-nowrap">Excel</span>
                  </div>
                  <div className="group flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-[#E05A1E]/55 text-[#b3a8a0] hover:text-white backdrop-blur-md transition-all duration-300">
                    <Database className="w-4 h-4 text-[#E05A1E]/80 group-hover:text-[#E05A1E] transition-colors" />
                    <span className="font-medium text-sm tracking-wide whitespace-nowrap">SQL</span>
                  </div>
                  <div className="group flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-[#E05A1E]/55 text-[#b3a8a0] hover:text-white backdrop-blur-md transition-all duration-300">
                    <svg className="w-4 h-4 text-[#E05A1E]/80 group-hover:text-[#E05A1E] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3c-3.5 0-3.5 1.5-3.5 3.5V9h7V8H11"/><path d="M12 21c3.5 0 3.5-1.5 3.5-3.5V15h-7v1H13"/><rect x="4" y="8" width="16" height="8" rx="4"/></svg>
                    <span className="font-medium text-sm tracking-tight whitespace-nowrap">Python</span>
                  </div>
                  <div className="group flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-[#E05A1E]/55 text-[#b3a8a0] hover:text-white backdrop-blur-md transition-all duration-300">
                    <svg className="w-4 h-4 text-[#E05A1E]/80 group-hover:text-[#E05A1E] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"><path d="M12 2v20M2 12h20M7 5v4M5 7h4M17 5v4M15 7h4M7 15v4M5 17h4M17 15v4M15 17h4"/></svg>
                    <span className="font-medium text-sm tracking-tight whitespace-nowrap">Tableau</span>
                  </div>
                  <div className="group flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-[#E05A1E]/55 text-[#b3a8a0] hover:text-white backdrop-blur-md transition-all duration-300">
                    <TrendingUp className="w-4 h-4 text-[#E05A1E]/80 group-hover:text-[#E05A1E] transition-colors" />
                    <span className="font-medium text-sm tracking-tight whitespace-nowrap">Google Analytics</span>
                  </div>
                  <div className="group flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-[#E05A1E]/55 text-[#b3a8a0] hover:text-white backdrop-blur-md transition-all duration-300">
                    <svg className="w-4 h-4 text-[#E05A1E]/80 group-hover:text-[#E05A1E] transition-colors" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.48 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.48A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"/></svg>
                    <span className="font-medium text-sm tracking-tight whitespace-nowrap">GitHub</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Structured Tech Stack / Skills Matrix for Recruiters */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* BI & Visualization */}
            <div className="rounded-2xl bg-[#140d09]/90 border border-white/10 hover:border-[#E05A1E]/45 transition-all duration-300 p-5 group">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-8 h-8 rounded-lg bg-[#E05A1E]/15 border border-[#E05A1E]/35 text-[#E05A1E] flex items-center justify-center">
                  <BarChart3 className="w-4 h-4" />
                </span>
                <h3 className="font-condensed text-lg font-semibold text-white tracking-wide">
                  BI &amp; Visualization
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Power BI', 'DAX', 'Power Query', 'Excel'].map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[11px] text-white/85 group-hover:border-[#E05A1E]/25 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Database & Querying */}
            <div className="rounded-2xl bg-[#140d09]/90 border border-white/10 hover:border-[#E05A1E]/45 transition-all duration-300 p-5 group">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-8 h-8 rounded-lg bg-[#E05A1E]/15 border border-[#E05A1E]/35 text-[#E05A1E] flex items-center justify-center">
                  <Database className="w-4 h-4" />
                </span>
                <h3 className="font-condensed text-lg font-semibold text-white tracking-wide">
                  Database &amp; Querying
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {['SQL', 'MySQL'].map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[11px] text-white/85 group-hover:border-[#E05A1E]/25 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Programming */}
            <div className="rounded-2xl bg-[#140d09]/90 border border-white/10 hover:border-[#E05A1E]/45 transition-all duration-300 p-5 group">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-8 h-8 rounded-lg bg-[#E05A1E]/15 border border-[#E05A1E]/35 text-[#E05A1E] flex items-center justify-center">
                  <Code2 className="w-4 h-4" />
                </span>
                <h3 className="font-condensed text-lg font-semibold text-white tracking-wide">
                  Programming
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Python', 'Pandas', 'NumPy'].map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[11px] text-white/85 group-hover:border-[#E05A1E]/25 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Concepts */}
            <div className="rounded-2xl bg-[#140d09]/90 border border-white/10 hover:border-[#E05A1E]/45 transition-all duration-300 p-5 group">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-8 h-8 rounded-lg bg-[#E05A1E]/15 border border-[#E05A1E]/35 text-[#E05A1E] flex items-center justify-center">
                  <Layers className="w-4 h-4" />
                </span>
                <h3 className="font-condensed text-lg font-semibold text-white tracking-wide">
                  Concepts
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Data Cleaning', 'Exploratory Data Analysis (EDA)', 'KPI Tracking'].map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[11px] text-white/85 group-hover:border-[#E05A1E]/25 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Education Card */}
          <div className="mt-6 rounded-2xl bg-gradient-to-r from-[#1c110b] via-[#140d09] to-[#110a07] border border-white/10 hover:border-[#E05A1E]/45 transition-all duration-300 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-4">
              <span className="w-11 h-11 rounded-xl bg-[#E05A1E]/15 border border-[#E05A1E]/40 text-[#E05A1E] flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </span>
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-widest text-[#E05A1E] mb-0.5">
                  Education
                </p>
                <h3 className="font-condensed text-2xl sm:text-[1.65rem] text-white leading-tight">
                  American International University-Bangladesh (AIUB)
                </h3>
                <p className="text-xs sm:text-sm text-[#A3A3A3] mt-0.5">
                  Major in Business Analytics
                </p>
              </div>
            </div>

            <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-1 shrink-0 pl-15 sm:pl-0">
              <span className="px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/15 text-xs font-semibold text-white">
                2024 – 2028
              </span>
              <span className="text-[10.5px] text-[#A3A3A3]">
                Expected Graduation
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

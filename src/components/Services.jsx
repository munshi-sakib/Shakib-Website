import React from 'react';
import { ArrowUpRight, BarChart3, CheckCircle2, Database, TrendingUp } from 'lucide-react';

export default function Services({ setModal, handleTiltMove, handleTiltLeave }) {
  // ================= SERVICES SECTION =================
  return (
    <section id="services" className="relative py-20 sm:py-28 border-t border-white/[0.06] section-glow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-medium text-[#A3A3A3] flex items-center gap-2 mb-2.5">
              <span className="w-4 h-px bg-[#E05A1E]" />
              <span>What I Deliver</span>
            </p>
            <h2 className="font-condensed text-4xl sm:text-5xl lg:text-6xl text-white leading-[0.98] tracking-tight">
              Services Built For Growth
            </h2>
          </div>
          <p className="text-sm text-[#A3A3A3] max-w-md leading-relaxed">
            Modern analytics engagements crafted to transform messy spreadsheets into fast, executive-ready decision systems.
          </p>
        </div>

        {/* Modern Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Featured Large Card (01) */}
          <div onMouseMove={handleTiltMove} onMouseLeave={handleTiltLeave} className="tilt-3d lg:col-span-7 relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#211109] via-[#140d09] to-[#0d0806] border border-white/10 hover:border-[#E05A1E]/45 p-7 sm:p-9 flex flex-col justify-between group">
            <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#E05A1E]/20 blur-3xl group-hover:bg-[#E05A1E]/28 transition-colors" aria-hidden="true" />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="inline-flex items-center gap-2.5">
                  <span className="w-10 h-10 rounded-xl bg-[#E05A1E]/18 border border-[#E05A1E]/40 text-[#E05A1E] flex items-center justify-center">
                    <BarChart3 className="w-5 h-5" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#E05A1E]">
                    01 · Core Service
                  </span>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[10.5px] font-medium text-white/80">
                  Most Requested
                </span>
              </div>

              <h3 className="font-condensed text-3xl sm:text-4xl text-white mb-3 leading-tight">
                Interactive BI Dashboards &amp; Executive Reporting
              </h3>
              <p className="text-sm text-[#A3A3A3] leading-relaxed max-w-xl mb-6">
                From raw exports to crisp, automated command centers in Power BI and Tableau—built for speed, clarity, and confident weekly leadership decisions.
              </p>

              {/* Feature Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
                {[
                  'Custom DAX & KPI Scorecards',
                  'Automated Data Refresh Flows',
                  'Mobile-Ready Executive Layouts',
                  'Drill-Down Regional Analytics',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs sm:text-sm text-white/90">
                    <CheckCircle2 className="w-4 h-4 text-[#E05A1E] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Mini Preview + CTA */}
            <div className="relative z-10 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-end gap-1.5 h-8" aria-hidden="true">
                <span className="w-2 h-3 rounded-sm bg-white/20" />
                <span className="w-2 h-5 rounded-sm bg-[#E05A1E]/60" />
                <span className="w-2 h-4 rounded-sm bg-white/25" />
                <span className="w-2 h-7 rounded-sm bg-[#E05A1E]" />
                <span className="w-2 h-6 rounded-sm bg-amber-400/80" />
                <span className="w-2 h-8 rounded-sm bg-[#ff7a3d]" />
                <span className="ml-2 text-xs font-medium text-[#A3A3A3]">Power BI · Tableau · DAX</span>
              </div>

              <button
                type="button"
                onClick={() => setModal('hire')}
                className="btn-ember inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-white"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Stacked Cards (02 & 03) */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Card 02 */}
            <div className="flex-1 rounded-3xl bg-[#140d09]/90 border border-white/10 hover:border-[#E05A1E]/45 transition-all duration-300 p-7 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-10 h-10 rounded-xl bg-white/[0.06] group-hover:bg-[#E05A1E]/18 border border-white/10 group-hover:border-[#E05A1E]/40 text-white group-hover:text-[#E05A1E] flex items-center justify-center transition-colors">
                    <Database className="w-5 h-5" />
                  </span>
                  <span className="font-condensed text-2xl font-bold text-white/20 group-hover:text-[#E05A1E]/60 transition-colors">02</span>
                </div>
                <h3 className="font-condensed text-2xl sm:text-[1.75rem] text-white mb-2">
                  SQL &amp; Data Modeling
                </h3>
                <p className="text-sm text-[#A3A3A3] leading-relaxed mb-5">
                  Clean relational star schemas, reusable SQL transformations, and query optimization that slash dashboard load times.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Star Schema', 'ETL Pipelines', 'Query Tuning'].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[11px] text-white/80">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Card 03 */}
            <div className="flex-1 rounded-3xl bg-[#140d09]/90 border border-white/10 hover:border-[#E05A1E]/45 transition-all duration-300 p-7 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-10 h-10 rounded-xl bg-white/[0.06] group-hover:bg-[#E05A1E]/18 border border-white/10 group-hover:border-[#E05A1E]/40 text-white group-hover:text-[#E05A1E] flex items-center justify-center transition-colors">
                    <TrendingUp className="w-5 h-5" />
                  </span>
                  <span className="font-condensed text-2xl font-bold text-white/20 group-hover:text-[#E05A1E]/60 transition-colors">03</span>
                </div>
                <h3 className="font-condensed text-2xl sm:text-[1.75rem] text-white mb-2">
                  Predictive Analytics &amp; Forecasting
                </h3>
                <p className="text-sm text-[#A3A3A3] leading-relaxed mb-5">
                  Python-powered revenue forecasts, customer cohort retention models, and demand insights built for action.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Python', 'Forecasting', 'Cohort Analysis'].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[11px] text-white/80">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Process Strip */}
          <div className="lg:col-span-12 rounded-3xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 flex-1">
              {[
                { step: '01', label: 'Audit & Define KPIs', desc: 'Align metrics with real goals' },
                { step: '02', label: 'Model & Build', desc: 'Clean pipelines & visual polish' },
                { step: '03', label: 'Deliver & Handover', desc: 'Ready-to-use live dashboards' },
              ].map((s) => (
                <div key={s.step} className="flex items-start gap-3">
                  <span className="text-xs font-mono font-semibold text-[#E05A1E] mt-0.5">{s.step}</span>
                  <div>
                    <p className="text-sm font-semibold text-white">{s.label}</p>
                    <p className="text-xs text-[#A3A3A3]">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setModal('hire')}
              className="btn-ghost inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white shrink-0 hover:border-[#E05A1E]"
            >
              <span>Hire Me</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#E05A1E]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../assets/data';

export default function Projects({
  handleCardMouseMove,
  handleCardMouseEnter,
  handleCardMouseLeave,
  handleTiltMove,
  handleTiltLeave,
}) {
  // ================= SELECTED WORK / PROJECTS =================
  return (
    <section id="projects" className="relative py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14 items-start">
          {/* LEFT COLUMN */}
          <div className="space-y-14 sm:space-y-16">
            {[PROJECTS.blinkit, PROJECTS.executive].map((p) => (
              <a
                key={p.key}
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                data-project-card="true"
                onMouseEnter={handleCardMouseEnter}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                className="block cursor-none group transition-transform duration-300 hover:-translate-y-1"
              >
                <div onMouseMove={handleTiltMove} onMouseLeave={handleTiltLeave} className="tilt-3d relative rounded-2xl overflow-hidden aspect-[4/3] mb-5 bg-[#140d09] border border-white/[0.07] group-hover:border-[#E05A1E]/60 group-hover:shadow-[0_28px_54px_-12px_rgba(224,90,30,0.34)]">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />

                </div>
                <h3 className="font-condensed text-2xl sm:text-[1.75rem] text-white group-hover:text-[#E05A1E] transition-colors flex items-center gap-2">
                  <span>{p.title}</span>
                  <ArrowUpRight className="w-5 h-5 text-[#E05A1E] opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 shrink-0" />
                </h3>
                <p className="text-sm text-[#A3A3A3] mt-1 mb-3.5">{p.shortDesc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] text-white/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            ))}

            <div className="pt-4 flex flex-wrap items-end justify-between gap-6">
              <h3 className="font-condensed text-3xl sm:text-4xl leading-[1.08] text-white max-w-xs">
                I strive to pay attention to the smallest details.
              </h3>
              <button
                type="button"
                onClick={() => setModal('allworks')}
                className="btn-ember inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white shrink-0"
              >
                <span>See All Works</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-14 sm:space-y-16 lg:pt-2">
            <div className="pb-2">
              <p className="text-xs font-medium text-[#A3A3A3] flex items-center gap-2 mb-2">
                <span className="w-4 h-px bg-[#E05A1E]" />
                <span>Some Recent Projects</span>
              </p>
              <h2 className="font-condensed text-4xl sm:text-5xl text-white leading-[1.04] tracking-tight">
                Selected Work That Delivers Results
              </h2>
            </div>

            {[PROJECTS.walmart, PROJECTS.retention].map((p) => (
              <a
                key={p.key}
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                data-project-card="true"
                onMouseEnter={handleCardMouseEnter}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                className="block cursor-none group transition-transform duration-300 hover:-translate-y-1"
              >
                <div onMouseMove={handleTiltMove} onMouseLeave={handleTiltLeave} className="tilt-3d relative rounded-2xl overflow-hidden aspect-[4/3] mb-5 bg-[#140d09] border border-white/[0.07] group-hover:border-[#E05A1E]/60 group-hover:shadow-[0_28px_54px_-12px_rgba(224,90,30,0.34)]">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />

                </div>
                <h3 className="font-condensed text-2xl sm:text-[1.75rem] text-white group-hover:text-[#E05A1E] transition-colors flex items-center gap-2">
                  <span>{p.title}</span>
                  <ArrowUpRight className="w-5 h-5 text-[#E05A1E] opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 shrink-0" />
                </h3>
                <p className="text-sm text-[#A3A3A3] mt-1 mb-3.5">{p.shortDesc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] text-white/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { ArrowUpRight, Award, CheckCircle2 } from 'lucide-react';
import { CERTIFICATION_CARDS } from '../assets/data';

export default function Certifications({ setModal, handleTiltMove, handleTiltLeave }) {
  // ================= CERTIFICATIONS SECTION =================
  return (
    <section id="certifications" className="relative py-16 sm:py-24 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14 items-start">
          {/* LEFT COLUMN */}
          <div className="space-y-14 sm:space-y-16">
            {[CERTIFICATION_CARDS[0], CERTIFICATION_CARDS[2]].map((cert) => (
              <article
                key={cert.key}
                onClick={() => setModal('resume')}
                className="cursor-pointer group transition-transform duration-300 hover:-translate-y-1"
              >
                <div onMouseMove={handleTiltMove} onMouseLeave={handleTiltLeave} className={`tilt-3d rounded-2xl overflow-hidden aspect-[4/3] mb-5 bg-gradient-to-br ${cert.surface} border border-white/[0.07] group-hover:border-[#E05A1E]/45 group-hover:shadow-[0_28px_54px_-12px_rgba(224,90,30,0.30)] p-5 sm:p-7 flex flex-col justify-between relative`}>
                  <div className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#E05A1E]/18 blur-2xl" aria-hidden="true" />
                  <div className="relative z-10 w-full h-full rounded-xl bg-[#f7f2ec] text-[#140e0a] p-5 sm:p-6 flex flex-col justify-between shadow-[0_20px_40px_rgba(0,0,0,0.45)] border border-[#E05A1E]/25 transition-transform duration-500 group-hover:scale-[1.03]">
                    <div className="flex items-start justify-between gap-3 border-b border-[#140e0a]/10 pb-3">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E05A1E]">
                          Certificate of Completion
                        </p>
                        <p className="text-[11px] font-semibold text-[#140e0a]/65 mt-0.5">
                          Issued by {cert.issuer}
                        </p>
                      </div>
                      <div className="w-9 h-9 rounded-full bg-[#E05A1E]/15 border border-[#E05A1E]/40 text-[#E05A1E] flex items-center justify-center shrink-0">
                        <Award className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="my-auto py-3">
                      <p className="text-[10px] uppercase tracking-wider text-[#140e0a]/55 mb-1">
                        Proudly Awarded To
                      </p>
                      <p className="font-condensed text-2xl sm:text-3xl font-bold tracking-wide text-[#140e0a] leading-none mb-2">
                        SHAKIB MUNSHI
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-[#E05A1E] leading-snug">
                        {cert.title}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-[#140e0a]/10">
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {cert.badge}
                      </span>
                      <span className="text-[10px] font-mono text-[#140e0a]/50">{cert.code}</span>
                    </div>
                  </div>
                </div>
                <h3 className="font-condensed text-2xl sm:text-[1.75rem] text-white group-hover:text-[#E05A1E] transition-colors">
                  {cert.title}
                </h3>
                <p className="text-sm text-[#A3A3A3] mt-1 mb-3.5">{cert.shortDesc}</p>
                <div className="flex flex-wrap gap-2">
                  {cert.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] text-white/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}

            <div className="pt-4 flex flex-wrap items-end justify-between gap-6">
              <h3 className="font-condensed text-3xl sm:text-4xl leading-[1.08] text-white max-w-xs">
                Continuous learning keeps every insight sharp.
              </h3>
              <button
                type="button"
                onClick={() => setModal('resume')}
                className="btn-ember inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white shrink-0"
              >
                <span>View Resume</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-14 sm:space-y-16 lg:pt-2">
            <div className="pb-2">
              <p className="text-xs font-medium text-[#A3A3A3] flex items-center gap-2 mb-2">
                <span className="w-4 h-px bg-[#E05A1E]" />
                <span>Verified Credentials</span>
              </p>
              <h2 className="font-condensed text-4xl sm:text-5xl text-white leading-[1.04] tracking-tight">
                Certifications That Back Every Insight
              </h2>
            </div>

            {[CERTIFICATION_CARDS[1], CERTIFICATION_CARDS[3]].map((cert) => (
              <article
                key={cert.key}
                onClick={() => setModal('resume')}
                className="cursor-pointer group transition-transform duration-300 hover:-translate-y-1"
              >
                <div onMouseMove={handleTiltMove} onMouseLeave={handleTiltLeave} className={`tilt-3d rounded-2xl overflow-hidden aspect-[4/3] mb-5 bg-gradient-to-br ${cert.surface} border border-white/[0.07] group-hover:border-[#E05A1E]/45 group-hover:shadow-[0_28px_54px_-12px_rgba(224,90,30,0.30)] p-5 sm:p-7 flex flex-col justify-between relative`}>
                  <div className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#E05A1E]/18 blur-2xl" aria-hidden="true" />
                  <div className="relative z-10 w-full h-full rounded-xl bg-[#f7f2ec] text-[#140e0a] p-5 sm:p-6 flex flex-col justify-between shadow-[0_20px_40px_rgba(0,0,0,0.45)] border border-[#E05A1E]/25 transition-transform duration-500 group-hover:scale-[1.03]">
                    <div className="flex items-start justify-between gap-3 border-b border-[#140e0a]/10 pb-3">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E05A1E]">
                          Certificate of Completion
                        </p>
                        <p className="text-[11px] font-semibold text-[#140e0a]/65 mt-0.5">
                          Issued by {cert.issuer}
                        </p>
                      </div>
                      <div className="w-9 h-9 rounded-full bg-[#E05A1E]/15 border border-[#E05A1E]/40 text-[#E05A1E] flex items-center justify-center shrink-0">
                        <Award className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="my-auto py-3">
                      <p className="text-[10px] uppercase tracking-wider text-[#140e0a]/55 mb-1">
                        Proudly Awarded To
                      </p>
                      <p className="font-condensed text-2xl sm:text-3xl font-bold tracking-wide text-[#140e0a] leading-none mb-2">
                        SHAKIB MUNSHI
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-[#E05A1E] leading-snug">
                        {cert.title}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-[#140e0a]/10">
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {cert.badge}
                      </span>
                      <span className="text-[10px] font-mono text-[#140e0a]/50">{cert.code}</span>
                    </div>
                  </div>
                </div>
                <h3 className="font-condensed text-2xl sm:text-[1.75rem] text-white group-hover:text-[#E05A1E] transition-colors">
                  {cert.title}
                </h3>
                <p className="text-sm text-[#A3A3A3] mt-1 mb-3.5">{cert.shortDesc}</p>
                <div className="flex flex-wrap gap-2">
                  {cert.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] text-white/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

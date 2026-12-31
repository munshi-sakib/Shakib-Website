import React from 'react';
import { ArrowUpRight, Award, CheckCircle2, Copy, Download, FileText, GraduationCap, Mail, X } from 'lucide-react';
import { CERTIFICATIONS, CONTACT_EMAIL, PROJECTS } from '../assets/data';

export default function Modals({
  activeProject,
  setActiveProject,
  modal,
  setModal,
  hireForm,
  setHireForm,
  handleHireSubmit,
  showToast,
}) {
  return (
    <>
      {/* ================= PROJECT DETAIL MODAL ================= */}
      {activeProject && (
        <div
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl bg-[#160f0b] border border-white/15 overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close modal"
              className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full bg-black/60 border border-white/15 text-white flex items-center justify-center hover:bg-[#E05A1E] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="aspect-[16/9] bg-black overflow-hidden shrink-0">
              <img src={activeProject.image} alt={activeProject.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 overflow-y-auto">
              <div className="flex flex-wrap gap-2 mb-3">
                {activeProject.tags.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-full bg-white/[0.08] border border-white/15 text-[11px] text-white/90">
                    {t}
                  </span>
                ))}
              </div>
              <h3 className="font-condensed text-3xl text-white mb-2">{activeProject.title}</h3>
              <p className="text-sm text-[#A3A3A3] leading-relaxed mb-5">{activeProject.desc}</p>
              <div className="grid grid-cols-3 gap-3 mb-6">
                {activeProject.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl bg-black/40 border border-white/10 p-3 text-center">
                    <p className="font-condensed text-2xl text-[#E05A1E]">{m.value}</p>
                    <p className="text-[10.5px] text-[#A3A3A3] mt-0.5">{m.label}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="btn-ghost px-4 py-2 rounded-full text-xs text-white"
                >
                  Close
                </button>
                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#120b08] hover:bg-[#E05A1E] hover:text-white text-xs font-bold shadow-[0_8px_22px_rgba(255,255,255,0.2)] transition-all"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.48 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.48A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2z" />
                  </svg>
                  <span>View on GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#E05A1E]" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setActiveProject(null);
                    setModal('hire');
                  }}
                  className="btn-ember px-5 py-2 rounded-full text-xs font-semibold text-white"
                >
                  Hire Me For Similar Work
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= HIRE ME MODAL (UPWORK & FIVERR) ================= */}
      {modal === 'hire' && (
        <div
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setModal(null)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl bg-[#160f0b] border border-white/15 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModal(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 border border-white/10 text-white flex items-center justify-center hover:bg-[#E05A1E] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#E05A1E] mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E05A1E]" /> Available for Freelance &amp; Projects
            </span>
            <h3 className="font-condensed text-3xl text-white mb-1">Hire Me</h3>
            <p className="text-xs text-[#A3A3A3] mb-5">
              Choose Upwork or Fiverr to start a project, or send a quick hiring brief below.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
              <a
                href="https://www.upwork.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl bg-[#0e1f0c]/70 hover:bg-[#14a800]/20 border border-[#14a800]/40 hover:border-[#14a800] p-4 flex flex-col justify-between transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="w-9 h-9 rounded-lg bg-[#14a800] text-white font-condensed font-bold text-lg flex items-center justify-center">Up</span>
                  <ArrowUpRight className="w-4 h-4 text-[#14a800]" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-white">Upwork</p>
                  <p className="text-[11px] text-white/65 mt-0.5">Hourly &amp; fixed-price BI contracts</p>
                </div>
              </a>

              <a
                href="https://www.fiverr.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl bg-[#0c2117]/70 hover:bg-[#1dbf73]/20 border border-[#1dbf73]/40 hover:border-[#1dbf73] p-4 flex flex-col justify-between transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="w-9 h-9 rounded-lg bg-[#1dbf73] text-white font-condensed font-bold text-lg flex items-center justify-center">fi</span>
                  <ArrowUpRight className="w-4 h-4 text-[#1dbf73]" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-white">Fiverr</p>
                  <p className="text-[11px] text-white/65 mt-0.5">Dashboard gigs &amp; fast delivery</p>
                </div>
              </a>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <span className="h-px bg-white/10 flex-1" />
              <span className="text-[10px] uppercase tracking-wider text-[#A3A3A3]">Or Direct Message</span>
              <span className="h-px bg-white/10 flex-1" />
            </div>

            <form onSubmit={handleHireSubmit} className="space-y-3">
              <input
                type="text"
                required
                value={hireForm.name}
                onChange={(e) => setHireForm({ ...hireForm, name: e.target.value })}
                placeholder="Your full name"
                className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#E05A1E]"
              />
              <input
                type="email"
                required
                value={hireForm.email}
                onChange={(e) => setHireForm({ ...hireForm, email: e.target.value })}
                placeholder="you@company.com"
                className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#E05A1E]"
              />
              <select
                value={hireForm.service}
                onChange={(e) => setHireForm({ ...hireForm, service: e.target.value })}
                className="w-full rounded-xl bg-[#1f1611] border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#E05A1E]"
              >
                <option>Power BI / Tableau Dashboard</option>
                <option>SQL &amp; Data Modeling</option>
                <option>Python Predictive Analysis</option>
                <option>Custom BI Consultation</option>
              </select>
              <button type="submit" className="btn-ember w-full py-2.5 rounded-xl text-sm font-semibold text-white">
                Send to {CONTACT_EMAIL}
              </button>
              <div className="flex items-center justify-center gap-2 pt-1 text-[11px] text-[#A3A3A3]">
                <span>Direct email: <a href={`mailto:${CONTACT_EMAIL}`} className="text-white hover:text-[#E05A1E] underline">{CONTACT_EMAIL}</a></span>
                <button type="button" onClick={copyEmail} aria-label="Copy email" className="hover:text-white">
                  <Copy className="w-3 h-3" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= RESUME MODAL ================= */}
      {modal === 'resume' && (
        <div
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setModal(null)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl bg-[#160f0b] border border-white/15 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModal(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 border border-white/10 text-white flex items-center justify-center hover:bg-[#E05A1E] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#E05A1E] mb-1">
              <FileText className="w-3.5 h-3.5" /> Resume &amp; Credentials
            </div>
            <h3 className="font-condensed text-3xl text-white mb-4">Shakib Munshi</h3>
            <div className="mb-4 rounded-xl bg-white/[0.04] border border-white/10 p-3.5 flex items-start gap-3">
              <GraduationCap className="w-4 h-4 text-[#E05A1E] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-white">American International University-Bangladesh (AIUB)</p>
                <p className="text-[11px] text-[#A3A3A3]">Major in Business Analytics · 2024 – 2028 (Expected)</p>
              </div>
            </div>

            <p className="text-xs text-[#A3A3A3] mb-3 font-medium uppercase tracking-wider flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#E05A1E]" /> 4 Simplilearn Certifications
            </p>
            <ul className="space-y-2 mb-5">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert}
                  className="flex items-start gap-2 text-xs text-white/90 bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#E05A1E] shrink-0 mt-0.5" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setModal('hire')}
              className="btn-ember w-full py-2.5 rounded-xl text-xs font-semibold text-white"
            >
              Request Full PDF Resume
            </button>
          </div>
        </div>
      )}

      {/* ================= ALL WORKS MODAL ================= */}
      {modal === 'allworks' && (
        <div
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setModal(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl bg-[#160f0b] border border-white/15 p-6 shadow-2xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModal(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 border border-white/10 text-white flex items-center justify-center hover:bg-[#E05A1E] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <p className="text-xs text-[#E05A1E] font-medium mb-1">Full Archive</p>
            <h3 className="font-condensed text-3xl text-white mb-4">Selected Case Studies</h3>
            <div className="space-y-3">
              {Object.values(PROJECTS).map((p) => (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => {
                    setModal(null);
                    setActiveProject(p);
                  }}
                  className="w-full text-left p-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 flex items-center justify-between transition-colors"
                >
                  <div>
                    <p className="font-condensed text-xl text-white">{p.title}</p>
                    <p className="text-xs text-[#A3A3A3]">{p.tags.join(' · ')}</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#E05A1E]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

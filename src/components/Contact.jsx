import React from 'react';
import { ArrowUpRight, Copy, Mail } from 'lucide-react';
import { CONTACT_EMAIL } from '../assets/data';

export default function Contact({
  contactForm,
  setContactForm,
  handleContactSubmit,
  copyEmail,
  setModal,
  scrollToSection,
}) {
  // ================= CONTACT / HIRE ME & FOOTER =================
  return (
    <footer id="contact" className="pt-20 pb-14 border-t border-white/[0.06] section-glow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-14 border-b border-white/10">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#A3A3A3] flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E05A1E]" /> Available for New Projects
            </p>
            <h2 className="font-condensed text-4xl sm:text-6xl text-white leading-[0.98] mb-5">
              Ready to turn raw data into real momentum?
            </h2>
            <p className="text-sm text-[#A3A3A3] max-w-md mb-5">
              Hire me directly on Upwork or Fiverr for dashboard builds, SQL audits, or BI analytics collaborations.
            </p>

            {/* Social Links: LinkedIn, WhatsApp, GitHub with Logos */}
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <a
                href="https://www.linkedin.com/in/shakib-munshi-321513403"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-white hover:border-[#0A66C2]"
              >
                <svg className="w-4 h-4 text-[#0A66C2]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LinkedIn</span>
              </a>

              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-white hover:border-[#25D366]"
              >
                <svg className="w-4 h-4 text-[#25D366]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.22 8.22 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24m4.52 11.66c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.17-.48-.29" />
                </svg>
                <span>WhatsApp</span>
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-white hover:border-white/55"
              >
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.48 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.48A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2z" />
                </svg>
                <span>GitHub</span>
              </a>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.05] border border-white/10 px-3.5 py-1.5 mb-7">
              <Mail className="w-3.5 h-3.5 text-[#E05A1E]" />
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-xs font-medium text-white hover:text-[#E05A1E] transition-colors">
                {CONTACT_EMAIL}
              </a>
              <button type="button" onClick={copyEmail} aria-label="Copy email" className="ml-1 text-[#A3A3A3] hover:text-white transition-colors">
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setModal('hire')}
                className="btn-ember inline-flex items-center gap-2.5 pl-5 pr-2 py-2 rounded-full text-sm font-semibold text-white"
              >
                <span>Hire Me</span>
                <span className="w-7 h-7 rounded-full bg-white text-[#E05A1E] flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
                </span>
              </button>
              <a
                href="https://www.upwork.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold text-white hover:border-[#14a800]"
              >
                <span className="w-2 h-2 rounded-full bg-[#14a800]" />
                <span>Upwork</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-white/60" />
              </a>
              <a
                href="https://www.fiverr.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold text-white hover:border-[#1dbf73]"
              >
                <span className="w-2 h-2 rounded-full bg-[#1dbf73]" />
                <span>Fiverr</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-white/60" />
              </a>
            </div>
          </div>

          <form
            onSubmit={handleContactSubmit}
            className="lg:col-span-6 rounded-2xl bg-[#140d09] border border-white/10 p-6 sm:p-8 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="cf-name" className="block text-xs text-[#A3A3A3] mb-1.5">Your Name</label>
                <input
                  id="cf-name"
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  placeholder="Alex Morgan"
                  className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#E05A1E]"
                />
              </div>
              <div>
                <label htmlFor="cf-email" className="block text-xs text-[#A3A3A3] mb-1.5">Email Address</label>
                <input
                  id="cf-email"
                  type="email"
                  required
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  placeholder="alex@company.com"
                  className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#E05A1E]"
                />
              </div>
            </div>
            <div>
              <label htmlFor="cf-message" className="block text-xs text-[#A3A3A3] mb-1.5">Project Details</label>
              <textarea
                id="cf-message"
                rows={3}
                required
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                placeholder="Tell me about the dashboard, dataset, or KPI goal..."
                className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#E05A1E]"
              />
            </div>
            <button type="submit" className="btn-ember w-full py-2.5 rounded-xl text-sm font-semibold text-white">
              Send Inquiry
            </button>
          </form>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A3A3A3]">
          <p>&copy; 2026 Shakib Munshi. Crafted with precision.</p>
          <div className="flex items-center gap-6">
            <button type="button" onClick={() => scrollToSection('About')} className="hover:text-white transition-colors">About</button>
            <button type="button" onClick={() => scrollToSection('Projects')} className="hover:text-white transition-colors">Projects</button>
            <button type="button" onClick={() => scrollToSection('Services')} className="hover:text-white transition-colors">Services</button>
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-white transition-colors">Back to top ↑</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

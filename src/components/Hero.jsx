import React from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { PORTRAIT_SRC } from '../assets/data';

export default function Hero({ setModal }) {
  // ================= HERO SECTION =================
  return (
    <section
      id="hero"
      className="hero-surface relative min-h-screen w-full flex flex-col justify-between pt-20 sm:pt-24 pb-8 sm:pb-10 overflow-hidden"
    >
      {/* Subtle fine grain / starry noise overlay + soft 3D drifting glow orbs */}
      <div className="hero-grain pointer-events-none absolute inset-0 z-0" aria-hidden="true" />
      <div className="orb-drift-a pointer-events-none absolute top-16 left-[8%] w-72 h-72 rounded-full bg-[#F26B1D]/16 blur-3xl z-0" aria-hidden="true" />
      <div className="orb-drift-b pointer-events-none absolute top-24 right-[8%] w-80 h-80 rounded-full bg-[#C84B11]/18 blur-3xl z-0" aria-hidden="true" />

      {/* Greeting Label + Oversized Background Typography (Behind Portrait) */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10 pt-6 sm:pt-10 animate-fade-up">
        <p className="text-white text-sm sm:text-base font-medium tracking-wide pl-1 sm:pl-2 mb-1 sm:mb-2">
          Hi, I am
        </p>
        <h1
          className="font-condensed font-bold text-white uppercase leading-[0.83] tracking-[-0.02em] whitespace-nowrap select-none text-center w-full"
          style={{ fontSize: 'clamp(3.8rem, 17.2vw, 15.6rem)' }}
          aria-label="Shakib Munshi"
        >
          {Array.from('Shakib Munshi').map((ch, idx) => (
            <span
              key={idx}
              className="river-letter"
              style={{ animationDelay: `${idx * 0.14}s` }}
            >
              {ch === ' ' ? ' ' : ch}
            </span>
          ))}
        </h1>
      </div>

      {/* Layered Center Cutout Portrait (Soft Bottom Fade into #0A0605) */}
      <div className="pointer-events-none select-none absolute inset-x-0 bottom-[48px] z-20 flex justify-center items-end animate-fade-up delay-100">
        <img
          src={PORTRAIT_SRC}
          onError={(e) => {
            const fallback = 'https://lh3.googleusercontent.com/d/1nPSWwzzRNMqz-t77OyEIE2iYqkLyZ_N6';
            if (e.currentTarget.src !== fallback) e.currentTarget.src = fallback;
          }}
          alt="Shakib Munshi portrait"
          className="portrait-mask hero-float-3d w-[410px] sm:w-[580px] md:w-[670px] lg:w-[740px] max-h-[96vh] object-contain object-bottom drop-shadow-[0_28px_52px_rgba(0,0,0,0.76)]"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-32 sm:h-40"
          style={{ background: 'linear-gradient(180deg, rgba(10,6,5,0) 0%, rgba(10,6,5,0.82) 68%, #0A0605 100%)' }}
          aria-hidden="true"
        />
      </div>

      {/* Bottom Content Row */}
      <div className="relative z-30 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10 mt-auto pt-40 sm:pt-48 md:pt-28 flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8">
        {/* Bottom-Left Content Block */}
        <div className="max-w-xl animate-fade-up delay-200">
          <p className="inline-flex items-center gap-2 text-xs sm:text-sm text-white/80 font-medium mb-3">
            <span className="text-[#F26B1D] text-sm leading-none" aria-hidden="true">✦</span>
            <span>Trusted by 200+ clients</span>
          </p>

          <h2 className="font-condensed font-semibold text-4xl sm:text-5xl text-white leading-[1.02] tracking-tight mb-6 max-w-sm">
            Websites that turn visitors into clients
          </h2>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setModal('hire')}
              className="hero-btn-orange inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full text-sm font-semibold text-white"
            >
              <span>Start a Project</span>
              <span className="w-8 h-8 rounded-full bg-white text-[#F26B1D] flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setModal('resume')}
              className="hero-btn-orange inline-flex items-center justify-between gap-3.5 pl-6 pr-1.5 py-1.5 min-w-[146px] rounded-full text-sm font-semibold text-white"
            >
              <span>Resume</span>
              <span className="w-8 h-8 rounded-full bg-white text-[#F26B1D] flex items-center justify-center shrink-0">
                <Download className="w-4 h-4" strokeWidth={2.5} />
              </span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

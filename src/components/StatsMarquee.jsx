import React from 'react';

export default function StatsMarquee() {
  // ================= MARQUEE STATS TICKER =================
  return (
    <div className="marquee-wrap relative w-full mt-[96px] bg-[#090604] border-y border-white/10 py-4 sm:py-5 overflow-hidden select-none">
      <div className="marquee-track flex items-center gap-8 sm:gap-12 font-condensed font-medium text-xl sm:text-3xl tracking-wide text-white uppercase">
        <span className="flex items-center gap-8 sm:gap-12 whitespace-nowrap">
          <span>5+ Years Experience</span>
          <span className="text-[#E05A1E] text-lg sm:text-2xl">✦</span>
          <span>50+ Business Dashboards</span>
          <span className="text-[#E05A1E] text-lg sm:text-2xl">✦</span>
          <span>99% Accuracy Rate</span>
          <span className="text-[#E05A1E] text-lg sm:text-2xl">✦</span>
          <span>100+ Delivered Projects</span>
          <span className="text-[#E05A1E] text-lg sm:text-2xl">✦</span>
        </span>
        <span className="flex items-center gap-8 sm:gap-12 whitespace-nowrap" aria-hidden="true">
          <span>5+ Years Experience</span>
          <span className="text-[#E05A1E] text-lg sm:text-2xl">✦</span>
          <span>50+ Business Dashboards</span>
          <span className="text-[#E05A1E] text-lg sm:text-2xl">✦</span>
          <span>99% Accuracy Rate</span>
          <span className="text-[#E05A1E] text-lg sm:text-2xl">✦</span>
          <span>100+ Delivered Projects</span>
          <span className="text-[#E05A1E] text-lg sm:text-2xl">✦</span>
        </span>
      </div>
    </div>
  );
}

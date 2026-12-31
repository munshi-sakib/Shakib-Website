import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop({ showScrollTop }) {
  // Scroll-to-Top Floating Orange Button (appears after 400px)
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className={`fixed bottom-6 right-6 z-[60] w-12 h-12 rounded-full bg-[#F26B1D] hover:bg-[#ff7a2d] text-white flex items-center justify-center shadow-[0_10px_28px_rgba(242,107,29,0.55)] ring-1 ring-white/25 transition-all duration-300 ${
        showScrollTop
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-5 h-5" strokeWidth={2.5} />
    </button>
  );
}

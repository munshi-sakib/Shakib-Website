import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function CustomCursor({ ringRef, mouseActive, mouseMode, mouseDown }) {
  // Custom Orange Circle Cursor (lagging lerp, grows on hover, fine pointers only)
  return (
    <div
      ref={ringRef}
      className={`hidden md:flex pointer-events-none fixed z-[90] top-0 left-0 items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity,box-shadow,transform] duration-200 ease-out will-change-transform ${
        !mouseActive ? 'opacity-0' : 'opacity-100'
      } ${
        mouseMode === 'project'
          ? `w-12 h-12 bg-[#E05A1E] border border-white/35 text-white shadow-[0_10px_28px_rgba(224,90,30,0.55)] ${mouseDown ? 'scale-90' : 'scale-100'}`
          : mouseMode === 'pointer'
          ? `w-11 h-11 bg-[#F26B1D]/25 border border-[#F26B1D] shadow-[0_0_24px_rgba(242,107,29,0.42)] ${mouseDown ? 'scale-90' : 'scale-100'}`
          : `w-4 h-4 bg-[#F26B1D] border border-[#ff9357]/60 shadow-[0_0_14px_rgba(242,107,29,0.75)] ${mouseDown ? 'scale-75' : 'scale-100'}`
      }`}
      aria-hidden="true"
    >
      <ArrowUpRight
        className={`w-5 h-5 transition-all duration-200 ${
          mouseMode === 'project' ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
        }`}
        strokeWidth={2.4}
      />
    </div>
  );
}

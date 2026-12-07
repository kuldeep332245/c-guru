import React from 'react';

interface CGuruBrandMarkProps {
  isDark: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Minimal 4-node geometric brand mark inspired by the editorial matrix motif,
 * tailored to C-Guru's Forest Sage & Warm Terracotta palette.
 */
export const CGuruBrandMark: React.FC<CGuruBrandMarkProps> = ({ isDark, size = 'md' }) => {
  const dims =
    size === 'sm'
      ? 'w-7 h-7 rounded-lg'
      : size === 'lg'
      ? 'w-11 h-11 rounded-xl'
      : 'w-9 h-9 rounded-xl';

  const svgSize = size === 'sm' ? 16 : size === 'lg' ? 24 : 20;

  return (
    <div
      className={`${dims} flex items-center justify-center border shrink-0 transition-transform ${
        isDark
          ? 'bg-[#181B24] border-[#2B313F] shadow-sm'
          : 'bg-[#FAFBF7] border-[#CDD6C3] shadow-xs'
      }`}
      aria-hidden="true"
    >
      <svg
        width={svgSize}
        height={svgSize}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Top-left primary node */}
        <circle
          cx="7"
          cy="7"
          r="3.2"
          fill={isDark ? '#F8FAFC' : '#17231C'}
        />
        {/* Top-right warm terracotta / cobalt focal node */}
        <circle
          cx="17"
          cy="7"
          r="3.2"
          fill={isDark ? '#3B82F6' : '#AD5228'}
        />
        {/* Bottom-left forest sage node */}
        <circle
          cx="7"
          cy="17"
          r="3.2"
          fill={isDark ? '#60A5FA' : '#3E5D4C'}
        />
        {/* Bottom-right C-bracket / terminal node */}
        <path
          d="M19.8 15.2A3.2 3.2 0 1 0 19.8 18.8"
          stroke={isDark ? '#F8FAFC' : '#17231C'}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

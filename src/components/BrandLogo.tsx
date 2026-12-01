import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  compact = false,
}) => {
  const isDark = variant === 'dark';
  const frameStroke = isDark ? '#FFFFFF' : '#0F2C59';
  const accentColor = isDark ? '#38BDF8' : '#0088CC';
  const titleColor = isDark ? 'text-white' : 'text-[#0F2C59]';
  const subColor = isDark ? 'text-slate-300' : 'text-[#4A4E54]';

  return (
    <span className="inline-flex items-center gap-3 select-none whitespace-nowrap shrink-0">
      <svg
        width={compact ? 32 : 36}
        height={compact ? 32 : 36}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="2.5"
          y="2.5"
          width="31"
          height="31"
          rx="3"
          stroke={frameStroke}
          strokeWidth="2.4"
        />
        <rect
          x="6.5"
          y="6.5"
          width="23"
          height="23"
          rx="1"
          stroke={frameStroke}
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />
        <line
          x1="18"
          y1="6.5"
          x2="18"
          y2="29.5"
          stroke={frameStroke}
          strokeWidth="1.8"
        />
        <line
          x1="18"
          y1="18"
          x2="29.5"
          y2="18"
          stroke={accentColor}
          strokeWidth="2.2"
        />
        <rect x="14.5" y="15.5" width="2" height="5" rx="0.75" fill={accentColor} />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[17px] sm:text-[18px] font-extrabold tracking-[-0.02em] ${titleColor}`}
        >
          AS GROUP
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold tracking-[0.18em] ${subColor}`}
        >
          PVC NIŠ
        </span>
      </span>
    </span>
  );
};

'use client';

import React, { useId } from 'react';

interface NexvultLogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
  /** Header variant: the lime blade slides + glints once on hover of a `.nv-logo-hover` ancestor */
  interactive?: boolean;
}

/**
 * Vector-precision NEXVULT logo matching the attached Dark (#F4F4F0 + #B5FF1D)
 * and Light (#0C0D0C + #B5FF1D) brand assets with zero background box artifacts.
 */
export const NexvultLogo: React.FC<NexvultLogoProps> = ({
  className = '',
  showWordmark = true,
  size = 'md',
  interactive = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const iconDims =
    size === 'sm' ? 'h-6 w-7' : size === 'lg' ? 'h-9 w-10' : 'h-7 w-8';
  const textSize =
    size === 'sm'
      ? 'text-[17px] tracking-[0.22em]'
      : size === 'lg'
        ? 'text-[22px] tracking-[0.24em]'
        : 'text-[19px] tracking-[0.23em]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 112 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDims} shrink-0`}
        aria-hidden="true"
      >
        {/* Left rounded arch (adapts cleanly to Light & Dark surfaces) */}
        <path
          d="M12 90V44C12 22.4609 27.67 7 47 7C66.33 7 80 21.5 80 42V55L61 90H57V43C57 32.5 52.8 25.5 46 25.5C39.2 25.5 34.5 32.5 34.5 43V90H12Z"
          className="fill-[#0B0C0B] dark:fill-[#F3F3EE] transition-colors duration-300"
        />
        {/* Electric lime slanted blade forming the iconic N */}
        <g className={interactive ? 'nv-blade' : undefined}>
          <path
            d="M84.5 7H105.5L69.5 90H48.5L84.5 7Z"
            className="fill-[#8CE600] dark:fill-[#B5FF1D] transition-colors duration-300"
          />
          {interactive && (
            <>
              <defs>
                <clipPath id={`nv-clip-${uid}`}>
                  <path d="M84.5 7H105.5L69.5 90H48.5L84.5 7Z" />
                </clipPath>
              </defs>
              <g clipPath={`url(#nv-clip-${uid})`}>
                <rect className="nv-glint" x="40" y="-20" width="70" height="16" fill="#fff" />
              </g>
            </>
          )}
        </g>
      </svg>

      {showWordmark && (
        <span
          className={`font-display font-semibold uppercase leading-none ${textSize} text-[#0B0C0B] dark:text-[#F3F3EE] transition-colors duration-300`}
        >
          NEX
          <span className="text-[#69B500] dark:text-[#B5FF1D] transition-colors duration-300">
            V
          </span>
          ULT
        </span>
      )}
    </span>
  );
};

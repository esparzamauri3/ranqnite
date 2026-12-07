import React from 'react';

interface RanqniteLogoProps {
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const RanqniteLogo: React.FC<RanqniteLogoProps> = ({
  showWordmark = true,
  size = 'md',
  className = '',
}) => {
  const iconDim = size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDim} shrink-0`}
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="16" fill="#12141A" />
        <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" stroke="#282E3E" strokeWidth="2" />
        <path
          d="M16 46V18H31C36.5 18 40 21 40 26C40 29.8 37.8 32.5 34.3 33.4L42 46H34.8L28 34.2H22.5V46H16ZM22.5 28.8H30.2C32.4 28.8 33.8 27.7 33.8 26C33.8 24.3 32.4 23.2 30.2 23.2H22.5V28.8Z"
          fill="#F4F6FB"
        />
        <path
          d="M37 18L48 34V18H53V46H47.5L36.5 30V46H31.5V40L37 32.5V18Z"
          fill="#B8FF2E"
        />
        <circle cx="48" cy="13.5" r="3" fill="#7C5CFF" />
      </svg>
      {showWordmark && (
        <span className={`font-display font-extrabold tracking-tight text-white ${textSize}`}>
          Ranq<span className="text-[#B8FF2E]">nite</span>
        </span>
      )}
    </div>
  );
};

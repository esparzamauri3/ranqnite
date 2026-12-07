import React from 'react';
import { motion } from 'framer-motion';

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
  const iconDim = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg';

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
    >
      <motion.svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDim} shrink-0 rounded-2xl shadow-[0_0_20px_rgba(255,255,255,0.14)]`}
        aria-hidden="true"
        animate={{ rotate: [0, -2.5, 0, 2.5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect width="64" height="64" rx="18" fill="#FFFFFF" />
        <circle cx="32" cy="32" r="22" fill="#000000" />
        <motion.g
          transform="rotate(14 32 32)"
          style={{ transformOrigin: '32px 31px' }}
          animate={{ scaleY: [1, 1, 0.08, 1, 1], x: [0, 1.2, 1.2, -1, 0] }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            times: [0, 0.44, 0.48, 0.52, 1],
            ease: 'easeInOut',
          }}
        >
          <rect x="23" y="23" width="6.5" height="16" rx="3.25" fill="#FFFFFF" />
          <rect x="34.5" y="23" width="6.5" height="16" rx="3.25" fill="#FFFFFF" />
        </motion.g>
      </motion.svg>
      {showWordmark && (
        <span className={`font-display font-extrabold tracking-tight text-white ${textSize}`}>
          Ranq<span className="text-zinc-400">nite</span>
        </span>
      )}
    </motion.div>
  );
};

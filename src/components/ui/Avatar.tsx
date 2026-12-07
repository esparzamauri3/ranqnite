import React from 'react';
import type { AvailabilityStatus } from '../../types';

interface AvatarProps {
  src?: string;
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  status?: AvailabilityStatus;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<AvatarProps['size']>, string> = {
  xs: 'h-6 w-6 text-[10px]',
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-base',
  xl: 'h-20 w-20 text-xl',
};

const STATUS_COLORS: Record<AvailabilityStatus, string> = {
  online: 'bg-emerald-400',
  looking_for_squad: 'bg-[#B8FF2E]',
  in_game: 'bg-[#7C5CFF]',
  offline: 'bg-slate-500',
};

export const Avatar: React.FC<AvatarProps> = ({
  src,
  name,
  size = 'md',
  status,
  className = '',
}) => {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className={`relative inline-flex shrink-0 ${className}`}>
      {src ? (
        <img
          src={src}
          alt={name}
          className={`${SIZE_CLASSES[size]} rounded-full object-cover border border-[#2A3040] bg-[#181B23]`}
          loading="lazy"
        />
      ) : (
        <div
          className={`${SIZE_CLASSES[size]} flex items-center justify-center rounded-full border border-[#2A3040] bg-gradient-to-br from-[#1F2433] to-[#13161E] font-display font-bold text-[#E2E8F0]`}
        >
          {initials}
        </div>
      )}
      {status && (
        <span
          className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full ring-2 ring-[#12141A] ${STATUS_COLORS[status]}`}
          title={status}
        />
      )}
    </div>
  );
};

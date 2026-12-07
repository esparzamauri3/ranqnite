import React from 'react';
import { findGameBySlugOrName } from '../../data/gamesCatalog';

interface GameBadgeProps {
  gameSlug?: string;
  gameName?: string;
  size?: 'xs' | 'sm' | 'md';
  className?: string;
}

export const GameBadge: React.FC<GameBadgeProps> = ({
  gameSlug,
  gameName,
  size = 'sm',
  className = '',
}) => {
  const game = findGameBySlugOrName(gameSlug, gameName);
  const label = game?.name ?? gameName ?? 'Juego';
  const logoSize = size === 'xs' ? 'h-3 w-3' : size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-zinc-700/80 bg-zinc-900/90 px-2.5 py-0.5 text-xs font-medium text-white ${className}`}
    >
      {game?.logoUrl && (
        <img src={game.logoUrl} alt="" className={`${logoSize} object-contain shrink-0`} />
      )}
      <span>{label}</span>
    </span>
  );
};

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
  const accent = game?.accentColor ?? '#B8FF2E';
  const logoSize = size === 'xs' ? 'h-3 w-3' : size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium text-white ${className}`}
      style={{
        borderColor: `${accent}44`,
        backgroundColor: `${accent}14`,
      }}
    >
      {game?.logoUrl && (
        <img src={game.logoUrl} alt="" className={`${logoSize} object-contain shrink-0`} />
      )}
      <span>{label}</span>
    </span>
  );
};

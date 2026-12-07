import React from 'react';
import { Link } from 'react-router-dom';
import { Bell, CheckCheck, Heart, Trophy, Users } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';
import { formatRelativeTime } from '../utils/format';
import { AppShell } from '../components/layout/AppShell';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';

export const NotificationsPage: React.FC = () => {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useAppData();

  return (
    <AppShell>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold text-white">Notificaciones</h1>
            <p className="text-xs text-[#9CA3B8]">
              Solicitudes de amistad, invitaciones a escuadrones, likes, respuestas y cambios de rango.
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={markAllNotificationsRead} icon={<CheckCheck className="h-4 w-4 text-[#B8FF2E]" />}>
            Marcar todas como leídas
          </Button>
        </div>

        {notifications.length === 0 ? (
          <EmptyState
            icon={<Bell className="h-7 w-7" />}
            title="No tienes notificaciones todavía"
            description="Aquí recibirás avisos reales sobre solicitudes de amistad, invitaciones a escuadrones y actividad de la comunidad."
          />
        ) : (
        <div className="rq-card divide-y divide-[#232836]">
          {notifications.map((n) => (
            <Link
              key={n.id}
              to={n.linkTo}
              onClick={() => markNotificationRead(n.id)}
              className={`flex items-start justify-between gap-4 p-4 transition-colors hover:bg-[#161922] ${
                !n.isRead ? 'bg-[#B8FF2E]/5' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#232836] bg-[#161922]">
                  {n.type === 'squad_invite' ? (
                    <Users className="h-4 w-4 text-[#B8FF2E]" />
                  ) : n.type === 'like' ? (
                    <Heart className="h-4 w-4 text-rose-400" />
                  ) : n.type === 'rank_up' ? (
                    <Trophy className="h-4 w-4 text-[#7C5CFF]" />
                  ) : (
                    <Bell className="h-4 w-4 text-[#38BDF8]" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{n.title}</p>
                  <p className="mt-0.5 text-xs text-[#CBD5E1]">{n.body}</p>
                  <p className="mt-1 text-[11px] text-[#7B839B]">{formatRelativeTime(n.createdAt)}</p>
                </div>
              </div>
              {!n.isRead && <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#B8FF2E]" />}
            </Link>
          ))}
        </div>
        )}
      </div>
    </AppShell>
  );
};

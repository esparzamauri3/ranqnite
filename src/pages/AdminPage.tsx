import React from 'react';
import { CheckCircle2, Flag, Gamepad2, ShieldAlert, Trophy, Users, XCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useAppData } from '../contexts/AppDataContext';
import { formatRelativeTime } from '../utils/format';
import { AppShell } from '../components/layout/AppShell';
import { Button } from '../components/ui/Button';

export const AdminPage: React.FC = () => {
  const { currentProfile } = useAuth();
  const { profiles, posts, reports, games, seasons, updateReportStatus } = useAppData();

  const isAuthorized = currentProfile?.role === 'admin' || currentProfile?.role === 'moderator';

  if (!isAuthorized) {
    return (
      <AppShell>
        <div className="rq-card p-10 text-center">
          <ShieldAlert className="mx-auto h-10 w-10 text-rose-400" />
          <h1 className="mt-3 font-display text-xl font-bold text-white">Acceso restringido</h1>
          <p className="mt-1 text-xs text-[#9CA3B8]">
            Esta sección requiere permisos de administrador o moderador validados en el servidor (RLS).
          </p>
        </div>
      </AppShell>
    );
  }

  const pendingReports = reports.filter((r) => r.status === 'pending').length;

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold text-white flex items-center gap-2">
              <ShieldAlert className="h-6 w-6 text-[#7C5CFF]" /> Panel de Administración y Moderación
            </h1>
            <p className="text-xs text-[#9CA3B8]">
              Gestión de reportes, usuarios, videojuegos, temporadas y reglas de experiencia.
            </p>
          </div>
          <span className="rounded-xl border border-[#7C5CFF]/40 bg-[#7C5CFF]/15 px-3 py-1.5 font-mono text-xs text-[#C4B5FD]">
            Rol: {currentProfile?.role.toUpperCase()}
          </span>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rq-card p-4">
            <Users className="h-4 w-4 text-[#B8FF2E]" />
            <p className="mt-2 font-mono text-2xl font-bold text-white">{profiles.length}</p>
            <p className="text-xs text-[#8E96AD]">Usuarios activos</p>
          </div>
          <div className="rq-card p-4">
            <Flag className="h-4 w-4 text-rose-400" />
            <p className="mt-2 font-mono text-2xl font-bold text-white">{pendingReports}</p>
            <p className="text-xs text-[#8E96AD]">Reportes pendientes</p>
          </div>
          <div className="rq-card p-4">
            <Gamepad2 className="h-4 w-4 text-[#38BDF8]" />
            <p className="mt-2 font-mono text-2xl font-bold text-white">{games.length}</p>
            <p className="text-xs text-[#8E96AD]">Juegos en catálogo</p>
          </div>
          <div className="rq-card p-4">
            <Trophy className="h-4 w-4 text-[#7C5CFF]" />
            <p className="mt-2 font-mono text-2xl font-bold text-white">{posts.length}</p>
            <p className="text-xs text-[#8E96AD]">Publicaciones</p>
          </div>
        </div>

        {/* Reports Queue */}
        <div className="rq-card p-5">
          <h2 className="font-display text-base font-bold text-white mb-4">Cola de reportes y moderación</h2>
          <div className="space-y-3">
            {reports.map((rep) => (
              <div key={rep.id} className="rounded-xl border border-[#232836] bg-[#0D0F14] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-[#181B23] px-2 py-0.5 font-mono text-[10px] uppercase text-[#B8FF2E]">
                      {rep.targetType}
                    </span>
                    <span className="text-xs font-bold text-white">{rep.targetLabel}</span>
                    <span className="text-[11px] text-[#7B839B]">• por @{rep.reporterUsername}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#CBD5E1]">{rep.reason}</p>
                  <p className="mt-1 text-[10px] text-[#7B839B]">
                    Estado: <strong className="uppercase">{rep.status}</strong> • {formatRelativeTime(rep.createdAt)}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => updateReportStatus(rep.id, 'resolved')}
                    icon={<CheckCircle2 className="h-3.5 w-3.5 text-[#B8FF2E]" />}
                  >
                    Resolver
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => updateReportStatus(rep.id, 'dismissed')}
                    icon={<XCircle className="h-3.5 w-3.5 text-[#8E96AD]" />}
                  >
                    Descartar
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Seasons & XP Rules */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rq-card p-5">
            <h2 className="font-display text-base font-bold text-white mb-3">Temporadas de clasificación</h2>
            <div className="space-y-2.5">
              {seasons.map((s) => (
                <div key={s.id} className="rounded-xl border border-[#232836] bg-[#0D0F14] p-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-white">{s.name}</p>
                    <p className="font-mono text-[11px] text-[#7B839B]">{s.code}</p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                      s.isActive ? 'bg-[#B8FF2E]/15 text-[#B8FF2E]' : 'bg-[#181B23] text-[#8E96AD]'
                    }`}
                  >
                    {s.isActive ? 'Activa' : 'Finalizada'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rq-card p-5">
            <h2 className="font-display text-base font-bold text-white mb-3">Reglas de XP (Server RPC)</h2>
            <div className="space-y-2 text-xs text-[#CBD5E1]">
              <div className="flex justify-between rounded-lg bg-[#0D0F14] px-3 py-2">
                <span>Completar perfil</span>
                <span className="font-mono text-[#B8FF2E]">+150 XP</span>
              </div>
              <div className="flex justify-between rounded-lg bg-[#0D0F14] px-3 py-2">
                <span>Compartir mapa creativo</span>
                <span className="font-mono text-[#B8FF2E]">+50 XP</span>
              </div>
              <div className="flex justify-between rounded-lg bg-[#0D0F14] px-3 py-2">
                <span>Compartir clip</span>
                <span className="font-mono text-[#B8FF2E]">+40 XP</span>
              </div>
              <div className="flex justify-between rounded-lg bg-[#0D0F14] px-3 py-2">
                <span>Publicación en feed</span>
                <span className="font-mono text-[#B8FF2E]">+25 XP (límite anti-spam)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
};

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
          <p className="mt-1 text-xs text-[#A1A1AA]">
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
              <ShieldAlert className="h-6 w-6 text-[#FFFFFF]" /> Panel de Administración y Moderación
            </h1>
            <p className="text-xs text-[#A1A1AA]">
              Gestión de reportes, usuarios, videojuegos, temporadas y reglas de experiencia.
            </p>
          </div>
          <span className="rounded-xl border border-[#FFFFFF]/40 bg-[#FFFFFF]/15 px-3 py-1.5 font-mono text-xs text-[#E4E4E7]">
            Rol: {currentProfile?.role.toUpperCase()}
          </span>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rq-card p-4">
            <Users className="h-4 w-4 text-[#FFFFFF]" />
            <p className="mt-2 font-mono text-2xl font-bold text-white">{profiles.length}</p>
            <p className="text-xs text-[#A1A1AA]">Usuarios activos</p>
          </div>
          <div className="rq-card p-4">
            <Flag className="h-4 w-4 text-rose-400" />
            <p className="mt-2 font-mono text-2xl font-bold text-white">{pendingReports}</p>
            <p className="text-xs text-[#A1A1AA]">Reportes pendientes</p>
          </div>
          <div className="rq-card p-4">
            <Gamepad2 className="h-4 w-4 text-[#D4D4D8]" />
            <p className="mt-2 font-mono text-2xl font-bold text-white">{games.length}</p>
            <p className="text-xs text-[#A1A1AA]">Juegos en catálogo</p>
          </div>
          <div className="rq-card p-4">
            <Trophy className="h-4 w-4 text-[#FFFFFF]" />
            <p className="mt-2 font-mono text-2xl font-bold text-white">{posts.length}</p>
            <p className="text-xs text-[#A1A1AA]">Publicaciones</p>
          </div>
        </div>

        {/* Reports Queue */}
        <div className="rq-card p-5">
          <h2 className="font-display text-base font-bold text-white mb-4">Cola de reportes y moderación</h2>
          <div className="space-y-3">
            {reports.map((rep) => (
              <div key={rep.id} className="rounded-xl border border-[#222226] bg-[#08080A] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-[#141416] px-2 py-0.5 font-mono text-[10px] uppercase text-[#FFFFFF]">
                      {rep.targetType}
                    </span>
                    <span className="text-xs font-bold text-white">{rep.targetLabel}</span>
                    <span className="text-[11px] text-[#71717A]">• por @{rep.reporterUsername}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#D4D4D8]">{rep.reason}</p>
                  <p className="mt-1 text-[10px] text-[#71717A]">
                    Estado: <strong className="uppercase">{rep.status}</strong> • {formatRelativeTime(rep.createdAt)}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => updateReportStatus(rep.id, 'resolved')}
                    icon={<CheckCircle2 className="h-3.5 w-3.5 text-[#FFFFFF]" />}
                  >
                    Resolver
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => updateReportStatus(rep.id, 'dismissed')}
                    icon={<XCircle className="h-3.5 w-3.5 text-[#A1A1AA]" />}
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
                <div key={s.id} className="rounded-xl border border-[#222226] bg-[#08080A] p-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-white">{s.name}</p>
                    <p className="font-mono text-[11px] text-[#71717A]">{s.code}</p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                      s.isActive ? 'bg-[#FFFFFF]/15 text-[#FFFFFF]' : 'bg-[#141416] text-[#A1A1AA]'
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
            <div className="space-y-2 text-xs text-[#D4D4D8]">
              <div className="flex justify-between rounded-lg bg-[#08080A] px-3 py-2">
                <span>Completar perfil</span>
                <span className="font-mono text-[#FFFFFF]">+150 XP</span>
              </div>
              <div className="flex justify-between rounded-lg bg-[#08080A] px-3 py-2">
                <span>Compartir mapa creativo</span>
                <span className="font-mono text-[#FFFFFF]">+50 XP</span>
              </div>
              <div className="flex justify-between rounded-lg bg-[#08080A] px-3 py-2">
                <span>Compartir clip</span>
                <span className="font-mono text-[#FFFFFF]">+40 XP</span>
              </div>
              <div className="flex justify-between rounded-lg bg-[#08080A] px-3 py-2">
                <span>Publicación en feed</span>
                <span className="font-mono text-[#FFFFFF]">+25 XP (límite anti-spam)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
};

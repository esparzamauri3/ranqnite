import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, Save, Shield } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { LANGUAGE_OPTIONS, type SupportedLanguage } from '../i18n/translations';
import type { AvailabilityStatus, PrivacyScope } from '../types';
import { AppShell } from '../components/layout/AppShell';
import { Button } from '../components/ui/Button';

export const SettingsPage: React.FC = () => {
  const { i18n } = useTranslation();
  const { currentProfile, updateCurrentProfile } = useAuth();
  const { showToast } = useToast();

  const [displayName, setDisplayName] = useState(currentProfile?.displayName ?? '');
  const [bio, setBio] = useState(currentProfile?.bio ?? '');
  const [region, setRegion] = useState(currentProfile?.region ?? 'LATAM Norte');
  const [timezone, setTimezone] = useState(currentProfile?.timezone ?? Intl.DateTimeFormat().resolvedOptions().timeZone);
  const [availability, setAvailability] = useState<AvailabilityStatus>(currentProfile?.availability ?? 'online');
  const [privacyRegion, setPrivacyRegion] = useState<PrivacyScope>(currentProfile?.privacyRegion ?? 'public');
  const [privacyStats, setPrivacyStats] = useState<PrivacyScope>(currentProfile?.privacyStats ?? 'public');
  const [privacyOnlineStatus, setPrivacyOnlineStatus] = useState<PrivacyScope>(currentProfile?.privacyOnlineStatus ?? 'public');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentProfile({
      displayName: displayName.trim() || currentProfile?.displayName,
      bio,
      region,
      timezone,
      availability,
      privacyRegion,
      privacyStats,
      privacyOnlineStatus,
    });
    showToast('Configuración y privacidad actualizadas.', 'success');
  };

  return (
    <AppShell>
      <form onSubmit={handleSave} className="space-y-6 max-w-3xl">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">Configuración y Privacidad</h1>
          <p className="text-xs text-[#A1A1AA]">
            Controla tu perfil público, región manual, idioma y quién puede ver tu información.
          </p>
        </div>

        <div className="rq-card p-5 space-y-4">
          <h2 className="font-display text-base font-bold text-white">Perfil y Disponibilidad</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">Nombre visible</label>
              <input
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="h-10 w-full rounded-xl border border-[#222226] bg-[#08080A] px-3.5 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">Estado de disponibilidad</label>
              <select
                value={availability}
                onChange={(e) => setAvailability(e.target.value as AvailabilityStatus)}
                className="h-10 w-full rounded-xl border border-[#222226] bg-[#08080A] px-3 text-sm text-white"
              >
                <option value="online">En línea</option>
                <option value="looking_for_squad">Buscando equipo</option>
                <option value="in_game">En partida</option>
                <option value="offline">Desconectado</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">Biografía</label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full rounded-xl border border-[#222226] bg-[#08080A] p-3 text-sm text-white"
            />
          </div>
        </div>

        <div className="rq-card p-5 space-y-4">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-white">
            <Globe className="h-4 w-4 text-[#FFFFFF]" /> Idioma, Región y Zona Horaria
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">Idioma de interfaz</label>
              <select
                value={i18n.language.slice(0, 2)}
                onChange={(e) => {
                  const lang = e.target.value as SupportedLanguage;
                  i18n.changeLanguage(lang);
                  localStorage.setItem('ranqnite_lang', lang);
                }}
                className="h-10 w-full rounded-xl border border-[#222226] bg-[#08080A] px-3 text-sm text-white"
              >
                {LANGUAGE_OPTIONS.map((o) => (
                  <option key={o.code} value={o.code}>{o.nativeLabel}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">Región manual</label>
              <input
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="h-10 w-full rounded-xl border border-[#222226] bg-[#08080A] px-3 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">Zona horaria</label>
              <input
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="h-10 w-full rounded-xl border border-[#222226] bg-[#08080A] px-3 text-sm text-white"
              />
            </div>
          </div>
        </div>

        <div className="rq-card p-5 space-y-4">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-white">
            <Shield className="h-4 w-4 text-[#FFFFFF]" /> Controles de Privacidad
          </h2>
          <p className="text-xs text-[#A1A1AA]">
            Ranqnite nunca publica tu teléfono, correo ni ubicación exacta. Decide quién puede ver cada apartado:
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">Visibilidad de región</label>
              <select value={privacyRegion} onChange={(e) => setPrivacyRegion(e.target.value as PrivacyScope)} className="h-10 w-full rounded-xl border border-[#222226] bg-[#08080A] px-3 text-sm text-white">
                <option value="public">Público</option>
                <option value="friends">Solo amigos</option>
                <option value="private">Privado</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">Estadísticas sociales</label>
              <select value={privacyStats} onChange={(e) => setPrivacyStats(e.target.value as PrivacyScope)} className="h-10 w-full rounded-xl border border-[#222226] bg-[#08080A] px-3 text-sm text-white">
                <option value="public">Público</option>
                <option value="friends">Solo amigos</option>
                <option value="private">Privado</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">Estado en línea</label>
              <select value={privacyOnlineStatus} onChange={(e) => setPrivacyOnlineStatus(e.target.value as PrivacyScope)} className="h-10 w-full rounded-xl border border-[#222226] bg-[#08080A] px-3 text-sm text-white">
                <option value="public">Público</option>
                <option value="friends">Solo amigos</option>
                <option value="private">Privado</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <Button type="submit" variant="primary" icon={<Save className="h-4 w-4" />}>
            Guardar cambios
          </Button>
        </div>
      </form>
    </AppShell>
  );
};

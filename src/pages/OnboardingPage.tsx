import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronRight, Gamepad2, Globe, Mic, Sparkles } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useAppData } from '../contexts/AppDataContext';
import { useToast } from '../contexts/ToastContext';
import { supabase } from '../lib/supabase';
import type { MicPreference, Platform, Playstyle } from '../types';
import { Button } from '../components/ui/Button';
import { RanqniteLogo } from '../components/ui/RanqniteLogo';

const REGIONS = ['LATAM Norte', 'LATAM Sur', 'Europa Oeste', 'Europa Este', 'NA East', 'NA West', 'Brasil / Sur', 'Asia / Oceanía'];
const PLATFORMS: Platform[] = ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch', 'Mobile'];

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentProfile, updateCurrentProfile } = useAuth();
  const { games } = useAppData();
  const { showToast } = useToast();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [username, setUsername] = useState(currentProfile?.username ?? '');
  const [displayName, setDisplayName] = useState(currentProfile?.displayName ?? '');
  const [region, setRegion] = useState(currentProfile?.region ?? 'LATAM Norte');
  const [language, setLanguage] = useState(currentProfile?.languages[0] ?? 'es');
  const [selectedGames, setSelectedGames] = useState<string[]>(['game-fortnite']);
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>(['PC']);
  const [playstyle, setPlaystyle] = useState<Playstyle>('competitive');
  const [micPreference, setMicPreference] = useState<MicPreference>('always');
  const [schedule, setSchedule] = useState('');
  const [bio, setBio] = useState('');
  const [saving, setSaving] = useState(false);

  const toggleGame = (id: string) => {
    setSelectedGames((prev) => (prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]));
  };

  const togglePlatform = (p: Platform) => {
    setSelectedPlatforms((prev) => (prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]));
  };

  const finishOnboarding = async (skipOptional = false) => {
    setSaving(true);
    await updateCurrentProfile({
      username: username.trim() || `player_${Date.now().toString().slice(-5)}`,
      displayName: displayName.trim() || 'Jugador Ranqnite',
      region,
      languages: [language],
      platforms: selectedPlatforms.length ? selectedPlatforms : ['PC'],
      playstyle,
      micPreference,
      usualSchedule: skipOptional ? '' : schedule,
      bio: skipOptional ? '' : bio,
      onboardingCompleted: true,
    });
    if (supabase) {
      await supabase.rpc('award_experience', { p_action_key: 'complete_profile' });
    }
    setSaving(false);
    showToast('¡Bienvenido a Ranqnite! Perfil guardado.', 'success');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#0A0B0E] px-4 py-10 rq-grid-bg flex items-center justify-center">
      <div className="w-full max-w-2xl rq-card p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#232836] pb-4">
          <RanqniteLogo size="sm" />
          <div className="flex items-center gap-2 text-xs font-mono text-[#8E96AD]">
            <span className={step >= 1 ? 'text-[#B8FF2E]' : ''}>01 Identidad</span>
            <span>/</span>
            <span className={step >= 2 ? 'text-[#B8FF2E]' : ''}>02 Juegos</span>
            <span>/</span>
            <span className={step >= 3 ? 'text-[#B8FF2E]' : ''}>03 Estilo</span>
          </div>
        </div>

        {step === 1 && (
          <div className="mt-6 space-y-4">
            <h1 className="font-display text-2xl font-bold text-white">Crea tu identidad gamer</h1>
            <p className="text-xs text-[#9CA3B8]">Elige tu nombre único y tu región para conectarte con jugadores cercanos.</p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5">Nombre de usuario único *</label>
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
                  placeholder="ej. tu_usuario"
                  className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3.5 text-sm text-white focus:border-[#B8FF2E]/60 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5">Nombre visible *</label>
                <input
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Tu nombre o apodo"
                  className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3.5 text-sm text-white focus:border-[#B8FF2E]/60 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5 flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5 text-[#B8FF2E]" /> Región manual
                </label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-sm text-white focus:outline-none"
                >
                  {REGIONS.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5">Idioma principal</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-sm text-white focus:outline-none"
                >
                  <option value="es">Español</option>
                  <option value="en">English</option>
                  <option value="pt">Português</option>
                  <option value="fr">Français</option>
                  <option value="de">Deutsch</option>
                  <option value="it">Italiano</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button onClick={() => setStep(2)} icon={<ChevronRight className="h-4 w-4" />}>
                Continuar
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="mt-6 space-y-5">
            <div>
              <h1 className="font-display text-2xl font-bold text-white flex items-center gap-2">
                <Gamepad2 className="h-6 w-6 text-[#B8FF2E]" /> Tus juegos y plataformas
              </h1>
              <p className="text-xs text-[#9CA3B8]">Selecciona los títulos que juegas habitualmente.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {games.map((g) => {
                const active = selectedGames.includes(g.id);
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => toggleGame(g.id)}
                    className={`flex items-center justify-between rounded-xl border p-3 text-left text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? 'border-[#B8FF2E] bg-[#B8FF2E]/12 text-white'
                        : 'border-[#232836] bg-[#0D0F14] text-[#A5ADBE] hover:border-[#32384A]'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <img src={g.logoUrl} alt="" className="h-4 w-4 object-contain shrink-0" />
                      <span className="truncate">{g.name}</span>
                    </span>
                    {active && <Check className="h-3.5 w-3.5 text-[#B8FF2E] shrink-0" />}
                  </button>
                );
              })}
            </div>

            <div>
              <label className="block text-xs font-medium text-[#CBD5E1] mb-2">Plataformas</label>
              <div className="flex flex-wrap gap-2">
                {PLATFORMS.map((p) => {
                  const active = selectedPlatforms.includes(p);
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => togglePlatform(p)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                        active
                          ? 'border-[#7C5CFF] bg-[#7C5CFF]/20 text-white'
                          : 'border-[#232836] bg-[#0D0F14] text-[#9CA3B8]'
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <Button variant="ghost" onClick={() => setStep(1)}>Atrás</Button>
              <Button onClick={() => setStep(3)} icon={<ChevronRight className="h-4 w-4" />}>
                Continuar
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="mt-6 space-y-4">
            <h1 className="font-display text-2xl font-bold text-white flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#B8FF2E]" /> Estilo y disponibilidad
            </h1>
            <p className="text-xs text-[#9CA3B8]">Estos datos son opcionales; puedes omitirlos y completarlos más tarde.</p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5">Estilo de juego</label>
                <select
                  value={playstyle}
                  onChange={(e) => setPlaystyle(e.target.value as Playstyle)}
                  className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-sm text-white"
                >
                  <option value="competitive">Competitivo</option>
                  <option value="tactical">Táctico</option>
                  <option value="casual">Casual</option>
                  <option value="creative">Creativo / Mapas</option>
                  <option value="chill">Relajado / Chill</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5 flex items-center gap-1.5">
                  <Mic className="h-3.5 w-3.5 text-[#B8FF2E]" /> Preferencia de micrófono
                </label>
                <select
                  value={micPreference}
                  onChange={(e) => setMicPreference(e.target.value as MicPreference)}
                  className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3 text-sm text-white"
                >
                  <option value="always">Siempre con micrófono</option>
                  <option value="sometimes">A veces</option>
                  <option value="no_mic">Sin micrófono</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5">Horario habitual (opcional)</label>
              <input
                value={schedule}
                onChange={(e) => setSchedule(e.target.value)}
                placeholder="ej. 19:00 - 23:00"
                className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3.5 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5">Descripción breve (opcional)</label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Cuéntale a otros jugadores qué modos prefieres y qué buscas en un escuadrón..."
                className="w-full rounded-xl border border-[#232836] bg-[#0D0F14] p-3 text-sm text-white focus:border-[#B8FF2E]/60 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-4">
              <Button variant="ghost" onClick={() => setStep(2)}>Atrás</Button>
              <div className="flex gap-2">
                <Button variant="secondary" loading={saving} onClick={() => finishOnboarding(true)}>
                  Omitir opcionales
                </Button>
                <Button variant="primary" loading={saving} onClick={() => finishOnboarding(false)}>
                  Completar perfil
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

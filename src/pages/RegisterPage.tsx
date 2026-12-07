import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, ShieldCheck, UserPlus } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { Button } from '../components/ui/Button';
import { RanqniteLogo } from '../components/ui/RanqniteLogo';

export const RegisterPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { signUpWithEmail, signInWithOAuth, isSupabaseReady } = useAuth();
  const { showToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptPolicy, setAcceptPolicy] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (password.length < 8) {
      setErrorMsg('La contraseña debe tener al menos 8 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Las contraseñas no coinciden.');
      return;
    }
    if (!acceptPolicy) {
      setErrorMsg('Debes aceptar las normas de la comunidad y privacidad.');
      return;
    }
    setLoading(true);
    const res = await signUpWithEmail(email, password);
    setLoading(false);
    if (!res.ok) {
      setErrorMsg(res.error ?? 'Error al registrar cuenta');
      return;
    }
    showToast('Cuenta creada. Revisa tu correo para verificarla y completa tu perfil.', 'success');
    navigate('/onboarding');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#000000] px-4 py-12 rq-grid-bg">
      <div className="w-full max-w-md rq-card p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col items-center text-center">
          <Link to="/">
            <RanqniteLogo size="lg" />
          </Link>
          <h1 className="mt-5 font-display text-2xl font-bold text-white">{t('auth.registerTitle')}</h1>
          <p className="mt-1.5 text-xs text-[#A1A1AA]">{t('auth.registerSubtitle')}</p>
        </div>

        {!isSupabaseReady && (
          <div className="mt-5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-200">
            <div className="flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
              <p>
                Configura <code>VITE_SUPABASE_URL</code> y <code>VITE_SUPABASE_ANON_KEY</code> en <code>.env.local</code> (ver <code>docs/SUPABASE_SETUP.md</code>) para registrar cuentas reales.
              </p>
            </div>
          </div>
        )}

        <div className="mt-6 grid grid-cols-2 gap-2.5">
          <Button variant="secondary" onClick={() => signInWithOAuth('google').then((r) => !r.ok && setErrorMsg(r.error || ''))}>
            Google
          </Button>
          <Button variant="secondary" onClick={() => signInWithOAuth('apple').then((r) => !r.ok && setErrorMsg(r.error || ''))}>
            Apple
          </Button>
        </div>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#222226]" />
          <span className="text-[11px] uppercase tracking-wider text-[#71717A]">o con tu correo</span>
          <div className="h-px flex-1 bg-[#222226]" />
        </div>

        {errorMsg && (
          <div className="mb-4 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-300">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">{t('auth.email')}</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@correo.com"
              className="h-10 w-full rounded-xl border border-[#222226] bg-[#08080A] px-3.5 text-sm text-white focus:border-[#FFFFFF]/60 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">{t('auth.password')}</label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 8 caracteres"
              className="h-10 w-full rounded-xl border border-[#222226] bg-[#08080A] px-3.5 text-sm text-white focus:border-[#FFFFFF]/60 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">Confirmar contraseña</label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repite tu contraseña"
              className="h-10 w-full rounded-xl border border-[#222226] bg-[#08080A] px-3.5 text-sm text-white focus:border-[#FFFFFF]/60 focus:outline-none"
            />
          </div>

          <div className="rounded-xl border border-[#222226] bg-[#08080A] px-3 py-2.5 text-[11px] text-[#A1A1AA] flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#FFFFFF] shrink-0" />
            <span>Protección anti-bots activa: verificación de correo requerida en Supabase Auth.</span>
          </div>

          <label className="flex items-start gap-2.5 text-xs text-[#A1A1AA] cursor-pointer">
            <input
              type="checkbox"
              checked={acceptPolicy}
              onChange={(e) => setAcceptPolicy(e.target.checked)}
              className="mt-0.5 rounded border-[#3F3F46] bg-[#08080A]"
            />
            <span>
              Acepto las normas de comunidad segura de Ranqnite y la{' '}
              <Link to="/privacy" className="text-[#FFFFFF] hover:underline">
                Política de Privacidad
              </Link>.
            </span>
          </label>

          <Button type="submit" variant="primary" className="w-full" loading={loading} icon={<UserPlus className="h-4 w-4" />}>
            {t('common.signUp')}
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-[#A1A1AA]">
          {t('auth.hasAccount')}{' '}
          <Link to="/login" className="font-semibold text-[#FFFFFF] hover:underline">
            {t('common.signIn')}
          </Link>
        </p>
      </div>
    </div>
  );
};

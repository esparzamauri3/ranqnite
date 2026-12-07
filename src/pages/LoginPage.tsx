import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, KeyRound, Mail, Phone } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { Button } from '../components/ui/Button';
import { RanqniteLogo } from '../components/ui/RanqniteLogo';

export const LoginPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const {
    signInWithEmail,
    signInWithOAuth,
    sendPhoneOtp,
    verifyPhoneOtp,
    isSupabaseReady,
  } = useAuth();
  const { showToast } = useToast();

  const [mode, setMode] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);
    const res = await signInWithEmail(email, password);
    setLoading(false);
    if (!res.ok) {
      setErrorMsg(res.error ?? 'Error al iniciar sesión');
      return;
    }
    showToast('Sesión iniciada correctamente.', 'success');
    navigate('/dashboard');
  };

  const handleOAuth = async (provider: 'google' | 'apple') => {
    setErrorMsg('');
    const res = await signInWithOAuth(provider);
    if (!res.ok) setErrorMsg(res.error ?? 'Error con OAuth');
  };

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);
    if (!otpSent) {
      const res = await sendPhoneOtp(phone);
      setLoading(false);
      if (!res.ok) {
        setErrorMsg(res.error ?? 'No se pudo enviar el código OTP');
        return;
      }
      setOtpSent(true);
      showToast('Código OTP enviado por SMS.', 'success');
    } else {
      const res = await verifyPhoneOtp(phone, otpCode);
      setLoading(false);
      if (!res.ok) {
        setErrorMsg(res.error ?? 'Código OTP inválido');
        return;
      }
      navigate('/dashboard');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0A0B0E] px-4 py-12 rq-grid-bg">
      <div className="w-full max-w-md rq-card p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col items-center text-center">
          <Link to="/">
            <RanqniteLogo size="lg" />
          </Link>
          <h1 className="mt-5 font-display text-2xl font-bold text-white">{t('auth.loginTitle')}</h1>
          <p className="mt-1.5 text-xs text-[#9CA3B8]">{t('auth.loginSubtitle')}</p>
        </div>

        {!isSupabaseReady && (
          <div className="mt-5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-200">
            <div className="flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
              <div>
                <p className="font-semibold">Backend Supabase pendiente de configuración</p>
                <p className="mt-0.5 text-amber-200/80">
                  Configura <code>VITE_SUPABASE_URL</code> y <code>VITE_SUPABASE_ANON_KEY</code> en <code>.env.local</code> siguiendo <code>docs/SUPABASE_SETUP.md</code> para habilitar el acceso de usuarios reales.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* OAuth Buttons */}
        <div className="mt-6 grid grid-cols-2 gap-2.5">
          <Button variant="secondary" onClick={() => handleOAuth('google')}>
            Google
          </Button>
          <Button variant="secondary" onClick={() => handleOAuth('apple')}>
            Apple
          </Button>
        </div>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#232836]" />
          <span className="text-[11px] uppercase tracking-wider text-[#7B839B]">o continúa con</span>
          <div className="h-px flex-1 bg-[#232836]" />
        </div>

        {/* Mode Toggle */}
        <div className="mb-4 grid grid-cols-2 gap-1 rounded-xl bg-[#0D0F14] p-1 border border-[#232836]">
          <button
            type="button"
            onClick={() => setMode('email')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium cursor-pointer ${
              mode === 'email' ? 'bg-[#181B23] text-white' : 'text-[#8E96AD]'
            }`}
          >
            <Mail className="h-3.5 w-3.5" /> Email
          </button>
          <button
            type="button"
            onClick={() => setMode('phone')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium cursor-pointer ${
              mode === 'phone' ? 'bg-[#181B23] text-white' : 'text-[#8E96AD]'
            }`}
          >
            <Phone className="h-3.5 w-3.5" /> Teléfono OTP
          </button>
        </div>

        {errorMsg && (
          <div className="mb-4 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-300">
            {errorMsg}
          </div>
        )}

        {mode === 'email' ? (
          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5">{t('auth.email')}</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="gamer@ranqnite.gg"
                className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3.5 text-sm text-white placeholder-[#5B6378] focus:border-[#B8FF2E]/60 focus:outline-none"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-medium text-[#CBD5E1]">{t('auth.password')}</label>
                <Link to="/forgot-password" className="text-[11px] text-[#B8FF2E] hover:underline">
                  {t('auth.forgotPassword')}
                </Link>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3.5 text-sm text-white placeholder-[#5B6378] focus:border-[#B8FF2E]/60 focus:outline-none"
              />
            </div>
            <Button type="submit" variant="primary" className="w-full" loading={loading} icon={<KeyRound className="h-4 w-4" />}>
              {t('common.signIn')}
            </Button>
          </form>
        ) : (
          <form onSubmit={handlePhoneSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5">{t('auth.phone')}</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+52 55 1234 5678"
                className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3.5 text-sm text-white placeholder-[#5B6378] focus:border-[#B8FF2E]/60 focus:outline-none"
              />
            </div>
            {otpSent && (
              <div>
                <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5">Código OTP</label>
                <input
                  type="text"
                  required
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="123456"
                  className="h-10 w-full rounded-xl border border-[#232836] bg-[#0D0F14] px-3.5 text-sm text-white focus:border-[#B8FF2E]/60 focus:outline-none"
                />
              </div>
            )}
            <Button type="submit" variant="primary" className="w-full" loading={loading}>
              {otpSent ? t('auth.verifyOtp') : t('auth.sendOtp')}
            </Button>
          </form>
        )}

        <p className="mt-6 text-center text-xs text-[#8E96AD]">
          {t('auth.noAccount')}{' '}
          <Link to="/register" className="font-semibold text-[#B8FF2E] hover:underline">
            {t('common.signUp')}
          </Link>
        </p>
      </div>
    </div>
  );
};

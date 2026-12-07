import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MailCheck } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { RanqniteLogo } from '../components/ui/RanqniteLogo';

export const ForgotPasswordPage: React.FC = () => {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);
    const res = await resetPassword(email);
    setLoading(false);
    if (!res.ok) {
      setErrorMsg(res.error ?? 'Error al enviar el enlace');
      return;
    }
    setSent(true);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#000000] px-4 py-12 rq-grid-bg">
      <div className="w-full max-w-md rq-card p-6 sm:p-8 shadow-2xl">
        <Link to="/" className="inline-block">
          <RanqniteLogo size="md" />
        </Link>
        <h1 className="mt-5 font-display text-2xl font-bold text-white">Recuperar contraseña</h1>
        <p className="mt-1.5 text-xs text-[#A1A1AA]">
          Introduce tu correo electrónico y te enviaremos un enlace seguro para restablecer tu acceso.
        </p>

        {sent ? (
          <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-200 flex items-start gap-2.5">
            <MailCheck className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
            <span>Revisa tu bandeja de entrada para restablecer tu contraseña.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {errorMsg && (
              <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-300">
                {errorMsg}
              </div>
            )}
            <div>
              <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">Correo electrónico</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="gamer@ranqnite.gg"
                className="h-10 w-full rounded-xl border border-[#222226] bg-[#08080A] px-3.5 text-sm text-white focus:border-[#FFFFFF]/60 focus:outline-none"
              />
            </div>
            <Button type="submit" variant="primary" className="w-full" loading={loading}>
              Enviar enlace de recuperación
            </Button>
          </form>
        )}

        <Link
          to="/login"
          className="mt-6 inline-flex items-center gap-1.5 text-xs text-[#A1A1AA] hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Volver al inicio de sesión
        </Link>
      </div>
    </div>
  );
};

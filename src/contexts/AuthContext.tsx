import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { Profile, UserGame } from '../types';

interface AuthResult {
  ok: boolean;
  error?: string;
  needsOnboarding?: boolean;
}

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  currentProfile: Profile | null;
  isLoading: boolean;
  isSupabaseReady: boolean;
  signInWithEmail: (email: string, password: string, captchaToken?: string) => Promise<AuthResult>;
  signUpWithEmail: (email: string, password: string, captchaToken?: string) => Promise<AuthResult>;
  signInWithOAuth: (provider: 'google' | 'apple') => Promise<AuthResult>;
  sendPhoneOtp: (phone: string, captchaToken?: string) => Promise<AuthResult>;
  verifyPhoneOtp: (phone: string, token: string) => Promise<AuthResult>;
  resetPassword: (email: string) => Promise<AuthResult>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  updateCurrentProfile: (patch: Partial<Profile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export async function fetchProfileById(userId: string): Promise<Profile | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();

  if (error || !data) return null;

  const { data: userGames } = await supabase
    .from('user_games')
    .select('*, games(slug, name)')
    .eq('user_id', userId);

  const mappedGames: UserGame[] = (userGames ?? []).map((ug: Record<string, unknown>) => {
    const g = ug.games as { slug?: string; name?: string } | null;
    return {
      id: String(ug.id),
      userId: String(ug.user_id),
      gameId: String(ug.game_id),
      gameSlug: g?.slug ?? '',
      gameName: g?.name ?? '',
      inGameRank: String(ug.in_game_rank ?? 'Unranked'),
      platform: (ug.platform as UserGame['platform']) ?? 'PC',
      isPrimary: Boolean(ug.is_primary),
      hoursPlayed: Number(ug.hours_played ?? 0),
    };
  });

  return {
    id: data.id,
    username: data.username,
    displayName: data.display_name,
    avatarUrl: data.avatar_url ?? '',
    bio: data.bio ?? '',
    region: data.region ?? 'Global',
    countryCode: data.country_code ?? 'UN',
    timezone: data.timezone ?? 'UTC',
    languages: data.languages ?? ['es'],
    platforms: data.platforms ?? ['PC'],
    playstyle: data.playstyle ?? 'competitive',
    usualSchedule: data.usual_schedule ?? '',
    micPreference: data.mic_preference ?? 'always',
    availability: data.availability ?? 'online',
    xp: data.xp ?? 0,
    level: data.level ?? 1,
    rankTier: data.rank_tier ?? 'Bronze',
    reputationScore: data.reputation_score ?? 100,
    role: data.role ?? 'user',
    isVerified: Boolean(data.is_verified),
    onboardingCompleted: Boolean(data.onboarding_completed),
    friendsCount: 0,
    followersCount: 0,
    followingCount: 0,
    postsCount: 0,
    clipsCount: 0,
    mapsCount: 0,
    badges: [],
    games: mappedGames,
    privacyRegion: data.privacy_region ?? 'public',
    privacyStats: data.privacy_stats ?? 'public',
    privacyOnlineStatus: data.privacy_online_status ?? 'public',
    createdAt: data.created_at,
  };
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [currentProfile, setCurrentProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(isSupabaseConfigured);

  const loadProfile = useCallback(async (uid: string) => {
    const prof = await fetchProfileById(uid);
    setCurrentProfile(prof);
  }, []);

  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getSession().then(async ({ data }) => {
      setSession(data.session);
      setUser(data.session?.user ?? null);
      if (data.session?.user) {
        await loadProfile(data.session.user.id);
      }
      setIsLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      if (nextSession?.user) {
        await loadProfile(nextSession.user.id);
      } else {
        setCurrentProfile(null);
      }
    });

    return () => listener.subscription.unsubscribe();
  }, [loadProfile]);

  const unconfiguredMessage =
    'Supabase no está configurado. Añade VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en .env.local (ver docs/SUPABASE_SETUP.md).';

  const signInWithEmail = async (
    email: string,
    password: string,
    captchaToken?: string
  ): Promise<AuthResult> => {
    if (!supabase) return { ok: false, error: unconfiguredMessage };
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
      options: captchaToken ? { captchaToken } : undefined,
    });
    if (error) return { ok: false, error: error.message };
    if (data.user) await loadProfile(data.user.id);
    return { ok: true };
  };

  const signUpWithEmail = async (
    email: string,
    password: string,
    captchaToken?: string
  ): Promise<AuthResult> => {
    if (!supabase) return { ok: false, error: unconfiguredMessage };
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/onboarding`,
        ...(captchaToken ? { captchaToken } : {}),
      },
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true, needsOnboarding: true };
  };

  const signInWithOAuth = async (provider: 'google' | 'apple'): Promise<AuthResult> => {
    if (!supabase) return { ok: false, error: unconfiguredMessage };
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${window.location.origin}/onboarding` },
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  };

  const sendPhoneOtp = async (phone: string, captchaToken?: string): Promise<AuthResult> => {
    if (!supabase) return { ok: false, error: unconfiguredMessage };
    const { error } = await supabase.auth.signInWithOtp({
      phone,
      options: captchaToken ? { captchaToken } : undefined,
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  };

  const verifyPhoneOtp = async (phone: string, token: string): Promise<AuthResult> => {
    if (!supabase) return { ok: false, error: unconfiguredMessage };
    const { data, error } = await supabase.auth.verifyOtp({ phone, token, type: 'sms' });
    if (error) return { ok: false, error: error.message };
    if (data.user) await loadProfile(data.user.id);
    return { ok: true, needsOnboarding: true };
  };

  const resetPassword = async (email: string): Promise<AuthResult> => {
    if (!supabase) return { ok: false, error: unconfiguredMessage };
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/login`,
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  };

  const signOut = async () => {
    if (supabase) await supabase.auth.signOut();
    setUser(null);
    setSession(null);
    setCurrentProfile(null);
  };

  const refreshProfile = useCallback(async () => {
    if (user) await loadProfile(user.id);
  }, [loadProfile, user]);

  const updateCurrentProfile = useCallback(
    async (patch: Partial<Profile>) => {
      if (!supabase || !user) return;
      const dbPatch: Record<string, unknown> = { updated_at: new Date().toISOString() };
      if (patch.username !== undefined) dbPatch.username = patch.username;
      if (patch.displayName !== undefined) dbPatch.display_name = patch.displayName;
      if (patch.bio !== undefined) dbPatch.bio = patch.bio;
      if (patch.region !== undefined) dbPatch.region = patch.region;
      if (patch.timezone !== undefined) dbPatch.timezone = patch.timezone;
      if (patch.languages !== undefined) dbPatch.languages = patch.languages;
      if (patch.platforms !== undefined) dbPatch.platforms = patch.platforms;
      if (patch.playstyle !== undefined) dbPatch.playstyle = patch.playstyle;
      if (patch.usualSchedule !== undefined) dbPatch.usual_schedule = patch.usualSchedule;
      if (patch.micPreference !== undefined) dbPatch.mic_preference = patch.micPreference;
      if (patch.availability !== undefined) dbPatch.availability = patch.availability;
      if (patch.privacyRegion !== undefined) dbPatch.privacy_region = patch.privacyRegion;
      if (patch.privacyStats !== undefined) dbPatch.privacy_stats = patch.privacyStats;
      if (patch.privacyOnlineStatus !== undefined) dbPatch.privacy_online_status = patch.privacyOnlineStatus;
      if (patch.onboardingCompleted !== undefined) dbPatch.onboarding_completed = patch.onboardingCompleted;

      await supabase.from('profiles').upsert({ id: user.id, ...dbPatch });
      await loadProfile(user.id);
    },
    [loadProfile, user]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        currentProfile,
        isLoading,
        isSupabaseReady: isSupabaseConfigured,
        signInWithEmail,
        signUpWithEmail,
        signInWithOAuth,
        sendPhoneOtp,
        verifyPhoneOtp,
        resetPassword,
        signOut,
        refreshProfile,
        updateCurrentProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

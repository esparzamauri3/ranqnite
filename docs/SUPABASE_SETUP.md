# Configuración de Supabase para Ranqnite

Esta guía explica cómo conectar **Ranqnite** con tu proyecto real de Supabase para habilitar autenticación, base de datos PostgreSQL, Storage y Realtime.

## 1. Variables de entorno

1. Copia `.env.example` a `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Completa los valores desde **Supabase Dashboard > Project Settings > API**:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_APP_URL` (ej. `http://localhost:5173` en desarrollo o tu dominio en producción)

> **Importante:** Nunca expongas `service_role` en el frontend. Todas las operaciones sensibles de XP y moderación se validan mediante funciones RPC (`award_experience`) y políticas RLS en PostgreSQL.

## 2. Migraciones SQL

Ejecuta el archivo [`supabase/migrations/001_initial_schema.sql`](../supabase/migrations/001_initial_schema.sql) desde el **SQL Editor** de Supabase o mediante Supabase CLI:

```bash
supabase db push
```

## 3. Proveedores de Autenticación (Supabase Auth)

En **Authentication > Providers**, configura:

- **Email / Password:** Habilitado por defecto. Configura las URLs de redirección en **URL Configuration** (`VITE_APP_URL/onboarding`, `VITE_APP_URL/reset-password`).
- **Google OAuth:** Crea credenciales OAuth 2.0 en Google Cloud Console, añade el Client ID y Client Secret en Supabase, y configura la Callback URL de Supabase.
- **Apple OAuth:** Requiere Apple Developer Account (Service ID, Key ID, Team ID y Private Key `.p8`) configurados en Supabase.
- **Teléfono (OTP):** Configura un proveedor SMS en Supabase (Twilio, MessageBird, Vonage o Textlocal) y habilita **Phone Auth**.

## 4. Realtime

Para mensajería y notificaciones en tiempo real, activa **Realtime** en **Database > Replication** para las tablas:
- `messages`
- `notifications`
- `squads`

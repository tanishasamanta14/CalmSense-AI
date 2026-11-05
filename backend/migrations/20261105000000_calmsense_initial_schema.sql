-- ============================================================================
-- CalmSense AI - Initial Schema Migration
-- Version: 20261105000000
-- Description: Core schema for CalmSense AI:
--   1. public.profiles (extends auth.users with display name, avatar, preferences)
--   2. public.assessments (multimodal reflective journal & vocal exploration sessions)
--   3. public.exercise_sessions (somatic regulation & box breathing logs)
--   4. public.analytics_snapshots (aggregated calm trends & session counts)
--   5. public.companion_messages (dialogue history with CalmSense AI Companion)
--
-- Security & Hardening:
--   - Strict Row Level Security (RLS) enabled on all tables
--   - Performance-optimized policies using (SELECT auth.uid()) = user_id
--   - Privilege Escalation Guard: BEFORE UPDATE trigger blocks any modification to "role" or "id"
--   - Safe profile provisioning on auth.users signup (SECURITY DEFINER with fixed search_path = '')
--   - Foreign key B-tree indexes on every relationship column
--   - Non-clinical design: separates user reflection notes from AI-generated exploratory scores
-- ============================================================================

-- Enable pgcrypto extension for cryptographic utilities
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. Helper & Guard Trigger Function: protect_profile_fields()
-- Automatically updates updated_at and strictly prevents users from modifying
-- privileged fields ('role') or immutable identifiers ('id') on INSERT or UPDATE.
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.protect_profile_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    -- Ensure newly inserted profiles always default to 'member' if client attempts elevation
    IF NEW.role IS NULL OR NEW.role <> 'member' THEN
      NEW.role := 'member';
    END IF;
  ELSIF TG_OP = 'UPDATE' THEN
    -- Strict Privilege Guard: prevent standard users from elevating their role
    IF NEW.role IS DISTINCT FROM OLD.role THEN
      RAISE EXCEPTION 'Privileged field "role" cannot be modified.';
    END IF;

    -- Identity Guard: prevent changing the primary key reference to auth.users
    IF NEW.id IS DISTINCT FROM OLD.id THEN
      RAISE EXCEPTION 'Primary key identifier "id" is immutable.';
    END IF;

    -- Timestamp update
    NEW.updated_at := pg_catalog.now();
  END IF;

  RETURN NEW;
END;
$$;

-- Revoke direct execution from public/anon/authenticated (called only via triggers)
REVOKE EXECUTE ON FUNCTION public.protect_profile_fields() FROM PUBLIC;

-- ----------------------------------------------------------------------------
-- 2. General Helper Function: set_updated_at()
-- Automatically updates updated_at on other timestamped tables.
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at := pg_catalog.now();
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.set_updated_at() FROM PUBLIC;

-- ============================================================================
-- 3. TABLE: public.profiles
-- Linked 1:1 with auth.users. Stores non-sensitive user identity and settings.
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  full_name TEXT,
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('member', 'admin', 'guest')),
  avatar_url TEXT,
  current_streak_days INTEGER NOT NULL DEFAULT 0 CHECK (current_streak_days >= 0),
  preferences JSONB NOT NULL DEFAULT '{
    "camera_analysis": true,
    "voice_analysis": true,
    "email_notifications": false,
    "reminders": true,
    "daily_checkin_reminder": true,
    "audio_guidance_voice": "Serene Wave"
  }'::jsonb,
  emergency_contacts JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.profiles IS 'User profiles linked to auth.users. Stores display info, client preferences, and optional emergency contacts.';

-- Index for searching/sorting profiles
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);

-- Attach privilege protection & updated_at trigger
CREATE OR REPLACE TRIGGER trg_profiles_protect_fields
  BEFORE INSERT OR UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.protect_profile_fields();

-- RLS: public.profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "profiles_select_own"
  ON public.profiles
  FOR SELECT
  TO authenticated
  USING (id = (SELECT auth.uid()));

CREATE POLICY "profiles_update_own"
  ON public.profiles
  FOR UPDATE
  TO authenticated
  USING (id = (SELECT auth.uid()))
  WITH CHECK (id = (SELECT auth.uid()));

CREATE POLICY "profiles_insert_own"
  ON public.profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (
    id = (SELECT auth.uid()) AND
    (role = 'member')
  );

-- ============================================================================
-- 4. Automatic Profile Creation Trigger on auth.users
-- Automatically provisions a public.profiles row upon verified signup.
-- ============================================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (
    id,
    email,
    full_name,
    avatar_url,
    created_at,
    updated_at
  )
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', ''),
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', ''),
    pg_catalog.now(),
    pg_catalog.now()
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- ============================================================================
-- 5. TABLE: public.assessments
-- Records self-reflection check-ins (text journal prompts, vocal expression).
-- AI-generated metrics are explicitly marked as exploratory/non-clinical.
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  modality TEXT NOT NULL CHECK (modality IN ('text', 'voice', 'multimodal')),
  -- User-provided reflective content
  reflection_notes TEXT,
  -- AI-generated exploratory scores (clearly demarcated non-diagnostic values)
  overall_calm_score INTEGER CHECK (overall_calm_score BETWEEN 0 AND 100),
  status_level TEXT CHECK (status_level IN ('Grounded', 'Moderate Calm', 'Mild Tension', 'Elevated Tension')),
  summary TEXT,
  signals JSONB NOT NULL DEFAULT '[]'::jsonb,
  recommended_interventions JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_exploratory BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.assessments IS 'Self-reflection sessions across text and voice. Scores are strictly non-clinical exploratory indicators.';

-- Indexes for fast timeline queries
CREATE INDEX IF NOT EXISTS idx_assessments_user_id ON public.assessments(user_id);
CREATE INDEX IF NOT EXISTS idx_assessments_user_created ON public.assessments(user_id, created_at DESC);

-- RLS: public.assessments
ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "assessments_select_own"
  ON public.assessments
  FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

CREATE POLICY "assessments_insert_own"
  ON public.assessments
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "assessments_update_own"
  ON public.assessments
  FOR UPDATE
  TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "assessments_delete_own"
  ON public.assessments
  FOR DELETE
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

-- ============================================================================
-- 6. TABLE: public.exercise_sessions
-- Tracks completed somatic calming exercises (e.g., Box Breathing, 5-4-3-2-1).
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.exercise_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  exercise_id TEXT NOT NULL,
  exercise_title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Breathing', 'Mindfulness', 'Somatic', 'Cognitive')),
  duration_seconds INTEGER NOT NULL DEFAULT 0 CHECK (duration_seconds >= 0),
  cycles_completed INTEGER NOT NULL DEFAULT 0 CHECK (cycles_completed >= 0),
  pre_session_rating INTEGER CHECK (pre_session_rating BETWEEN 1 AND 10),
  post_session_rating INTEGER CHECK (post_session_rating BETWEEN 1 AND 10),
  completed BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.exercise_sessions IS 'Guided breathwork and somatic exercise sessions with pacing and rating feedback.';

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_exercise_sessions_user_id ON public.exercise_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_exercise_sessions_user_created ON public.exercise_sessions(user_id, created_at DESC);

-- RLS: public.exercise_sessions
ALTER TABLE public.exercise_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "exercise_sessions_select_own"
  ON public.exercise_sessions
  FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

CREATE POLICY "exercise_sessions_insert_own"
  ON public.exercise_sessions
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "exercise_sessions_update_own"
  ON public.exercise_sessions
  FOR UPDATE
  TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "exercise_sessions_delete_own"
  ON public.exercise_sessions
  FOR DELETE
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

-- ============================================================================
-- 7. TABLE: public.analytics_snapshots
-- Aggregated daily/weekly trend metrics for the user dashboard.
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.analytics_snapshots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  snapshot_date DATE NOT NULL DEFAULT CURRENT_DATE,
  period_type TEXT NOT NULL DEFAULT 'daily' CHECK (period_type IN ('daily', 'weekly', 'monthly')),
  calm_score INTEGER CHECK (calm_score BETWEEN 0 AND 100),
  somatic_ease_score INTEGER CHECK (somatic_ease_score BETWEEN 0 AND 100),
  cognitive_clarity_score INTEGER CHECK (cognitive_clarity_score BETWEEN 0 AND 100),
  sessions_completed INTEGER NOT NULL DEFAULT 0 CHECK (sessions_completed >= 0),
  breathing_minutes INTEGER NOT NULL DEFAULT 0 CHECK (breathing_minutes >= 0),
  dominant_state TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_user_snapshot_period UNIQUE (user_id, snapshot_date, period_type)
);

COMMENT ON TABLE public.analytics_snapshots IS 'Aggregated trend snapshots powering the Calm Index trends and weekly breakdown charts.';

-- Indexes for fast analytics retrieval
CREATE INDEX IF NOT EXISTS idx_analytics_snapshots_user_id ON public.analytics_snapshots(user_id);
CREATE INDEX IF NOT EXISTS idx_analytics_snapshots_user_date ON public.analytics_snapshots(user_id, snapshot_date DESC);

-- RLS: public.analytics_snapshots
ALTER TABLE public.analytics_snapshots ENABLE ROW LEVEL SECURITY;

CREATE POLICY "analytics_snapshots_select_own"
  ON public.analytics_snapshots
  FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

CREATE POLICY "analytics_snapshots_insert_own"
  ON public.analytics_snapshots
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "analytics_snapshots_update_own"
  ON public.analytics_snapshots
  FOR UPDATE
  TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "analytics_snapshots_delete_own"
  ON public.analytics_snapshots
  FOR DELETE
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

-- ============================================================================
-- 8. TABLE: public.companion_messages
-- Stores dialogue turns with the AI Wellness Companion for reflective continuity.
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.companion_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
  content TEXT NOT NULL,
  suggested_action TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.companion_messages IS 'Conversational history with the CalmSense AI Companion for self-reflection continuity.';

-- Indexes for message order
CREATE INDEX IF NOT EXISTS idx_companion_messages_user_id ON public.companion_messages(user_id);
CREATE INDEX IF NOT EXISTS idx_companion_messages_user_created ON public.companion_messages(user_id, created_at ASC);

-- RLS: public.companion_messages
ALTER TABLE public.companion_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "companion_messages_select_own"
  ON public.companion_messages
  FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

CREATE POLICY "companion_messages_insert_own"
  ON public.companion_messages
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "companion_messages_update_own"
  ON public.companion_messages
  FOR UPDATE
  TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "companion_messages_delete_own"
  ON public.companion_messages
  FOR DELETE
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

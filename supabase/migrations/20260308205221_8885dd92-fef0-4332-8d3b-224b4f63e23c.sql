
-- Drop ALL existing RESTRICTIVE policies and recreate as PERMISSIVE

-- === ADS ===
DROP POLICY IF EXISTS "Anyone can view active ads" ON public.ads;
DROP POLICY IF EXISTS "Users view own ads" ON public.ads;
DROP POLICY IF EXISTS "Admins manage all ads" ON public.ads;
DROP POLICY IF EXISTS "Anyone can insert ads" ON public.ads;

CREATE POLICY "Anyone can view active ads" ON public.ads FOR SELECT USING (status = 'active');
CREATE POLICY "Users view own ads" ON public.ads FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Admins manage all ads" ON public.ads FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Anyone can insert ads" ON public.ads FOR INSERT WITH CHECK (company_name IS NOT NULL AND email IS NOT NULL AND url IS NOT NULL);

-- === AUDIT_LOG ===
DROP POLICY IF EXISTS "Admins view all audit" ON public.audit_log;
DROP POLICY IF EXISTS "Users insert own audit" ON public.audit_log;
DROP POLICY IF EXISTS "Users view own audit" ON public.audit_log;

CREATE POLICY "Admins view all audit" ON public.audit_log FOR SELECT USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Users insert own audit" ON public.audit_log FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users view own audit" ON public.audit_log FOR SELECT USING (auth.uid() = user_id);

-- === COMPANY_CONTACTS ===
DROP POLICY IF EXISTS "Users manage own contacts" ON public.company_contacts;

CREATE POLICY "Users manage own contacts" ON public.company_contacts FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- === JOBS ===
DROP POLICY IF EXISTS "Anyone can view active jobs" ON public.jobs;
DROP POLICY IF EXISTS "Users manage own jobs" ON public.jobs;
DROP POLICY IF EXISTS "Admins view all jobs" ON public.jobs;

CREATE POLICY "Anyone can view active jobs" ON public.jobs FOR SELECT USING (status = 'active');
CREATE POLICY "Users manage own jobs" ON public.jobs FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins view all jobs" ON public.jobs FOR SELECT USING (has_role(auth.uid(), 'admin'::app_role));

-- === PLATFORM_CONFIG ===
DROP POLICY IF EXISTS "Anyone can read config" ON public.platform_config;
DROP POLICY IF EXISTS "Admins manage config" ON public.platform_config;

CREATE POLICY "Anyone can read config" ON public.platform_config FOR SELECT USING (true);
CREATE POLICY "Admins manage config" ON public.platform_config FOR ALL USING (has_role(auth.uid(), 'admin'::app_role)) WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- === PROFILES ===
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Admins view all profiles" ON public.profiles;

CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Admins view all profiles" ON public.profiles FOR SELECT USING (has_role(auth.uid(), 'admin'::app_role));

-- === REFERRALS ===
DROP POLICY IF EXISTS "Candidates view own referrals" ON public.referrals;
DROP POLICY IF EXISTS "Candidates create referrals" ON public.referrals;
DROP POLICY IF EXISTS "Job owners view referrals" ON public.referrals;
DROP POLICY IF EXISTS "Job owners update referrals" ON public.referrals;
DROP POLICY IF EXISTS "Admins view all referrals" ON public.referrals;

CREATE POLICY "Candidates view own referrals" ON public.referrals FOR SELECT USING (auth.uid() = candidate_id);
CREATE POLICY "Candidates create referrals" ON public.referrals FOR INSERT WITH CHECK (auth.uid() = candidate_id);
CREATE POLICY "Job owners view referrals" ON public.referrals FOR SELECT USING (EXISTS (SELECT 1 FROM jobs WHERE jobs.id = referrals.job_id AND jobs.user_id = auth.uid()));
CREATE POLICY "Job owners update referrals" ON public.referrals FOR UPDATE USING (EXISTS (SELECT 1 FROM jobs WHERE jobs.id = referrals.job_id AND jobs.user_id = auth.uid()));
CREATE POLICY "Admins view all referrals" ON public.referrals FOR SELECT USING (has_role(auth.uid(), 'admin'::app_role));

-- === USER_ROLES ===
DROP POLICY IF EXISTS "Users can view own roles" ON public.user_roles;
DROP POLICY IF EXISTS "Admins manage roles" ON public.user_roles;

CREATE POLICY "Users can view own roles" ON public.user_roles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Admins manage roles" ON public.user_roles FOR ALL USING (has_role(auth.uid(), 'admin'::app_role)) WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

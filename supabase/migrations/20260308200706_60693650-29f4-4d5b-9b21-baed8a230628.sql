-- Fix 1: Add RLS policies to user_roles table
CREATE POLICY "Users can view own roles" ON public.user_roles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Admins can manage roles" ON public.user_roles FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Fix 2: Replace overly permissive ads INSERT policy
DROP POLICY "Anyone can insert ads" ON public.ads;
CREATE POLICY "Authenticated or anon can insert ads" ON public.ads FOR INSERT WITH CHECK (
  company_name IS NOT NULL AND email IS NOT NULL AND url IS NOT NULL
);
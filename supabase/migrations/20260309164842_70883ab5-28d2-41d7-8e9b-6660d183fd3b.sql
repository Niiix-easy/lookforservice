
-- Table for candidate interest posts (vagas de interesse)
CREATE TABLE public.candidate_interests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  category text NOT NULL,
  city text NOT NULL,
  description text DEFAULT '',
  pay_type text DEFAULT 'monthly',
  pay_value numeric DEFAULT 0,
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.candidate_interests ENABLE ROW LEVEL SECURITY;

-- Candidates manage their own interests
CREATE POLICY "Users manage own interests" ON public.candidate_interests
  FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Anyone can view active interests (public listing for companies)
CREATE POLICY "Anyone can view active interests" ON public.candidate_interests
  FOR SELECT TO public
  USING (status = 'active');

-- Admins manage all interests
CREATE POLICY "Admins manage all interests" ON public.candidate_interests
  FOR ALL TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));


-- Auto-assign admin role to specific email on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, profile_type)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'profile_type', 'candidate'));
  
  -- Auto-assign admin role for specific email
  IF NEW.email = 'neersoftwarebr@gmail.com' THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin');
  ELSE
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'user');
  END IF;
  
  RETURN NEW;
END;
$$;

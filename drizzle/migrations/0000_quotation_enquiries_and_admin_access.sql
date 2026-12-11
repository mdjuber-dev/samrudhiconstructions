CREATE TYPE public.app_role AS ENUM ('admin');
CREATE TYPE public.enquiry_status AS ENUM ('New', 'Contacted', 'Quotation Sent', 'Converted', 'Closed');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read their own assigned roles"
  ON public.user_roles FOR SELECT TO authenticated
  USING ((select auth.uid()) = user_id);

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  );
$$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

CREATE TABLE public.quotation_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code text NOT NULL UNIQUE,
  submission_key uuid NOT NULL UNIQUE,
  name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 2 AND 100),
  phone text NOT NULL CHECK (
    char_length(btrim(phone)) BETWEEN 10 AND 24
    AND btrim(phone) ~ '^[+0-9(). -]+$'
    AND char_length(regexp_replace(phone, '[^0-9]', '', 'g')) BETWEEN 10 AND 15
  ),
  email text NOT NULL CHECK (
    char_length(btrim(email)) <= 254
    AND btrim(email) ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'
  ),
  location text NOT NULL CHECK (char_length(btrim(location)) BETWEEN 2 AND 120),
  plot_size text NOT NULL CHECK (char_length(btrim(plot_size)) BETWEEN 1 AND 80),
  construction_type text NOT NULL CHECK (construction_type IN (
    'residential', 'rental', 'commercial', 'turnkey', 'excavation',
    'ready-mix-concrete', 'layout-development', 'renovation', 'other'
  )),
  floors text NOT NULL CHECK (floors IN ('1', '2', '3', '4', '5+', 'undecided')),
  estimated_budget numeric(12, 2) CHECK (estimated_budget IS NULL OR estimated_budget BETWEEN 0 AND 1000000000),
  status public.enquiry_status NOT NULL DEFAULT 'New',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.quotation_enquiries TO authenticated;
GRANT UPDATE (status) ON public.quotation_enquiries TO authenticated;
GRANT ALL ON public.quotation_enquiries TO service_role;
ALTER TABLE public.quotation_enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Administrators can view quotation enquiries"
  ON public.quotation_enquiries FOR SELECT TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));
CREATE POLICY "Administrators can update enquiry status"
  ON public.quotation_enquiries FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));
CREATE INDEX quotation_enquiries_created_at_idx ON public.quotation_enquiries (created_at DESC);

CREATE OR REPLACE FUNCTION public.submit_quotation_enquiry(
  p_submission_key uuid,
  p_name text,
  p_phone text,
  p_email text,
  p_location text,
  p_plot_size text,
  p_construction_type text,
  p_floors text,
  p_estimated_budget numeric
)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_reference_code text;
BEGIN
  IF p_submission_key IS NULL
    OR p_name IS NULL OR char_length(btrim(p_name)) NOT BETWEEN 2 AND 100
    OR p_phone IS NULL OR char_length(btrim(p_phone)) NOT BETWEEN 10 AND 24
    OR btrim(p_phone) !~ '^[+0-9(). -]+$'
    OR char_length(regexp_replace(coalesce(p_phone, ''), '[^0-9]', '', 'g')) NOT BETWEEN 10 AND 15
    OR p_email IS NULL OR char_length(btrim(p_email)) > 254
    OR btrim(p_email) !~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'
    OR p_location IS NULL OR char_length(btrim(p_location)) NOT BETWEEN 2 AND 120
    OR p_plot_size IS NULL OR char_length(btrim(p_plot_size)) NOT BETWEEN 1 AND 80
    OR p_construction_type IS NULL OR p_construction_type NOT IN (
      'residential', 'rental', 'commercial', 'turnkey', 'excavation',
      'ready-mix-concrete', 'layout-development', 'renovation', 'other'
    )
    OR p_floors IS NULL OR p_floors NOT IN ('1', '2', '3', '4', '5+', 'undecided')
    OR (p_estimated_budget IS NOT NULL AND p_estimated_budget NOT BETWEEN 0 AND 1000000000)
  THEN
    RAISE EXCEPTION 'Invalid quotation enquiry details' USING ERRCODE = '22023';
  END IF;

  SELECT reference_code INTO v_reference_code
  FROM public.quotation_enquiries
  WHERE submission_key = p_submission_key;
  IF FOUND THEN
    RETURN v_reference_code;
  END IF;

  v_reference_code := 'SAM-' || to_char(clock_timestamp() AT TIME ZONE 'UTC', 'YYYYMMDD') || '-'
    || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12));

  INSERT INTO public.quotation_enquiries (
    reference_code, submission_key, name, phone, email, location, plot_size,
    construction_type, floors, estimated_budget
  ) VALUES (
    v_reference_code, p_submission_key, btrim(p_name), btrim(p_phone), lower(btrim(p_email)),
    btrim(p_location), btrim(p_plot_size), p_construction_type, p_floors, p_estimated_budget
  ) ON CONFLICT (submission_key) DO NOTHING;

  IF NOT FOUND THEN
    SELECT reference_code INTO v_reference_code
    FROM public.quotation_enquiries
    WHERE submission_key = p_submission_key;
  END IF;

  RETURN v_reference_code;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.submit_quotation_enquiry(uuid, text, text, text, text, text, text, text, numeric) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.submit_quotation_enquiry(uuid, text, text, text, text, text, text, text, numeric) TO anon, authenticated;
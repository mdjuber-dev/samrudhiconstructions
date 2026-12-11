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
AS $function$
DECLARE
  v_reference_code text;
  v_duplicate_key text;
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

  v_duplicate_key := md5(concat_ws(
    chr(31),
    lower(btrim(p_name)),
    regexp_replace(p_phone, '[^0-9]', '', 'g'),
    lower(btrim(p_email)),
    lower(btrim(p_location)),
    lower(btrim(p_plot_size)),
    p_construction_type,
    p_floors,
    coalesce(p_estimated_budget::numeric(12, 2)::text, '<null>')
  ));
  PERFORM pg_advisory_xact_lock(hashtextextended(v_duplicate_key, 0));

  SELECT reference_code INTO v_reference_code
  FROM public.quotation_enquiries
  WHERE lower(btrim(name)) = lower(btrim(p_name))
    AND regexp_replace(phone, '[^0-9]', '', 'g') = regexp_replace(p_phone, '[^0-9]', '', 'g')
    AND lower(btrim(email)) = lower(btrim(p_email))
    AND lower(btrim(location)) = lower(btrim(p_location))
    AND lower(btrim(plot_size)) = lower(btrim(p_plot_size))
    AND construction_type = p_construction_type
    AND floors = p_floors
    AND estimated_budget IS NOT DISTINCT FROM p_estimated_budget
    AND created_at >= now() - interval '10 minutes'
  ORDER BY created_at DESC
  LIMIT 1;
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
$function$;

REVOKE ALL ON FUNCTION public.submit_quotation_enquiry(uuid, text, text, text, text, text, text, text, numeric) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_quotation_enquiry(uuid, text, text, text, text, text, text, text, numeric) TO service_role;
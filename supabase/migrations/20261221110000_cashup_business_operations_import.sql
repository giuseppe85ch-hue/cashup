-- CASHUP Business Operations cloud import foundation.
-- Extends the existing owner-scoped module workspace; no production activation here.
-- Imports only private drafts, never overwrites an existing local source identity.
insert into public.cashup_ecosystem_modules
  (module_key,title,sector,description,route_path,status,capabilities,sort_order)
values
  ('merchant','Merchant Studio','commerce','Private merchant catalogue, leads, quotes and campaign drafts.','/ecosystem/merchant-studio.html','planned','["catalog","leads","quotes","campaigns"]'::jsonb,510),
  ('deals','Deals Desk','commerce','Private deal and partner-funded cashback drafts.','/ecosystem/deals-desk.html','planned','["deals","partner_cashback"]'::jsonb,520),
  ('commerce','Commerce Desk','commerce','Private listing, store, auction, offer and service drafts.','/ecosystem/commerce-desk.html','planned','["listings","stores","auctions","offers"]'::jsonb,530),
  ('affiliate','Affiliate Operations','commerce','Private affiliate partner, program and conversion records.','/ecosystem/affiliate-operations-hub.html','planned','["partners","programs","conversion_reports"]'::jsonb,540),
  ('sponsored','Sponsored Placement','marketing','Private sponsored campaign plans and budgets.','/ecosystem/sponsored-placement-manager.html','planned','["campaign_plans","budgets"]'::jsonb,550),
  ('publisher','Publisher Revenue','marketing','Private declared publisher revenue and cost records.','/ecosystem/publisher-revenue-dashboard.html','planned','["revenue_reports","cost_reports"]'::jsonb,560),
  ('feed','Merchant Feed Optimizer','commerce','Private product feed records and quality checks.','/ecosystem/merchant-feed-optimizer.html','planned','["feed_items","quality_checks"]'::jsonb,570),
  ('measurement','Campaign Measurement','marketing','Private campaign measurement reports and metrics.','/ecosystem/campaign-measurement-studio.html','planned','["measurement_reports"]'::jsonb,580),
  ('pipeline','Partner Sales Pipeline','business','Private partner and sales opportunity records.','/ecosystem/partner-sales-pipeline.html','planned','["partners","opportunities"]'::jsonb,590),
  ('ip','Creator Rights & Revenue','creator','Private intellectual property, licence and royalty drafts.','/ecosystem/creator-rights-revenue-studio.html','planned','["ip_assets","licences","royalty_reports"]'::jsonb,600)
on conflict (module_key) do update set
  title=excluded.title,sector=excluded.sector,description=excluded.description,
  route_path=excluded.route_path,capabilities=excluded.capabilities,
  sort_order=excluded.sort_order,updated_at=now();

create or replace function public.cashup_import_business_operation_record(
  p_module_key text,
  p_source_local_id text,
  p_record_type text,
  p_title text,
  p_description text default '',
  p_payload jsonb default '{}'::jsonb
) returns jsonb
language plpgsql
security invoker
set search_path = public, pg_temp
as $$
declare
  current_user_id uuid := auth.uid();
  inserted_id uuid;
  existing public.cashup_module_records%rowtype;
  clean_description text := coalesce(p_description,'');
  clean_payload jsonb := coalesce(p_payload,'{}'::jsonb);
begin
  if current_user_id is null then raise exception 'Authentication required'; end if;
  if p_module_key is null or p_module_key not in
    ('merchant','seller','deals','commerce','affiliate','sponsored','publisher','feed','measurement','pipeline','ip') then
    raise exception 'Unsupported Business Operations module';
  end if;
  if p_source_local_id is null or char_length(p_source_local_id) not between 1 and 128 then
    raise exception 'Invalid local source ID';
  end if;
  if p_record_type is null or p_record_type !~ '^[a-z][a-z0-9_-]{1,63}$' then
    raise exception 'Invalid record type';
  end if;
  if p_title is null or char_length(btrim(p_title)) not between 1 and 180 then
    raise exception 'Invalid title';
  end if;
  if char_length(clean_description)>5000 then raise exception 'Description too long'; end if;
  if jsonb_typeof(clean_payload)<>'object' or pg_column_size(clean_payload)>262144 then
    raise exception 'Payload must be an object no larger than 256 KiB';
  end if;

  insert into public.cashup_module_records(
    module_key,owner_user_id,record_type,title,description,status,visibility,
    payload,source_local_id
  ) values (
    p_module_key,current_user_id,p_record_type,btrim(p_title),clean_description,
    'draft','private',clean_payload,p_source_local_id
  )
  on conflict (owner_user_id,module_key,source_local_id)
    where source_local_id is not null
    do nothing
  returning id into inserted_id;

  if inserted_id is not null then
    return jsonb_build_object('ok',true,'imported',true,'conflict',false,'record_id',inserted_id);
  end if;

  select * into existing from public.cashup_module_records
    where owner_user_id=current_user_id
      and module_key=p_module_key
      and source_local_id=p_source_local_id
    for update;
  if not found then raise exception 'Import identity conflict could not be resolved'; end if;

  return jsonb_build_object(
    'ok',true,'imported',false,
    'conflict',(existing.title is distinct from btrim(p_title)
      or existing.description is distinct from clean_description
      or existing.record_type is distinct from p_record_type
      or existing.payload is distinct from clean_payload),
    'record_id',existing.id,
    'existing_status',existing.status
  );
end;
$$;
revoke all on function public.cashup_import_business_operation_record(text,text,text,text,text,jsonb) from public,anon;
grant execute on function public.cashup_import_business_operation_record(text,text,text,text,text,jsonb) to authenticated;

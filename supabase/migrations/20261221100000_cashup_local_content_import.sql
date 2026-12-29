-- CASHUP explicit, idempotent local-draft import into the authenticated user's cloud workspace.
-- Additive migration. Cloud import stays unavailable until this migration is deployed.
alter table public.cashup_module_records
  add column if not exists source_local_id text;
do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname='cashup_module_records_source_local_id_check'
      and conrelid='public.cashup_module_records'::regclass
  ) then
    alter table public.cashup_module_records
      add constraint cashup_module_records_source_local_id_check
      check (source_local_id is null or char_length(source_local_id) between 1 and 128);
  end if;
end $$;
create unique index if not exists cashup_module_records_local_source_uidx
  on public.cashup_module_records(owner_user_id,module_key,source_local_id)
  where source_local_id is not null;

create or replace function public.cashup_import_local_module_record(
  p_module_key text,
  p_source_local_id text,
  p_record_type text,
  p_title text,
  p_description text default ''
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
begin
  if current_user_id is null then raise exception 'Authentication required'; end if;
  if p_module_key is null or p_module_key !~ '^[a-z0-9][a-z0-9_-]{1,79}$' then
    raise exception 'Invalid module key';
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

  insert into public.cashup_module_records(
    module_key,owner_user_id,record_type,title,description,status,visibility,
    payload,source_local_id
  ) values (
    p_module_key,current_user_id,p_record_type,btrim(p_title),clean_description,
    'draft','private','{}'::jsonb,p_source_local_id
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
  if not found then raise exception 'Local import conflict could not be resolved'; end if;

  return jsonb_build_object(
    'ok',true,'imported',false,
    'conflict',(existing.title<>btrim(p_title)
      or existing.description<>clean_description
      or existing.record_type<>p_record_type),
    'record_id',existing.id,
    'existing_status',existing.status
  );
end;
$$;
revoke all on function public.cashup_import_local_module_record(text,text,text,text,text) from public,anon;
grant execute on function public.cashup_import_local_module_record(text,text,text,text,text) to authenticated;

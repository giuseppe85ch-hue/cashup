-- CASHUP shared content governance: immutable revisions and moderator-only decisions.
-- Additive migration. Apply to staging first; do not deploy to production without approval.
create table if not exists public.cashup_module_record_versions (
  id bigint generated always as identity primary key,
  record_id uuid not null,
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  module_key text not null,
  version_no bigint not null check (version_no > 0),
  operation text not null check (operation in ('insert','update','delete')),
  actor_user_id uuid references auth.users(id) on delete set null,
  snapshot jsonb not null check (jsonb_typeof(snapshot)='object'),
  created_at timestamptz not null default now(),
  unique(record_id,version_no)
);
create index if not exists cashup_module_record_versions_owner_idx
  on public.cashup_module_record_versions(owner_user_id,module_key,record_id,version_no desc);

create table if not exists public.cashup_module_moderation_events (
  id bigint generated always as identity primary key,
  record_id uuid not null,
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  module_key text not null,
  moderator_user_id uuid references auth.users(id) on delete set null,
  decision text not null check (decision in ('approve','reject','pause')),
  resulting_status text not null check (resulting_status in ('published','archived','paused')),
  resulting_visibility text not null check (resulting_visibility in ('public','unlisted','private')),
  reason text not null default '' check (char_length(reason) <= 1000),
  created_at timestamptz not null default now()
);
create index if not exists cashup_module_moderation_events_owner_idx
  on public.cashup_module_moderation_events(owner_user_id,created_at desc);
create index if not exists cashup_module_moderation_events_record_idx
  on public.cashup_module_moderation_events(record_id,created_at desc);

alter table public.cashup_module_record_versions enable row level security;
alter table public.cashup_module_moderation_events enable row level security;
drop policy if exists "module record versions owner read" on public.cashup_module_record_versions;
create policy "module record versions owner read"
  on public.cashup_module_record_versions for select to authenticated
  using (owner_user_id=auth.uid());
drop policy if exists "module moderation events owner read" on public.cashup_module_moderation_events;
create policy "module moderation events owner read"
  on public.cashup_module_moderation_events for select to authenticated
  using (owner_user_id=auth.uid());

revoke all on public.cashup_module_record_versions from anon,authenticated;
revoke all on public.cashup_module_moderation_events from anon,authenticated;
grant select on public.cashup_module_record_versions to authenticated;
grant select on public.cashup_module_moderation_events to authenticated;
grant all on public.cashup_module_record_versions to service_role;
grant all on public.cashup_module_moderation_events to service_role;

create or replace function public.cashup_module_record_capture_version()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  row_data jsonb;
  record_uuid uuid;
  owner_uuid uuid;
  module_text text;
  next_version bigint;
  operation_text text;
begin
  -- Account deletion cascades must not attempt to create a new history row
  -- for an auth.users record that is already being removed.
  if tg_op='DELETE' and not exists(select 1 from auth.users where id=old.owner_user_id) then
    return old;
  end if;
  if tg_op='DELETE' then
    row_data := to_jsonb(old);
    record_uuid := old.id;
    owner_uuid := old.owner_user_id;
    module_text := old.module_key;
    operation_text := 'delete';
  else
    row_data := to_jsonb(new);
    record_uuid := new.id;
    owner_uuid := new.owner_user_id;
    module_text := new.module_key;
    operation_text := lower(tg_op);
  end if;
  perform pg_advisory_xact_lock(hashtextextended(record_uuid::text,0));
  select coalesce(max(version_no),0)+1 into next_version
    from public.cashup_module_record_versions where record_id=record_uuid;
  insert into public.cashup_module_record_versions(
    record_id,owner_user_id,module_key,version_no,operation,actor_user_id,snapshot
  ) values (
    record_uuid,owner_uuid,module_text,next_version,operation_text,auth.uid(),row_data
  );
  if tg_op='DELETE' then return old; end if;
  return new;
end;
$$;
revoke all on function public.cashup_module_record_capture_version() from public,anon,authenticated;
drop trigger if exists cashup_module_record_capture_version on public.cashup_module_records;
create trigger cashup_module_record_capture_version
after insert or update or delete on public.cashup_module_records
for each row execute function public.cashup_module_record_capture_version();

create or replace function public.cashup_moderate_module_record(
  p_record_id uuid,
  p_decision text,
  p_reason text default '',
  p_visibility text default 'public',
  p_moderator_user_id uuid default null
) returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  target public.cashup_module_records%rowtype;
  next_status text;
  next_visibility text;
  clean_reason text := coalesce(p_reason,'');
begin
  if coalesce(auth.role(),'') <> 'service_role' then
    raise exception 'Service role required';
  end if;
  if p_record_id is null or p_decision is null or p_decision not in ('approve','reject','pause') then
    raise exception 'Invalid moderation request';
  end if;
  if char_length(clean_reason)>1000 then raise exception 'Reason too long'; end if;
  if p_moderator_user_id is null or not exists(select 1 from auth.users where id=p_moderator_user_id) then
    raise exception 'Valid moderator identity required';
  end if;
  select * into target from public.cashup_module_records
    where id=p_record_id for update;
  if not found then raise exception 'Content record not found'; end if;
  if p_decision='approve' then
    if target.status<>'pending' then raise exception 'Only pending content can be approved'; end if;
    if p_visibility not in ('public','unlisted') then raise exception 'Invalid publication visibility'; end if;
    if not exists(select 1 from public.cashup_ecosystem_modules m
      where m.module_key=target.module_key and m.status='active') then
      raise exception 'Module is not active for publication';
    end if;
    next_status := 'published';
    next_visibility := p_visibility;
  elsif p_decision='reject' then
    if target.status not in ('pending','paused') then raise exception 'Content is not awaiting moderation'; end if;
    next_status := 'archived';
    next_visibility := 'private';
  else
    if target.status<>'published' then raise exception 'Only published content can be paused'; end if;
    next_status := 'paused';
    next_visibility := 'private';
  end if;

  -- Preserve the authenticated moderator identity in the revision trigger and audit row.
  perform set_config('request.jwt.claim.sub',p_moderator_user_id::text,true);
  update public.cashup_module_records
    set status=next_status,visibility=next_visibility,updated_at=now()
    where id=target.id;

  insert into public.cashup_module_moderation_events(
    record_id,owner_user_id,module_key,moderator_user_id,decision,
    resulting_status,resulting_visibility,reason
  ) values (
    target.id,target.owner_user_id,target.module_key,p_moderator_user_id,p_decision,
    next_status,next_visibility,clean_reason
  );
  return jsonb_build_object(
    'ok',true,'record_id',target.id,'decision',p_decision,
    'status',next_status,'visibility',next_visibility
  );
end;
$$;
revoke all on function public.cashup_moderate_module_record(uuid,text,text,text,uuid) from public,anon,authenticated;
grant execute on function public.cashup_moderate_module_record(uuid,text,text,text,uuid) to service_role;

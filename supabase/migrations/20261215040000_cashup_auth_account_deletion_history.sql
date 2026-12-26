-- Preserve CASHUP BRAIN audit/history while allowing an Auth user to be deleted.
-- The actor/creator references are attribution metadata, not ownership keys.
-- On account deletion they become NULL; historical task, memory, approval and audit
-- records remain available to authorized operators under their existing RLS rules.

alter table public.brain_approvals
  alter column requested_by drop not null;
alter table public.brain_memory
  alter column created_by drop not null;
alter table public.brain_tasks
  alter column created_by drop not null;

alter table public.brain_approvals
  drop constraint if exists brain_approvals_requested_by_fkey;
alter table public.brain_approvals
  add constraint brain_approvals_requested_by_fkey
  foreign key (requested_by) references auth.users(id) on delete set null;

alter table public.brain_approvals
  drop constraint if exists brain_approvals_decided_by_fkey;
alter table public.brain_approvals
  add constraint brain_approvals_decided_by_fkey
  foreign key (decided_by) references auth.users(id) on delete set null;

alter table public.brain_audit_log
  drop constraint if exists brain_audit_log_actor_user_id_fkey;
alter table public.brain_audit_log
  add constraint brain_audit_log_actor_user_id_fkey
  foreign key (actor_user_id) references auth.users(id) on delete set null;

alter table public.brain_memory
  drop constraint if exists brain_memory_created_by_fkey;
alter table public.brain_memory
  add constraint brain_memory_created_by_fkey
  foreign key (created_by) references auth.users(id) on delete set null;

alter table public.brain_settings
  drop constraint if exists brain_settings_updated_by_fkey;
alter table public.brain_settings
  add constraint brain_settings_updated_by_fkey
  foreign key (updated_by) references auth.users(id) on delete set null;

alter table public.brain_tasks
  drop constraint if exists brain_tasks_created_by_fkey;
alter table public.brain_tasks
  add constraint brain_tasks_created_by_fkey
  foreign key (created_by) references auth.users(id) on delete set null;

comment on column public.brain_approvals.requested_by is
  'Nullable attribution reference; set NULL when the originating Auth user is deleted.';
comment on column public.brain_memory.created_by is
  'Nullable attribution reference; set NULL when the originating Auth user is deleted.';
comment on column public.brain_tasks.created_by is
  'Nullable attribution reference; set NULL when the originating Auth user is deleted.';

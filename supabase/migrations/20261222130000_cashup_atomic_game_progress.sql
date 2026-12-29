-- Atomically merge a player's CASHUP arcade progress without accepting a client-supplied owner.
-- This function runs as the caller; the table's existing RLS policies remain in force.

create or replace function public.cashup_save_game_progress(
  p_expected_user_id uuid,
  p_game_id text,
  p_best_score bigint,
  p_score bigint,
  p_total_plays bigint
)
returns jsonb
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_user_id uuid;
  v_saved public.player_game_progress%rowtype;
begin
  v_user_id := auth.uid();

  if v_user_id is null or p_expected_user_id is distinct from v_user_id then
    raise exception 'Authenticated user does not match expected owner'
      using errcode = '42501';
  end if;

  if p_game_id is null or p_game_id not in (
    'cashup-reflex', 'cashup-memory', 'cashup-math', 'cashup-quiz',
    'cashup-words', 'cashup-sequence', 'cashup-guess', 'cashup-rps',
    'cashup-tic', 'cashup-colors', 'cashup-path-memory',
    'cashup-secret-word', 'cashup-target-sum', 'cashup-higher-lower',
    'cashup-number-race', 'cashup-merge-2048'
  ) then
    raise exception 'Unsupported CASHUP game identifier'
      using errcode = '22023';
  end if;

  if p_best_score is null or p_score is null or p_total_plays is null
     or p_best_score < 0 or p_score < 0 or p_total_plays < 0
     or p_best_score > 1000000000000
     or p_score > 1000000000000
     or p_total_plays > 1000000000 then
    raise exception 'Invalid CASHUP game progress values'
      using errcode = '22023';
  end if;

  insert into public.player_game_progress as current_progress (
    user_id,
    game_id,
    save_slot,
    progress,
    level,
    score,
    play_time_seconds,
    updated_at
  )
  values (
    v_user_id,
    p_game_id,
    1,
    jsonb_build_object(
      'best_score', greatest(p_best_score, p_score),
      'total_plays', p_total_plays,
      'last_score', p_score
    ),
    1,
    greatest(p_best_score, p_score),
    0,
    now()
  )
  on conflict (user_id, game_id, save_slot)
  do update set
    progress = current_progress.progress || jsonb_build_object(
      'best_score',
      greatest(
        current_progress.score,
        excluded.score,
        case
          when (current_progress.progress ->> 'best_score') ~ '^[0-9]{1,18}$'
            then (current_progress.progress ->> 'best_score')::bigint
          else 0
        end
      ),
      'total_plays',
      greatest(
        case
          when (current_progress.progress ->> 'total_plays') ~ '^[0-9]{1,18}$'
            then (current_progress.progress ->> 'total_plays')::bigint
          else 0
        end,
        p_total_plays
      ),
      'last_score', p_score
    ),
    score = greatest(current_progress.score, excluded.score),
    updated_at = now()
  returning * into v_saved;

  return jsonb_build_object(
    'game_id', v_saved.game_id,
    'best_score', v_saved.score,
    'total_plays', v_saved.progress -> 'total_plays',
    'last_score', v_saved.progress -> 'last_score',
    'updated_at', v_saved.updated_at
  );
end;
$$;

revoke all on function public.cashup_save_game_progress(uuid, text, bigint, bigint, bigint) from public;
revoke all on function public.cashup_save_game_progress(uuid, text, bigint, bigint, bigint) from anon;
grant execute on function public.cashup_save_game_progress(uuid, text, bigint, bigint, bigint) to authenticated;

-- Real PostgreSQL regression test for CASHUP financial schema.
-- Run in a disposable PostgreSQL 16 database as its owner/superuser.
\set ON_ERROR_STOP on
create extension if not exists pgcrypto;
do $$ begin
  if not exists (select 1 from pg_roles where rolname='anon') then create role anon nologin; end if;
  if not exists (select 1 from pg_roles where rolname='authenticated') then create role authenticated nologin; end if;
  if not exists (select 1 from pg_roles where rolname='service_role') then create role service_role nologin bypassrls; end if;
end $$;
create schema if not exists auth;
create or replace function auth.uid() returns uuid language sql stable as $$ select null::uuid $$;
create or replace function auth.role() returns text language sql stable as $$ select current_setting('request.jwt.claim.role',true) $$;
\ir ../migrations/20261220180000_cashup_financial_core_foundation.sql

do $$
declare
  v_owner uuid := gen_random_uuid();
  v_wallet uuid;
  v_journal uuid;
  v_order uuid;
  v_payment uuid;
  v_refund jsonb;
  v_failed boolean := false;
begin
  perform set_config('request.jwt.claim.role','service_role',true);
  if not has_function_privilege('service_role','public.cashup_financial_create_order(uuid,uuid,bigint,character,text,jsonb)','EXECUTE') then
    raise exception 'service_role cannot execute order creation RPC';
  end if;
  if has_function_privilege('authenticated','public.cashup_financial_create_order(uuid,uuid,bigint,character,text,jsonb)','EXECUTE') then
    raise exception 'authenticated can execute server-only order creation RPC';
  end if;
  if (public.cashup_financial_create_order(v_owner,null,1250,'EUR','rpc-order-0001','{}'::jsonb)->>'idempotent_replay')::boolean then
    raise exception 'first order creation incorrectly marked as replay';
  end if;
  if not (public.cashup_financial_create_order(v_owner,null,1250,'EUR','rpc-order-0001','{}'::jsonb)->>'idempotent_replay')::boolean then
    raise exception 'repeated order creation not marked as replay';
  end if;

  begin
    perform public.cashup_financial_create_order(v_owner,null,1251,'EUR','rpc-order-0001','{}'::jsonb);
    raise exception 'order idempotency key accepted different amount';
  exception when raise_exception then
    if sqlerrm = 'order idempotency key accepted different amount' then raise; end if;
    if position('different order details' in sqlerrm)=0 then raise; end if;
  end;

  insert into public.cashup_financial_orders(owner_user_id,amount_minor,currency,idempotency_key)
  values(v_owner,1250,'EUR','test-order-0001') returning id into v_order;

  begin
    insert into public.cashup_financial_orders(owner_user_id,amount_minor,currency,idempotency_key)
    values(v_owner,1250,'EUR','test-order-0001');
    raise exception 'duplicate idempotency key was accepted';
  exception when unique_violation then null;
  end;

  insert into public.cashup_financial_payment_intents(order_id,owner_user_id,provider,amount_minor,currency,idempotency_key)
  values(v_order,v_owner,'test-provider',1250,'EUR','test-payment-0001') returning id into v_payment;

  begin
    insert into public.cashup_financial_payment_intents(order_id,owner_user_id,provider,amount_minor,currency,idempotency_key)
    values(v_order,v_owner,'test-provider',1251,'EUR','test-payment-0002');
    raise exception 'payment intent with altered amount was accepted';
  exception when raise_exception then
    if sqlerrm = 'payment intent with altered amount was accepted' then raise; end if;
    if position('match its order owner' in sqlerrm)=0 then raise; end if;
  end;

  begin
    update public.cashup_financial_orders set amount_minor=1300 where id=v_order;
    raise exception 'order amount changed after payment intent creation';
  exception when raise_exception then
    if sqlerrm = 'order amount changed after payment intent creation' then raise; end if;
    if position('immutable after payment intent' in sqlerrm)=0 then raise; end if;
  end;

  begin
    update public.cashup_financial_orders set status='paid' where id=v_order;
    raise exception 'invalid order status transition was accepted';
  exception when raise_exception then
    if sqlerrm = 'invalid order status transition was accepted' then raise; end if;
    if position('Invalid financial order status transition' in sqlerrm)=0 then raise; end if;
  end;
  update public.cashup_financial_orders set status='awaiting_payment' where id=v_order;
  update public.cashup_financial_orders set status='paid' where id=v_order;
  update public.cashup_financial_payment_intents set status='processing' where id=v_payment;
  update public.cashup_financial_payment_intents set status='succeeded' where id=v_payment;

  v_refund := public.cashup_financial_record_confirmed_refund(v_payment,'provider-refund-0001',400,'EUR','refund-idem-0001');
  if (v_refund->>'refunded_total_minor')::bigint <> 400
     or v_refund->>'payment_status' <> 'partially_refunded' then
    raise exception 'partial refund was not recorded correctly';
  end if;
  v_refund := public.cashup_financial_record_confirmed_refund(v_payment,'provider-refund-0001',400,'EUR','refund-idem-0001');
  if (v_refund->>'idempotent_replay')::boolean is distinct from true then
    raise exception 'refund retry was not idempotent';
  end if;

  begin
    perform public.cashup_financial_record_confirmed_refund(v_payment,'provider-refund-overflow',900,'EUR','refund-idem-overflow');
    raise exception 'over-refund was accepted';
  exception when raise_exception then
    if sqlerrm = 'over-refund was accepted' then raise; end if;
    if position('Cumulative refunds exceed' in sqlerrm)=0 then raise; end if;
  end;

  v_refund := public.cashup_financial_record_confirmed_refund(v_payment,'provider-refund-0002',850,'EUR','refund-idem-0002');
  if (v_refund->>'refunded_total_minor')::bigint <> 1250
     or v_refund->>'payment_status' <> 'refunded' then
    raise exception 'full refund did not close payment';
  end if;
  if (select status from public.cashup_financial_orders where id=v_order) <> 'refunded' then
    raise exception 'full refund did not update order status';
  end if;
  if (select status from public.cashup_financial_payment_intents where id=v_payment) <> 'refunded' then
    raise exception 'full refund did not update payment status';
  end if;

  insert into public.cashup_financial_wallet_accounts(owner_user_id,currency,ledger_kind)
  values(v_owner,'EUR','fiat') returning id into v_wallet;

  begin
    insert into public.cashup_financial_journals(wallet_account_id,owner_user_id,currency,source_type,source_id,idempotency_key)
    values(v_wallet,v_owner,'EUR','test','disabled-wallet','test-journal-disabled');
    raise exception 'journal created for disabled wallet';
  exception when raise_exception then
    if sqlerrm = 'journal created for disabled wallet' then raise; end if;
    if position('Wallet must be active' in sqlerrm)=0 then raise; end if;
  end;

  update public.cashup_financial_wallet_accounts set account_status='active' where id=v_wallet;

  insert into public.cashup_financial_journals(wallet_account_id,owner_user_id,currency,source_type,source_id,idempotency_key)
  values(v_wallet,v_owner,'EUR','test','balanced','test-journal-0001') returning id into v_journal;

  insert into public.cashup_financial_entries(journal_id,owner_user_id,currency,entry_side,amount_minor)
  values(v_journal,v_owner,'EUR','debit',100),
        (v_journal,v_owner,'EUR','credit',99);

  begin
    update public.cashup_financial_journals set status='posted',posted_at=now() where id=v_journal;
    raise exception 'unbalanced journal was posted';
  exception when raise_exception then
    if sqlerrm = 'unbalanced journal was posted' then raise; end if;
    if position('must balance' in sqlerrm)=0 then raise; end if;
  end;

  insert into public.cashup_financial_entries(journal_id,owner_user_id,currency,entry_side,amount_minor)
  values(v_journal,v_owner,'EUR','credit',1);
  update public.cashup_financial_journals set status='posted',posted_at=now() where id=v_journal;

  begin
    update public.cashup_financial_journals set source_id='tampered' where id=v_journal;
    raise exception 'posted journal identity was mutable';
  exception when raise_exception then
    if sqlerrm = 'posted journal identity was mutable' then raise; end if;
    if position('Posted journals are immutable' in sqlerrm)=0 then raise; end if;
  end;

  begin
    update public.cashup_financial_entries set amount_minor=200
    where journal_id=v_journal and entry_side='debit';
    raise exception 'posted ledger entry was mutable';
  exception when raise_exception then
    if sqlerrm = 'posted ledger entry was mutable' then raise; end if;
    if position('append-only' in sqlerrm)=0 then raise; end if;
  end;

  begin
    insert into public.cashup_financial_entries(journal_id,owner_user_id,currency,entry_side,amount_minor)
    values(v_journal,v_owner,'EUR','debit',1);
    raise exception 'entry appended to posted journal';
  exception when raise_exception then
    if sqlerrm = 'entry appended to posted journal' then raise; end if;
    if position('pending journals' in sqlerrm)=0 then raise; end if;
  end;

  begin
    insert into public.cashup_financial_entries(journal_id,owner_user_id,currency,entry_side,amount_minor)
    values(v_journal,gen_random_uuid(),'EUR','debit',1);
    raise exception 'foreign owner entry was accepted';
  exception when raise_exception then
    if sqlerrm = 'foreign owner entry was accepted' then raise; end if;
    if position('owner and currency' in sqlerrm)=0 then raise; end if;
  end;

  if not exists(select 1 from pg_class where oid='public.cashup_financial_orders'::regclass and relrowsecurity) then
    raise exception 'RLS is not enabled on financial orders';
  end if;
  if has_table_privilege('authenticated','public.cashup_financial_orders','INSERT') then
    raise exception 'authenticated unexpectedly has financial INSERT';
  end if;
  if has_function_privilege('authenticated','public.cashup_financial_record_confirmed_refund(uuid,text,bigint,character,text)','EXECUTE') then
    raise exception 'authenticated can execute server-only refund recorder';
  end if;
  if not exists(select 1 from pg_trigger where tgname='cashup_financial_refunds_no_update' and not tgisinternal)
     or not exists(select 1 from pg_trigger where tgname='cashup_financial_refunds_no_delete' and not tgisinternal) then
    raise exception 'refund immutability triggers missing';
  end if;
  if not has_table_privilege('authenticated','public.cashup_financial_orders','SELECT') then
    raise exception 'authenticated is missing financial SELECT';
  end if;
end $$;

do $$
begin
  if not exists (
    select 1 from pg_trigger
    where tgname='cashup_financial_journal_balance_check' and not tgisinternal
  ) then raise exception 'journal balance trigger missing'; end if;
end $$;
\echo 'CASHUP financial PostgreSQL integration tests passed.'

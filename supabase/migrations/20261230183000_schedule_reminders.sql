-- Agenda os lembretes no próprio banco, no lugar do GitHub Actions.
create extension if not exists pg_cron with schema pg_catalog;
create extension if not exists pg_net with schema extensions;

-- A senha é gerada aqui e fica só no Vault.
do $$
begin
  if not exists (select 1 from vault.secrets where name = 'biblio_cron_secret') then
    perform vault.create_secret(
      replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''),
      'biblio_cron_secret',
      'Autoriza o agendamento de lembretes a chamar a API do Biblio'
    );
  end if;
end
$$;

create or replace function public.verify_cron_secret(candidate text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from vault.decrypted_secrets
    where name = 'biblio_cron_secret'
      and decrypted_secret = candidate
  );
$$;

revoke all on function public.verify_cron_secret(text) from public, anon, authenticated;
grant execute on function public.verify_cron_secret(text) to service_role;

select cron.schedule(
  'biblio-reminders',
  '*/30 * * * *',
  $$
  select net.http_post(
    url := 'https://xpwejczbdwjdvgjmxzsg.supabase.co/functions/v1/api/cron/reminders',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'x-cron-secret', (select decrypted_secret from vault.decrypted_secrets where name = 'biblio_cron_secret')
    ),
    body := '{}'::jsonb,
    timeout_milliseconds := 30000
  );
  $$
);

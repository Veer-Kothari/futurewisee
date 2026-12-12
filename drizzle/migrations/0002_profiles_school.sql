alter table public.profiles add column if not exists school text;

alter table public.profiles drop constraint if exists profiles_school_check;
alter table public.profiles add constraint profiles_school_check
  check (school is null or (user_type is not distinct from 'student' and char_length(school) between 1 and 120));

grant select (school) on public.profiles to authenticated;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_type text := case
    when new.raw_user_meta_data ->> 'user_type' in ('student', 'parent', 'organization')
      then new.raw_user_meta_data ->> 'user_type'
  end;
begin
  if coalesce(new.raw_user_meta_data ->> 'age_confirmed', '') <> 'true' then
    raise exception 'age_confirmation_required' using errcode = 'P0001';
  end if;

  insert into public.profiles (
    id, full_name, marketing_opt_in, age_confirmed, mailchimp_resubscribe_pending, user_type, school
  )
  values (
    new.id,
    left(btrim(coalesce(new.raw_user_meta_data ->> 'full_name', '')), 120),
    coalesce(new.raw_user_meta_data ->> 'marketing_opt_in', '') = 'true',
    true,
    coalesce(new.raw_user_meta_data ->> 'marketing_opt_in', '') = 'true',
    v_type,
    case
      when v_type = 'student'
        then nullif(left(btrim(coalesce(new.raw_user_meta_data ->> 'school', '')), 120), '')
    end
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

revoke all on function public.handle_new_user() from public, anon, authenticated;
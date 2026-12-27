-- Islands are private. Only the owner's RPC can mutate inventory or spend Aura.
create table student_internal.islands (
  owner uuid primary key references public.profiles(id) on delete cascade,
  id uuid unique not null default gen_random_uuid(),
  name text check (name in ('Coral Cove','Mango Bay','Moon Lagoon','Starfish Point','Palm Haven','Sunset Key')),
  shared boolean not null default false,
  hidden boolean not null default false,
  revision int not null default 0,
  watered date,
  fed date,
  house int not null default 0 check (house between 0 and 2),
  harvests int not null default 0
);
create index island_discovery on student_internal.islands(id) where shared and not hidden;
create table student_internal.island_catalog (
  kind text primary key,
  category text not null check (category in ('plants','animals','decor')),
  price int not null check (price > 0),
  days int not null default 0
);
insert into student_internal.island_catalog values
  ('puppy','animals',12,14),('kitten','animals',12,14),('bunny','animals',10,14),
  ('turtle','animals',15,14),('fox','animals',20,14),
  ('sunflower','plants',1,2),('carrot','plants',1,2),('strawberry','plants',2,3),
  ('tomato','plants',2,3),('bamboo','plants',3,4),('apple','plants',5,5),
  ('coconut','plants',6,7),('cherry','plants',10,7);
insert into student_internal.island_catalog(kind,category,price)
select kind,'decor',price from (values
  ('path',2),('fence',2),('bench',5),('lantern',4),('pond',10),('pine',4),
  ('rock',2),('campfire',7),('mushroom',3),('well',12),('windmill',15),
  ('shell',2),('umbrella',5),('flag',4),('log',3),('cactus',3),('birdhouse',7),
  ('pot',3),('sign',3),('crystal',8),('barrel',4),('fountain',15),('bush',3),
  ('torch',4),('bridge',5),('greenhouse',50)
) v(kind,price);

-- Position is a tile index on the 16 x 16 board. Null means in storage.
create table student_internal.island_items (
  owner uuid references student_internal.islands(owner) on delete cascade,
  id uuid default gen_random_uuid(),
  kind text not null references student_internal.island_catalog,
  pos int check (pos between 0 and 255 and
    least(pos%16,15-pos%16) + least(pos/16,15-pos/16) >= 3 and
    not (pos%16 between 7 and 9 and pos/16 between 4 and 6) and
    not (pos%16 = 8 and pos/16 >= 7)),
  flipped boolean not null default false,
  growth int not null default 0,
  primary key(owner,id),
  unique(owner,pos) deferrable initially immediate
);
create table student_internal.island_reports (
  island uuid references student_internal.islands(id) on delete cascade,
  reporter uuid references public.profiles(id) on delete cascade,
  primary key(island,reporter)
);
revoke all on student_internal.islands, student_internal.island_items,
  student_internal.island_catalog, student_internal.island_reports from public,anon,authenticated;

alter table public.student_notifications
  drop constraint student_notifications_kind_check,
  add constraint student_notifications_kind_check check (kind in (
    'assessment_new','assessment_score_released','assessment_review_released',
    'assessment_pdf_released','star_gained','skull_gained','homework_status',
    'classwork_status','classwork_note','daily_crown','cafe_spell','streak_prize','teacher_gift','island_ready'
  ));

-- Called by the updated student shell, so migrating alone never announces a missing page.
create function public.prepare_my_island() returns boolean
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := public.require_sat_practice_student();
begin
  if not student_internal.duel_eligible(me) then return false; end if;
  insert into student_internal.islands(owner) values(me) on conflict(owner) do nothing;
  if not found then return false; end if;
  insert into public.student_notifications(student_id,kind,title,body,href,source_type,event_key)
    values(me,'island_ready','You have an island now!',
      'Pick a companion, plant a garden and build your home. Your island starts private.',
      '/student/island','island','island:' || me)
    on conflict(event_key) do nothing;
  return true;
end;
$$;

create function student_internal.island_scene(i student_internal.islands, mine boolean)
returns jsonb language sql stable set search_path = '' as $$
  select jsonb_build_object('id',i.id,'name',i.name,'house',i.house,
    'avatar',(select jsonb_build_object('animal',animal,'outfit',outfit,'hat',hat,'extra',extra)
      from public.student_avatars where student_id=i.owner),
    'items',coalesce((select jsonb_agg(jsonb_build_object(
      'id',case when mine then t.id::text else t.pos::text end,
      'kind',t.kind,'pos',t.pos,'flipped',t.flipped,
      'stage',case when c.days=0 or t.growth>=c.days then 3
        when c.category='animals' then case when t.growth>=7 then 2 when t.growth>=3 then 1 else 0 end
        when t.growth=0 then 0 when t.growth*2<c.days then 1 else 2 end
      ) || case when mine then jsonb_build_object('growth',t.growth) else '{}'::jsonb end
      order by t.kind,t.pos,t.id)
      from student_internal.island_items t join student_internal.island_catalog c using(kind)
      where t.owner=i.owner and (mine or t.pos is not null)),'[]'::jsonb))
$$;

-- Revision is an idempotency guard for the entire island. A request is valid
-- for exactly one revision and one school day, including after a lost response.
create function public.my_island(p_action text default 'read', p_data jsonb default '{}',
  p_revision int default null, p_day date default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  me uuid := public.require_sat_practice_student();
  today date := (statement_timestamp() at time zone 'America/Bogota')::date;
  i student_internal.islands;
  item text := p_data->>'kind';
  price int := 0;
  paid bigint;
  changed int;
begin
  if not student_internal.duel_eligible(me) then raise exception 'unavailable'; end if;
  perform public.prepare_my_island();
  select * into strict i from student_internal.islands where owner=me for update;
  if p_action <> 'read' then
    if p_revision is distinct from i.revision or p_day is distinct from today then
      raise exception 'stale';
    end if;
    if i.name is null then
      if p_action <> 'start' or p_data->>'name' is null or not exists (
        select from student_internal.island_catalog where kind=item and category='animals'
      ) then raise exception 'invalid'; end if;
      update student_internal.islands set name=p_data->>'name',watered=today,fed=today where owner=me;
      insert into student_internal.island_items(owner,kind,pos,growth) values
        (me,item,154,1),(me,'apple',99,1),(me,'sunflower',165,1),(me,'sunflower',166,1),
        (me,'sunflower',181,1),(me,'pine',50,0),(me,'pine',68,0),(me,'pine',60,0),
        (me,'pond',188,0),(me,'bush',174,0),(me,'fence',85,0),(me,'fence',86,0),
        (me,'lantern',119,0),(me,'rock',201,0),(me,'bench',140,0),(me,'bush',35,0);
      insert into student_internal.island_items(owner,kind)
        select me,'path' from generate_series(1,10);
    elsif p_action in ('water','feed') then
      if (case when p_action='water' then i.watered else i.fed end)=today then
        raise exception 'done';
      end if;
      update student_internal.island_items t set growth=t.growth+1
        from student_internal.island_catalog c where t.owner=me and t.kind=c.kind and t.pos is not null
        and c.category=case when p_action='water' then 'plants' else 'animals' end
        and (c.category='animals' or t.growth<c.days);
      if not found then raise exception 'nothing'; end if;
      price := 1;
      if p_action='water' then update student_internal.islands set watered=today where owner=me;
      else update student_internal.islands set fed=today where owner=me; end if;
    elsif p_action='buy' then
      select c.price into strict price from student_internal.island_catalog c where c.kind=item;
      if (select count(*) from student_internal.island_items where owner=me)>=320 then
        raise exception 'full';
      end if;
      insert into student_internal.island_items(owner,kind) values(me,item);
    elsif p_action='upgrade' and i.house<2 then
      price := (i.house+1)*20;
      update student_internal.islands set house=house+1 where owner=me;
    elsif p_action='harvest' then
      update student_internal.island_items t set growth=case when t.kind in ('apple','coconut') then 3 else 0 end
        from student_internal.island_catalog c where t.owner=me and t.kind=c.kind and t.pos is not null
        and t.kind in ('apple','coconut','carrot','tomato','strawberry') and t.growth>=c.days;
      get diagnostics changed = row_count;
      if changed=0 then raise exception 'nothing'; end if;
      update student_internal.islands set harvests=harvests+changed where owner=me;
    elsif p_action='layout' then
      if coalesce(jsonb_array_length(p_data),0) not between 1 and 320 then raise exception 'invalid'; end if;
      update student_internal.island_items t set pos=v.pos, flipped=v.flipped
        from jsonb_to_recordset(p_data) v(id uuid,pos int,flipped boolean)
        where t.owner=me and t.id=v.id;
      get diagnostics changed = row_count;
      if changed<>jsonb_array_length(p_data) then raise exception 'invalid'; end if;
    elsif p_action in ('share','private') then
      if i.hidden and p_action='share' then raise exception 'hidden'; end if;
      update student_internal.islands set shared=p_action='share' where owner=me;
    else raise exception 'invalid';
    end if;
    if price>0 then
      -- Same row lock as the Café and wardrobe. Exceptions roll back the
      -- inventory changes above as well as the debit.
      insert into student_internal.aura_spending(student_id) values(me) on conflict do nothing;
      select spent into strict paid from student_internal.aura_spending where student_id=me for update;
      if (public.my_practice_progress()->>'aura')::bigint-paid<price then raise exception 'low_aura'; end if;
      update student_internal.aura_spending set spent=spent+price where student_id=me;
    end if;
    update student_internal.islands set revision=revision+1 where owner=me returning * into i;
  end if;
  return student_internal.island_scene(i,true) || jsonb_build_object(
    'revision',i.revision,'day',today,'watered',i.watered=today,'fed',i.fed=today,
    'shared',i.shared,'hidden',i.hidden,'harvests',i.harvests,
    'catalog',(select jsonb_object_agg(kind,to_jsonb(c)) from student_internal.island_catalog c));
end;
$$;

create function public.visit_islands(p_id uuid default null, p_page int default 0, p_report boolean default false)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  me uuid := public.require_sat_practice_student();
  i student_internal.islands;
begin
  if not student_internal.duel_eligible(me) then raise exception 'unavailable'; end if;
  if p_id is null then
    return coalesce((select jsonb_agg(to_jsonb(v)) from (
      select id,name,house from student_internal.islands where shared and not hidden and owner<>me
      order by id limit 9 offset greatest(0,coalesce(p_page,0))::bigint*8
    ) v),'[]'::jsonb);
  end if;
  select * into i from student_internal.islands where id=p_id and shared and not hidden;
  if not found then raise exception 'private'; end if;
  if p_report and i.owner<>me then
    insert into student_internal.island_reports values(i.id,me) on conflict do nothing;
  end if;
  return student_internal.island_scene(i,false);
end;
$$;

create function public.review_islands(p_id uuid default null, p_action text default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_teacher() or not exists(select from public.profiles where id=auth.uid()
    and not must_change_password) then raise exception 'unavailable'; end if;
  if p_id is not null then
    if p_action='hide' and exists(select from student_internal.island_reports where island=p_id) then
      update student_internal.islands set hidden=true,shared=false,revision=revision+1 where id=p_id;
    elsif p_action='clear' then
      delete from student_internal.island_reports where island=p_id;
      update student_internal.islands set hidden=false,revision=revision+1 where id=p_id;
    else raise exception 'invalid'; end if;
  end if;
  return coalesce((select jsonb_agg(student_internal.island_scene(i,false) ||
    jsonb_build_object('hidden',i.hidden,'shared',i.shared)) from student_internal.islands i
    where exists(select from student_internal.island_reports where island=i.id)),'[]'::jsonb);
end;
$$;

revoke all on function student_internal.island_scene(student_internal.islands,boolean),
  public.prepare_my_island(),public.my_island(text,jsonb,int,date),
  public.visit_islands(uuid,int,boolean),public.review_islands(uuid,text) from public,anon,authenticated;
grant execute on function public.prepare_my_island(),public.my_island(text,jsonb,int,date),
  public.visit_islands(uuid,int,boolean),public.review_islands(uuid,text) to authenticated;

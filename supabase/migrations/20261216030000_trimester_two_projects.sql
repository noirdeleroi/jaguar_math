-- One independent project per class. Only the server writes validated marks.
create table public.classroom_t2_projects (
  class_id uuid primary key references public.classes(id) on delete cascade,
  teams jsonb not null check (jsonb_typeof(teams) = 'array'),
  marks jsonb not null check (jsonb_typeof(marks) = 'array'),
  revision integer not null default 0 check (revision >= 0)
);
alter table public.classroom_t2_projects enable row level security;
revoke all on public.classroom_t2_projects from public, anon, authenticated;
grant select on public.classroom_t2_projects to authenticated;
grant all on public.classroom_t2_projects to service_role;
create policy "Owner reads T2 project" on public.classroom_t2_projects
for select to authenticated using (
  exists (select 1 from public.classes c where c.id = class_id and c.teacher_id = (select auth.uid()))
);

-- Positions are used once, only on an exact match of the ordered official names.
-- Persist student UUIDs so later roster edits cannot move grades between students.
with plans(class_name, roster_hash, groups_json) as (
  values
    ('11A Math', 'a7813925b4828938feb8852b87f6cdbdcc1cb2639142975e2ac8161a64167902',
     '[[1,12],[5,10],[3,15],[8,14],[4,9,17],[7,2],[6,11],[13,16]]'::jsonb),
    ('11B Math', '554ed91073b38ac7e256ae3e9b476f39542e07ea37a804580cd252655d5f6a45',
     '[[4,11],[1,8],[2,15,18],[6,9],[5,16],[3,12,17],[7,10],[13,14]]'::jsonb),
    ('11C Math', '7c379733e7a3b6ce8b0061d3a771a54ae7d6a6e229e9a2ce69bd64a4c7c5ed8f',
     '[[2,7,15],[4,10],[1,9,18],[3,8],[5,13,17],[11,14],[6,12,20],[16,19]]'::jsonb),
    ('12A Math', '3c8a0b0544c813f39798f6a16ac2eda807949ff8a9618955c612777517d0080a',
     '[[13,5,19],[8,14],[10,18,9],[2,12],[11,21,6],[20,1],[4,7,16],[17,3,15]]'::jsonb),
    ('12B Math', 'b4facede1f8c544eb8407a0c4260047efce5988e989188da6d01a149b70631b4',
     '[[14,1,5],[9,4],[7,16,10],[18,13],[3,6],[11,2],[19,8,12],[17,20,15]]'::jsonb)
), verified as (
  select c.id, p.groups_json, array_agg(r.student_id order by r.sort_order) as ids
  from plans p join public.classes c on c.name = p.class_name and c.academic_year = '2026-27'
  join public.class_gradebook_students r on r.class_id = c.id
  left join public.class_members m on m.class_id = c.id and m.student_id = r.student_id
  group by c.id, p.roster_hash, p.groups_json
  having count(distinct m.student_id) = count(*)
    and encode(sha256(convert_to(string_agg(r.gradebook_name, '|' order by r.sort_order), 'UTF8')), 'hex') = p.roster_hash
)
insert into public.classroom_t2_projects (class_id, teams, marks)
select v.id,
  jsonb_agg(jsonb_build_object(
    'start', date '2027-01-18' + 7 * (g.n::integer - 1),
    'members', array(select v.ids[pos::integer] from jsonb_array_elements_text(g.team) as positions(pos))
  ) order by g.n),
  jsonb_agg('{"scores":[null,null,null,null],"audience":{}}'::jsonb order by g.n)
from verified v cross join lateral jsonb_array_elements(v.groups_json) with ordinality as g(team, n)
group by v.id;

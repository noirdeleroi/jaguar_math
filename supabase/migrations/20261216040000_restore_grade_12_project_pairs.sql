-- Grade 12 student choices take priority over a single activity per week.
-- Each entry is [zero-based week offset, one-based roster positions...].
-- Resolve positions only against the original verified roster, and only
-- replace untouched schedules. A revision bump rejects stale grading tabs.
with plans(class_name, roster_hash, activities) as (
  values
    ('12A Math', '3c8a0b0544c813f39798f6a16ac2eda807949ff8a9618955c612777517d0080a',
     '[[0,13,5],[1,8,14],[2,10,18],[3,2,12],[3,19,9],[4,11,21],[5,20,1],[6,4,7],[6,16,6],[7,17,3,15]]'::jsonb),
    ('12B Math', 'b4facede1f8c544eb8407a0c4260047efce5988e989188da6d01a149b70631b4',
     '[[0,14,1],[1,9,4],[2,7,16],[3,18,13],[3,5,10],[4,3,6],[5,11,2],[5,12,15],[6,19,8],[7,17,20]]'::jsonb)
), verified as (
  select c.id, p.activities, array_agg(r.student_id order by r.sort_order) as ids
  from plans p join public.classes c on c.name = p.class_name and c.academic_year = '2026-27'
  join public.class_gradebook_students r on r.class_id = c.id
  left join public.class_members m on m.class_id = c.id and m.student_id = r.student_id
  group by c.id, p.roster_hash, p.activities
  having count(distinct m.student_id) = count(*)
    and encode(sha256(convert_to(string_agg(r.gradebook_name, '|' order by r.sort_order), 'UTF8')), 'hex') = p.roster_hash
), replacement as (
  select v.id,
    jsonb_agg(jsonb_build_object(
      'start', date '2027-01-18' + 7 * (g.activity->>0)::integer,
      'members', array(select v.ids[pos::integer] from jsonb_array_elements_text(g.activity - 0) as positions(pos))
    ) order by g.n) as teams,
    jsonb_agg('{"scores":[null,null,null,null],"audience":{}}'::jsonb order by g.n) as marks
  from verified v cross join lateral jsonb_array_elements(v.activities) with ordinality as g(activity, n)
  group by v.id
)
update public.classroom_t2_projects p
set teams = r.teams, marks = r.marks, revision = p.revision + 1
from replacement r
where p.class_id = r.id and p.revision = 0
  and jsonb_array_length(p.teams) = 8
  and jsonb_array_length(p.marks) = 8
  and not exists (
    select 1 from jsonb_array_elements(p.marks) as old(mark)
    where old.mark <> '{"scores":[null,null,null,null],"audience":{}}'::jsonb
  );
